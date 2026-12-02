import { auth } from '../services/auth.js';
import { fetchNodeData, updateHydrant, deleteHydrant } from '../services/osm.js';
import { renderConfirmView, initConfirmView } from '../components/confirm-view.js';
import { t } from '../services/i18n.js';
import { icon as renderIcon } from '../components/icons.js';
import { setEditDraftDirty } from '../services/edit-draft.js';

const EDIT_LOAD_TIMEOUT_MS = 15000;

function createButton(label, className, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.textContent = label;
    button.addEventListener('click', onClick);
    return button;
}

function renderLoading(app, nodeId, onCancel) {
    const container = document.createElement('section');
    container.className = 'hj-screen h-full w-full flex flex-col items-center justify-center gap-5 p-8 text-center animate-fade-in';
    container.setAttribute('role', 'status');
    container.setAttribute('aria-live', 'polite');

    const spinner = document.createElement('div');
    spinner.className = 'hj-spinner h-9 w-9';
    spinner.setAttribute('aria-hidden', 'true');

    const heading = document.createElement('h1');
    heading.className = 'hj-wordmark text-[2.2rem]';
    heading.textContent = t('confirm.title_edit');

    const message = document.createElement('p');
    message.className = 'max-w-xs text-sm text-ivory/65';
    message.textContent = t('messages.loading_hydrant').replace('{id}', nodeId);

    const cancel = createButton(
        t('confirm.cancel_btn'),
        'hj-btn hj-btn-ghost px-6',
        onCancel
    );

    container.append(spinner, heading, message, cancel);
    app.replaceChildren(container);
}

function renderLoadError(app, nodeId, error, { onRetry, onCancel }) {
    const container = document.createElement('section');
    container.className = 'hj-screen h-full w-full flex flex-col items-center justify-center gap-5 p-8 text-center animate-fade-in';

    const icon = document.createElement('div');
    icon.className = 'hj-medallion hj-medallion-ember';
    // Static markup from the icon set.
    icon.innerHTML = renderIcon(error.message === 'NODE_DELETED' ? 'pin' : 'alert', 'w-6 h-6');
    icon.setAttribute('aria-hidden', 'true');

    const heading = document.createElement('h1');
    heading.className = 'hj-wordmark text-[2.2rem]';
    heading.textContent = error.message === 'NODE_DELETED' ? t('error.node_deleted') : t('error.load_failed');

    const message = document.createElement('p');
    message.className = 'max-w-sm text-sm leading-relaxed text-ivory/65';
    message.textContent = error.message === 'NODE_DELETED'
        ? t('messages.edit_node_deleted_hint')
        : t('messages.edit_load_retry').replace('{id}', nodeId);

    const actions = document.createElement('div');
    actions.className = 'flex w-full max-w-sm flex-col gap-3';
    if (error.message !== 'NODE_DELETED') {
        actions.append(createButton(
            t('general.retry'),
            'hj-btn hj-btn-light w-full',
            onRetry
        ));
    }
    actions.append(createButton(
        t('error.back_to_map'),
        'hj-btn hj-btn-ghost w-full',
        onCancel
    ));

    container.append(icon, heading, message, actions);
    app.replaceChildren(container);
}

