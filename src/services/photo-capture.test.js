import { describe, expect, it } from 'vitest';
import { canSubmitCapturedPhoto, photoKindForOsmTags } from './photo-capture.js';

describe('photo capture eligibility', () => {
  it('maps supported emergency objects to photo kinds', () => {
    expect(photoKindForOsmTags({ emergency: 'fire_hydrant' })).toBe('fire_hydrant');
    expect(photoKindForOsmTags({ emergency: 'suction_point' })).toBe('suction_point');
    expect(photoKindForOsmTags({ emergency: 'defibrillator' })).toBe('defibrillator');
    expect(photoKindForOsmTags({ emergency: 'water_tank' })).toBe('water_tank');
    expect(photoKindForOsmTags({ emergency: 'fire_station' })).toBeNull();
    expect(photoKindForOsmTags()).toBeNull();
  });

  it('rejects placeholders and unsupported or missing captures', () => {
    const bitmap = {};
    expect(canSubmitCapturedPhoto({ bitmap, kind: 'fire_hydrant' })).toBe(true);
    expect(canSubmitCapturedPhoto({ bitmap, kind: 'fire_hydrant', isPlaceholder: true })).toBe(false);
    expect(canSubmitCapturedPhoto({ kind: 'fire_hydrant' })).toBe(false);
    expect(canSubmitCapturedPhoto({ bitmap, kind: 'fire_station' })).toBe(false);
  });
});
