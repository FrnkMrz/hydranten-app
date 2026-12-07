import { describe, expect, it } from 'vitest';
import { CHECKLIST_DE, KINDS, RIGHTS_TEXT } from './redact/core.js';
import { PhotoReader } from './reader/index.js';

describe('vendored open-object-photos contract', () => {
  it('includes the supported cistern kind and the required photo consent checklist', () => {
    expect(KINDS).toContain('water_tank');
    expect(CHECKLIST_DE.map(({ id }) => id)).toEqual(['persons', 'plates', 'addresses', 'object', 'rights']);
    expect(RIGHTS_TEXT).toContain('selbst aufgenommen');
  });

  it('provides the reader used to check published photos without sending the exact position', () => {
    expect(new PhotoReader({ publishers: [] })).toBeInstanceOf(PhotoReader);
  });
});
