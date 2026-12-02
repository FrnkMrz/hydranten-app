let draftDirty = false;
let listenerInstalled = false;

function protectPageClose(event) {
    if (!draftDirty) return;
    event.preventDefault();
    event.returnValue = '';
}

function ensureGuard() {
    if (listenerInstalled || typeof window === 'undefined') return;
    window.addEventListener('beforeunload', protectPageClose);
    listenerInstalled = true;
}

export function setEditDraftDirty(value) {
    draftDirty = Boolean(value);
    if (draftDirty) ensureGuard();
}

export function hasEditDraftChanges() {
    return draftDirty;
}
