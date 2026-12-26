import { bboxIntersects } from '../vendor/open-object-photos/core/geo.js';

const METERS_PER_DEGREE = 111_320;
const FETCH_RADIUS_M = 100;

function boundsAround(lat, lon, radiusM) {
  const latDelta = radiusM / METERS_PER_DEGREE;
  const cosLatitude = Math.max(Math.abs(Math.cos((lat * Math.PI) / 180)), 0.01);
  const lonDelta = radiusM / (METERS_PER_DEGREE * cosLatitude);
  return [lon - lonDelta, lat - latDelta, lon + lonDelta, lat + latDelta];
}

/** Load the registry and nearby fixed cells before counting published photos. */
export async function loadPublishedPhotosNear(reader, photo, sourceRepo) {
  const previousErrorCount = reader.errors.length;
  const bounds = boundsAround(photo.lat, photo.lon, FETCH_RADIUS_M);
  if (!sourceRepo) throw new Error('Ziel-Repo fehlt');
  const publishers = await reader.loadRegistry();
  const normalizedSourceRepo = sourceRepo.toLowerCase();
  if (!publishers.some((publisher) => publisher.sourceRepo === normalizedSourceRepo)) {
    throw new Error('Registry ohne Ziel-Repo-Zuordnung');
  }
  const relevantPublishers = publishers.filter((publisher) => !publisher.bbox || bboxIntersects(publisher.bbox, bounds));
  if (relevantPublishers.some((publisher) => !publisher.sourceRepo)) throw new Error('Registry ohne Quell-Repo-Zuordnung');
  reader.sourceRepo = normalizedSourceRepo;
  // retryFailed: a directory that failed before must be fetched again, otherwise its photos would silently count as zero
  await reader.loadManifestsFor(bounds, undefined, { retryFailed: true });
  if (reader.errors.length > previousErrorCount) throw new Error('Fotoverzeichnis unvollständig');

  const published = await reader.photosNear({
    lat: photo.lat,
    lon: photo.lon,
    kind: photo.kind,
    radiusM: 30,
    fetchRadiusM: FETCH_RADIUS_M
  });
  if (reader.errors.length > previousErrorCount) throw new Error('Fotoverzeichnis unvollständig');
  return published;
}

export async function loadActiveSubmissionPhotos(repo, token, submissions, fetchImpl = globalThis.fetch) {
  if (!submissions.length) return [];
  if (!token) throw new Error('GitHub-Token fehlt');
  const [owner, name] = repo.split('/');
  if (!owner || !name) throw new Error('Ziel-Repo ungültig');

  const results = await Promise.all(submissions.map(async (submission) => {
    if (!Number.isInteger(submission.number) || submission.number < 1) throw new Error('Pull-Request-Nummer ungültig');
    const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(name)}/pulls/${submission.number}`;
    const response = await fetchImpl(url, {
      headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json' }
    });
    if (!response.ok) throw new Error(`Pull Request #${submission.number} konnte nicht geprüft werden`);
    const pull = await response.json();
    return pull.state === 'open' || pull.merged === true || Boolean(pull.merged_at) ? (submission.photos || []) : [];
  }));
  const withPhotos = results.flat();
  const withHashes = new Map();
  const withoutHashes = [];
  for (const photo of withPhotos) {
    if (photo.sha) withHashes.set(photo.sha, photo);
    else withoutHashes.push(photo);
  }
  return [...withHashes.values(), ...withoutHashes];
}

export function excludePublishedSubmissionPhotos(submissionPhotos, published) {
  const publishedIds = new Set(published.map((photo) => photo.id));
  return submissionPhotos.filter((photo) => !/^[0-9a-f]{64}$/i.test(photo.sha || '') || !publishedIds.has(photo.sha.slice(0, 16).toLowerCase()));
}

export async function resolveBatchRequestId(photos, newAttempt, makeStableId, makeNewId) {
  const storedIds = [...new Set(photos.map((photo) => photo.retryRequestId).filter(Boolean))];
  if (storedIds.length > 1) throw new Error('Wartende Fotos haben unterschiedliche Auftrags-IDs');
  if (storedIds.length) return storedIds[0];
  return newAttempt ? makeNewId() : makeStableId();
}

export function selectSubmissionBatch(photos, newAttempt) {
  if (newAttempt) {
    const firstClosed = photos.find((photo) => Number.isInteger(photo.closedPrNumber));
    if (firstClosed) return photos.filter((photo) => photo.closedPrNumber === firstClosed.closedPrNumber);
  }
  const retryPhotos = photos.filter((photo) => photo.retryRequestId);
  if (retryPhotos.length) {
    const requestId = retryPhotos[0].retryRequestId;
    return retryPhotos.filter((photo) => photo.retryRequestId === requestId);
  }
  if (!newAttempt) return photos;
  return [];
}

export function batchRequestKey(repo, photos) {
  const items = photos.map((photo) => `${photo.id}:${photo.sha || ''}`).sort().join(',');
  return `${repo}\n${items}`;
}
