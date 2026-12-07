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

export async function saveSubmission(submission) {
  const database = await openDatabase();
  const transaction = database.transaction(SUBMITTED_STORE_NAME, 'readwrite');
  const completed = transactionResult(transaction);
  transaction.objectStore(SUBMITTED_STORE_NAME).put({ ...submission, id: `${submission.repo}#${submission.number}`, createdAt: submission.createdAt || new Date().toISOString() });
  await completed;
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
