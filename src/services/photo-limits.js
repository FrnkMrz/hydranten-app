const METERS_PER_DEGREE = 111_320;
const FETCH_RADIUS_M = 100;

function boundsAround(lat, lon, radiusM) {
  const latDelta = radiusM / METERS_PER_DEGREE;
  const cosLatitude = Math.max(Math.abs(Math.cos((lat * Math.PI) / 180)), 0.01);
  const lonDelta = radiusM / (METERS_PER_DEGREE * cosLatitude);
  return [lon - lonDelta, lat - latDelta, lon + lonDelta, lat + latDelta];
}

/** Load the registry and nearby fixed cells before counting published photos. */
export async function loadPublishedPhotosNear(reader, photo) {
  const previousErrorCount = reader.errors.length;
  const bounds = boundsAround(photo.lat, photo.lon, FETCH_RADIUS_M);
  await reader.loadManifestsFor(bounds);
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
