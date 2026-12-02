import { prepareHydrantTags } from './hydrant-logic.js';

const has = (object, key) => Object.prototype.hasOwnProperty.call(object || {}, key);

function assignOrRemove(tags, key, value) {
    if (value === '' || value === null || value === undefined) delete tags[key];
    else tags[key] = String(value);
}

function applySign(tags, value) {
    if (value === 'yes') {
        tags['fire_hydrant:diameter:signed'] = 'yes';
        if (tags['ref:signed'] === 'no') delete tags['ref:signed'];
    } else if (value === 'no') {
        tags['fire_hydrant:diameter:signed'] = 'no';
        tags['ref:signed'] = 'no';
    } else {
        if (['yes', 'no'].includes(tags['fire_hydrant:diameter:signed'])) delete tags['fire_hydrant:diameter:signed'];
        if (['yes', 'no'].includes(tags['ref:signed'])) delete tags['ref:signed'];
    }
}

function applyChangedField(tags, originalTags, originalForm, nextForm, field) {
    if (originalForm[field] === nextForm[field]) return;
    switch (field) {
        case 'position': assignOrRemove(tags, 'fire_hydrant:position', nextForm.position); break;
        case 'diameter': assignOrRemove(tags, 'fire_hydrant:diameter', nextForm.diameter); break;
        case 'volume': {
            let value = String(nextForm.volume || '').trim();
            if (/^\d+$/.test(value)) value += ' m3';
            assignOrRemove(tags, 'water_tank:volume', value);
            break;
        }
        case 'ref': assignOrRemove(tags, 'ref', String(nextForm.ref || '').trim()); break;
        case 'source': assignOrRemove(tags, 'water_source', nextForm.source); break;
        case 'note': {
            const key = has(originalTags, 'note') ? 'note' : has(originalTags, 'description') ? 'description' : 'note';
            assignOrRemove(tags, key, String(nextForm.note || '').trim());
            break;
        }
        case 'sign': applySign(tags, nextForm.sign); break;
        default: break;
    }
}

/**
 * Creates a sparse, explicit edit plan from a frozen OSM tag snapshot. Unchanged fields are
 * never normalized or rebuilt, so unknown tags and values survive an unrelated form edit.
 */
export function prepareHydrantUpdate(originalTags, originalForm, nextForm) {
    const snapshot = { ...(originalTags || {}) };
    const tags = { ...snapshot };
    const typeChanged = originalForm.type !== nextForm.type;

    if (typeChanged) {
        const noteChanged = originalForm.note !== nextForm.note;
        const result = prepareHydrantTags(
            snapshot,
            nextForm.type,
            nextForm.position,
            nextForm.diameter,
            nextForm.ref,
            noteChanged ? nextForm.note : '',
            nextForm.source,
            nextForm.volume,
            nextForm.sign,
            nextForm.aedTags || {}
        );
        // Type conversion can remove hydrant-only tags, but it does not implicitly rewrite the
        // two independently meaningful OSM text tags. The note control edits only one of them.
        for (const key of ['note', 'description']) {
            // When the AED form explicitly corrects its description, keep that plan. The
            // hydrant note control is hidden in AED mode and must not overwrite it.
            if (has(nextForm.aedTags, key)) continue;
            if (!noteChanged && has(snapshot, key)) result[key] = snapshot[key];
            else if (noteChanged && key === (has(snapshot, 'note') ? 'note' : has(snapshot, 'description') ? 'description' : 'note')) {
                assignOrRemove(result, key, String(nextForm.note || '').trim());
            } else if (has(snapshot, key)) result[key] = snapshot[key];
        }
        return summarize(snapshot, result, true);
    }

    if (nextForm.type === 'aed') {
        const aed = prepareHydrantTags(snapshot, 'aed', '', '', '', '', '', '', 'unknown', nextForm.aedTags || {});
        return summarize(snapshot, aed, false);
    }

    const type = nextForm.type;
    const fields = [];
    if (type !== 'aed') fields.push('position');
    if (!['aed', 'suction_point', 'cistern'].includes(type)) fields.push('diameter', 'sign');
    if (type === 'cistern') fields.push('volume');
    if (!['aed', 'suction_point'].includes(type)) fields.push('ref');
    fields.push('source', 'note');
    for (const field of fields) applyChangedField(tags, snapshot, originalForm, nextForm, field);
    return summarize(snapshot, tags, false);
}

function summarize(originalTags, tags, typeChanged) {
    const allKeys = new Set([...Object.keys(originalTags), ...Object.keys(tags)]);
    const changedKeys = [...allKeys].filter(key => originalTags[key] !== tags[key] || has(originalTags, key) !== has(tags, key));
    const removedKeys = changedKeys.filter(key => has(originalTags, key) && !has(tags, key));
    return { tags, changedKeys, removedKeys, typeChanged, hasChanges: changedKeys.length > 0 };
}