export function handleEdit(nodeId, app, callbacks) {
    const { showSettings, showIntro } = callbacks;

    if (!auth.authenticated()) {
        import('../components/overlay.js').then(({ showMessageOverlay }) => {
            showMessageOverlay(app, t('general.error'), t('messages.please_login'), 'error', () => showSettings());
        });
        return;
    }

    let activeController = null;
    let disposed = false;
    let cleanupConfirm = null;
    let initialDataSnapshot = null;

    const showConflictComparison = async () => {
        const { showMessageOverlay } = await import('../components/overlay.js');
        try {
            const latest = await fetchNodeData(nodeId);
            const oldTags = initialDataSnapshot?.tags || {};
            const changed = [...new Set([...Object.keys(oldTags), ...Object.keys(latest.tags || {})])]
                .filter(key => oldTags[key] !== latest.tags?.[key] ||
                    Object.prototype.hasOwnProperty.call(oldTags, key) !== Object.prototype.hasOwnProperty.call(latest.tags || {}, key));
            const positionChanged = initialDataSnapshot && (latest.lat !== initialDataSnapshot.lat || latest.lng !== initialDataSnapshot.lng);
            const details = changed.slice(0, 10).map(key =>
                `${key}: ${oldTags[key] ?? '∅'} → ${latest.tags?.[key] ?? '∅'}`
            );
            if (positionChanged) details.push(`${t('confirm.position_label')}: ${initialDataSnapshot.lat}, ${initialDataSnapshot.lng} → ${latest.lat}, ${latest.lng}`);
            const dialog = document.createElement('div');
            dialog.className = 'hj-backdrop absolute inset-0 z-[120] flex items-center justify-center p-5';
            const panel = document.createElement('section');
            panel.className = 'hj-dialog w-full max-w-sm p-6';
            const heading = document.createElement('h2');
            heading.className = 'hj-wordmark text-xl mb-3';
            heading.textContent = t('upload_log.conflict_title');
            const summary = document.createElement('p');
            summary.className = 'text-sm leading-relaxed text-ivory/70 mb-4';
            summary.textContent = details.length
                ? `${t('upload_log.conflict_changes')}: ${details.join('; ')}`
                : t('upload_log.conflict_no_tag_changes');
            const actions = document.createElement('div');
            actions.className = 'grid grid-cols-2 gap-2';
            const keepDraft = createButton(t('upload_log.conflict_keep_draft'), 'hj-btn hj-btn-ghost w-full', () => dialog.remove());
            const reload = createButton(t('upload_log.conflict_reload'), 'hj-btn hj-btn-light w-full', () => {
                dialog.remove();
                setEditDraftDirty(false);
                load();
            });
            panel.append(heading, summary, actions);
            actions.append(keepDraft, reload);
            dialog.append(panel);
            app.append(dialog);
        } catch (_error) {
            showMessageOverlay(app, t('upload_log.conflict_title'), t('upload_log.conflict_load_failed'), 'error');
        }
    };

    const load = async () => {
        cleanupConfirm?.();
        cleanupConfirm = null;
        initialDataSnapshot = null;
        activeController?.abort();
        const controller = new AbortController();
        activeController = controller;
        let timedOut = false;
        const timeoutId = window.setTimeout(() => {
            timedOut = true;
            controller.abort();
        }, EDIT_LOAD_TIMEOUT_MS);

        renderLoading(app, nodeId, () => {
            disposed = true;
            controller.abort();
            showIntro();
        });

        try {
            const nodeData = await fetchNodeData(nodeId, { signal: controller.signal });
            if (disposed || controller.signal.aborted) return;
            initialDataSnapshot = { ...nodeData, tags: { ...nodeData.tags } };

            app.innerHTML = renderConfirmView(true);
            const title = app.querySelector('#confirm-title');
            if (title) {
                title.textContent = nodeData.tags?.emergency === 'defibrillator'
                    ? t('confirm.aed_title_edit')
                    : t('confirm.title_edit');
            }

            cleanupConfirm = initConfirmView(
                app,
                null,
                { lat: nodeData.lat, lng: nodeData.lng, accuracy: 0 },
                { back: showIntro },
                data => {
                    import('../components/overlay.js').then(({ showProcessOverlay }) => {
                        showProcessOverlay(
                            app,
                            t('messages.saving_data'),
                            log => updateHydrant(data.id, data.version, data.tags, data.lat, data.lng, log),
                            { onClose: result => { if (result) { setEditDraftDirty(false); showIntro(); } }, onConflict: showConflictComparison }
                        );
                    });
                },
                true,
                nodeData,
                (id, version) => {
                    import('../components/overlay.js').then(({ showProcessOverlay }) => {
                        showProcessOverlay(
                            app,
                            t('messages.deleting_data'),
                            log => deleteHydrant(id, version, nodeData.lat, nodeData.lng, nodeData.tags, log),
                            { onClose: result => { if (result) { setEditDraftDirty(false); showIntro(); } } }
                        );
                    });
                }
            );
        } catch (error) {
            if (disposed || controller.signal.aborted && !timedOut) return;
            const loadError = timedOut ? new Error('Network Timeout') : error;
            renderLoadError(app, nodeId, loadError, {
                onRetry: () => load(),
                onCancel: () => {
                    disposed = true;
                    controller.abort();
                    showIntro();
                }
            });
        } finally {
            window.clearTimeout(timeoutId);
            if (activeController === controller) activeController = null;
        }
    };

    load();
    return () => {
        disposed = true;
        activeController?.abort();
        cleanupConfirm?.();
        cleanupConfirm = null;
    };
}
