import { describe, expect, it } from 'vitest';
import { prepareHydrantUpdate } from '../src/services/hydrant-edit.js';

const hydrantForm = (overrides = {}) => ({
    type: 'underground', position: 'street', diameter: '100', volume: '', ref: 'H-1',
    note: 'Alt', sign: 'no', source: 'main', ...overrides
});

describe('prepareHydrantUpdate', () => {
    it('preserves unknown and non-edited tags byte-for-byte when one field changes', () => {
        const tags = {
            emergency: 'fire_hydrant', 'fire_hydrant:type': 'underground', 'fire_hydrant:position': 'street',
            'fire_hydrant:diameter': '100', 'fire_hydrant:diameter:signed': 'no', 'ref:signed': 'no',
            ref: 'H-1', water_source: 'main', note: 'Alt', description: 'separate text', custom: ' x ',
            'fire_hydrant:unknown': 'untouched'
        };
        const plan = prepareHydrantUpdate(tags, hydrantForm(), hydrantForm({ ref: 'H-2' }));
        expect(plan.tags).toEqual({ ...tags, ref: 'H-2' });
        expect(plan.changedKeys).toEqual(['ref']);
    });

    it('keeps street as street until the user deliberately changes the position', () => {
        const tags = { emergency: 'fire_hydrant', 'fire_hydrant:type': 'underground', 'fire_hydrant:position': 'street' };
        expect(prepareHydrantUpdate(tags, hydrantForm(), hydrantForm()).tags).toEqual(tags);
        expect(prepareHydrantUpdate(tags, hydrantForm(), hydrantForm({ position: 'lane' })).tags['fire_hydrant:position']).toBe('lane');
    });

    it('preserves both note and description when the note control is untouched', () => {
        const tags = { emergency: 'fire_hydrant', 'fire_hydrant:type': 'pillar', note: 'A', description: 'B', other: 'C' };
        const form = hydrantForm({ type: 'pillar', position: '', diameter: '', ref: '', note: 'A', sign: 'unknown', source: '' });
        expect(prepareHydrantUpdate(tags, form, { ...form, ref: 'R' }).tags).toEqual({ ...tags, ref: 'R' });
    });

    it('reports tags removed by an explicit type conversion', () => {
        const tags = { emergency: 'fire_hydrant', 'fire_hydrant:type': 'pillar', 'fire_hydrant:diameter': '80', custom: 'keep' };
        const before = hydrantForm({ type: 'pillar', position: '', diameter: '80', ref: '', note: '', sign: 'unknown', source: '' });
        const plan = prepareHydrantUpdate(tags, before, { ...before, type: 'cistern', volume: '30' });
        expect(plan.typeChanged).toBe(true);
        expect(plan.removedKeys).toContain('fire_hydrant:diameter');
        expect(plan.tags.custom).toBe('keep');
        expect(plan.tags['water_tank:volume']).toBe('30 m3');
    });

    it('keeps an explicit AED description correction during type conversion', () => {
        const tags = { emergency: 'fire_hydrant', 'fire_hydrant:type': 'pillar', description: 'Old AED text' };
        const before = hydrantForm({ type: 'pillar', position: '', diameter: '', ref: '', note: '', sign: 'unknown', source: '' });
        const plan = prepareHydrantUpdate(tags, before, {
            ...before,
            type: 'aed',
            aedTags: { description: 'Corrected AED text' }
        });

        expect(plan.tags.description).toBe('Corrected AED text');
        expect(plan.changedKeys).toContain('description');
    });

    it('treats an explicit clear as removal without touching unrelated tags', () => {
        const tags = { emergency: 'fire_hydrant', 'fire_hydrant:type': 'pillar', ref: 'R', custom: 'keep' };
        const before = hydrantForm({ type: 'pillar', position: '', diameter: '', ref: 'R', note: '', sign: 'unknown', source: '' });
        const plan = prepareHydrantUpdate(tags, before, { ...before, ref: '' });
        expect(plan.tags).toEqual({ emergency: 'fire_hydrant', 'fire_hydrant:type': 'pillar', custom: 'keep' });
        expect(plan.removedKeys).toEqual(['ref']);
    });
});
