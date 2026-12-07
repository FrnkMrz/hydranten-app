const PHOTO_KINDS = Object.freeze({
  fire_hydrant: 'fire_hydrant',
  suction_point: 'suction_point',
  defibrillator: 'defibrillator',
  water_tank: 'water_tank'
});

export function photoKindForOsmTags(tags = {}) {
  return PHOTO_KINDS[tags.emergency] || null;
}

export function canSubmitCapturedPhoto({ bitmap, isPlaceholder, kind }) {
  return Boolean(bitmap && !isPlaceholder && Object.values(PHOTO_KINDS).includes(kind));
}
