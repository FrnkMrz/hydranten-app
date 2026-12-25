const DATABASE_NAME = 'hydrantenjaeger-photos';
const DATABASE_VERSION = 1;
const STORE_NAME = 'photo-queue';
const SUBMITTED_STORE_NAME = 'photo-submitted';

let databasePromise;

function openDatabase() {
  if (!globalThis.indexedDB) return Promise.reject(new Error('Lokaler Fotospeicher ist nicht verfügbar.'));
  if (databasePromise) return databasePromise;

  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        const store = database.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('repo', 'repo', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
      if (!database.objectStoreNames.contains(SUBMITTED_STORE_NAME)) {
        const store = database.createObjectStore(SUBMITTED_STORE_NAME, { keyPath: 'id' });
        store.createIndex('repo', 'repo', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Lokaler Fotospeicher konnte nicht geöffnet werden.'));
    request.onblocked = () => reject(new Error('Lokaler Fotospeicher wird noch von einem anderen Fenster verwendet.'));
  }).catch((error) => {
    databasePromise = null;
    throw error;
  });

  return databasePromise;
}

function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Lokaler Fotospeicher ist fehlgeschlagen.'));
  });
}

function transactionResult(transaction) {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onabort = transaction.onerror = () => reject(transaction.error || new Error('Lokaler Fotospeicher ist fehlgeschlagen.'));
  });
}

export async function listQueuedPhotos(repo) {
  if (!repo) return [];
  const database = await openDatabase();
  const transaction = database.transaction(STORE_NAME, 'readonly');
  const completed = transactionResult(transaction);
  const photos = await requestResult(transaction.objectStore(STORE_NAME).index('repo').getAll(repo));
  await completed;
  return photos.sort((left, right) => left.createdAt.localeCompare(right.createdAt));
}

export async function saveQueuedPhoto(photo) {
  return saveQueuedPhotos([photo]);
}

export async function saveQueuedPhotos(photos) {
  if (!Array.isArray(photos) || photos.some((photo) => !photo?.id || !photo?.repo || !photo?.bytes || !photo?.kind || !photo?.name)) {
    throw new TypeError('Fotos, Ziel-Repo und Dateiname müssen vollständig sein.');
  }
  const database = await openDatabase();
  const transaction = database.transaction(STORE_NAME, 'readwrite');
  const completed = transactionResult(transaction);
  const store = transaction.objectStore(STORE_NAME);
  photos.forEach((photo) => store.put({ ...photo, createdAt: photo.createdAt || new Date().toISOString() }));
  await completed;
}

export async function deleteQueuedPhoto(id) {
  const database = await openDatabase();
  const transaction = database.transaction(STORE_NAME, 'readwrite');
  const completed = transactionResult(transaction);
  transaction.objectStore(STORE_NAME).delete(id);
  await completed;
}

export async function deleteQueuedPhotos(ids) {
  const database = await openDatabase();
  const transaction = database.transaction(STORE_NAME, 'readwrite');
  const completed = transactionResult(transaction);
  const store = transaction.objectStore(STORE_NAME);
  ids.forEach((id) => store.delete(id));
  await completed;
}

// Record the receipt and update the matching queued copies in one transaction.
// A late response must never delete a replacement or another team's photo.
export async function commitSubmission(batch, result, requestId) {
  const repo = batch[0]?.repo;
  if (!repo || !requestId || !Number.isSafeInteger(result.number) || result.number <= 0 ||
      !['closed', 'open'].includes(result.state) || !Array.isArray(result.added) ||
      new Set(batch.map(item => item.name)).size !== batch.length ||
      batch.some(item => item.repo !== repo || item.retryRequestId !== requestId)) {
    throw new Error('Invalid submission receipt');
  }
  const confirmed = batch.filter(item => result.added.includes(item.name));
  if (!confirmed.length) throw new Error('No matching files');
  const closed = result.state === 'closed' && !result.merged;
  const receipt = {
    id: repo + '#' + result.number, repo, number: result.number,
    url: 'https://github.com/' + repo + '/pull/' + result.number,
    requestId, createdAt: new Date().toISOString(), count: confirmed.length,
    names: confirmed.map(item => item.name), shas: confirmed.map(item => item.sha),
    photos: confirmed.map(({ kind, lat, lon, name, sha }) => ({ kind, lat, lon, name, sha }))
  };
  const database = await openDatabase();
  const tx = database.transaction([STORE_NAME, SUBMITTED_STORE_NAME], 'readwrite');
  const completed = transactionResult(tx);
  const queue = tx.objectStore(STORE_NAME);
  const remaining = [];
  for (const item of batch) {
    const read = queue.get(item.id);
    read.onsuccess = () => {
      const current = read.result;
      if (current?.repo !== repo || current.retryRequestId !== requestId ||
          current.sha !== item.sha || current.name !== item.name || current.kind !== item.kind) {
        tx.abort();
        return;
      }
      const accepted = result.added.includes(current.name);
      if (accepted && !closed) {
        queue.delete(item.id);
      } else {
        delete current.retryRequestId;
        if (accepted) current.closedPrNumber = result.number;
        queue.put(current);
        remaining.push(current);
      }
    };
  }
  tx.objectStore(SUBMITTED_STORE_NAME).put(receipt);
  await completed;
  return { closed, remaining, receipt };
}

export async function listSubmissions(repo) {
  if (!repo) return [];
  const database = await openDatabase();
  const transaction = database.transaction(SUBMITTED_STORE_NAME, 'readonly');
  const completed = transactionResult(transaction);
  const submissions = await requestResult(transaction.objectStore(SUBMITTED_STORE_NAME).index('repo').getAll(repo));
  await completed;
  const cutoff = Date.now() - 365 * 24 * 60 * 60 * 1000;
  const expired = submissions.filter((submission) => Date.parse(submission.createdAt) < cutoff);
  if (expired.length) {
    const cleanup = database.transaction(SUBMITTED_STORE_NAME, 'readwrite');
    const cleanupCompleted = transactionResult(cleanup);
    const store = cleanup.objectStore(SUBMITTED_STORE_NAME);
    expired.forEach((submission) => store.delete(submission.id));
    await cleanupCompleted;
  }
  return submissions.filter((submission) => Date.parse(submission.createdAt) >= cutoff).sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}
