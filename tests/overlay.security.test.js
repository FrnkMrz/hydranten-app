import { describe, expect, it, vi } from 'vitest';
import { showConfirmOverlay, showMessageOverlay, showProcessOverlay } from '../src/components/overlay.js';

describe('process overlay security', () => {
    it('renders OSM identifiers as text instead of HTML', async () => {
        document.body.innerHTML = '';
        const maliciousId = '<img src=x onerror=alert(1)>';

        showProcessOverlay(document.body, 'Saving', async () => ({
            id: maliciousId,
            changeset: maliciousId,
        }));

        await vi.waitFor(() => {
            expect(document.body.textContent).toContain(maliciousId);
        });

        expect(document.body.querySelector('img')).toBeNull();
    });

    it('colours levelled log lines by class and escapes their text', async () => {
        document.body.innerHTML = '';
        let finish;

        showProcessOverlay(document.body, 'Saving', (log) => {
            log({ level: 'success', text: 'Standort: <img src=x onerror=alert(1)>' });
            log('plain <b>line</b>');
            return new Promise(resolve => { finish = resolve; });
        });

        const lines = document.body.querySelectorAll('.hj-log-line');
        expect(lines).toHaveLength(2);
        expect(lines[0].className).toContain('text-ivory');
        expect(lines[0].className).not.toContain('text-ivory/');
        expect(lines[0].textContent.trim()).toBe('Standort: <img src=x onerror=alert(1)>');
        expect(lines[1].className).toContain('text-ivory/60');
        expect(document.body.querySelector('img, b')).toBeNull();
        finish();
    });

    it('escapes the process overlay title and uses a native dialog with aria-labelledby', () => {
        document.body.innerHTML = '';
        let finish;

        showProcessOverlay(document.body, '<img src=x onerror=alert(1)>', () => new Promise(resolve => {
            finish = resolve;
        }));

        const dialog = document.body.querySelector('dialog');
        expect(dialog).not.toBeNull();
        expect(dialog.getAttribute('aria-labelledby')).toBe('process-overlay-title');
        expect(dialog.querySelector('#process-overlay-title')?.textContent.trim()).toBe('<img src=x onerror=alert(1)>');
        expect(document.body.querySelector('img')).toBeNull();
        finish();
    });

    it('renders message and confirm overlays as native dialogs that handle cancel', () => {
        vi.useFakeTimers();
        document.body.innerHTML = '';
        const onCancel = vi.fn();
        const onClose = vi.fn();

        showMessageOverlay(document.body, 'Title', 'Body', 'info', onClose);
        const msgDialog = document.body.querySelector('dialog');
        expect(msgDialog).not.toBeNull();
        expect(msgDialog.getAttribute('aria-labelledby')).toBe('msg-overlay-title');
        msgDialog.dispatchEvent(new Event('cancel', { cancelable: true }));
        vi.advanceTimersByTime(250);
        expect(onClose).toHaveBeenCalledTimes(1);

        showConfirmOverlay(document.body, 'Confirm', 'Sure?', vi.fn(), onCancel);
        const confirmDialog = document.body.querySelector('dialog');
        expect(confirmDialog).not.toBeNull();
        expect(confirmDialog.getAttribute('aria-labelledby')).toBe('confirm-overlay-title');
        expect(confirmDialog.querySelector('#confirm-no-btn')?.hasAttribute('autofocus')).toBe(true);
        confirmDialog.dispatchEvent(new Event('cancel', { cancelable: true }));
        vi.advanceTimersByTime(250);
        expect(onCancel).toHaveBeenCalledTimes(1);

        vi.useRealTimers();
    });
});
