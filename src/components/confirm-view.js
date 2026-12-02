import { icon } from './icons.js';
import { t } from '../services/i18n.js';
import { prepareHydrantTags } from '../services/hydrant-logic.js';
import { renderConfirmView } from './confirm/template.js';
import { initMap } from './confirm/map.js';
import { initFormLogic } from './confirm/form.js';
import { initPhoto } from './confirm/photo.js';
import { setEditDraftDirty } from '../services/edit-draft.js';

// Retain export for backward compatibility if needed, but render is now imported
export { renderConfirmView };

export function initConfirmView(element, imageBlob, location, onRetake, onSubmit, editMode = false, initialData = null, onDelete = null) {
  try {
    // Guard Location
    if (!location && !editMode) {
      console.warn("ConfirmView: Location missing, using fallback.");
      location = { lat: 48.137, lng: 11.576, accuracy: 1000 };
    } else if (editMode && initialData) {
      location = { lat: initialData.lat, lng: initialData.lng, accuracy: 0 };
    }

    // 1. Initialize Map
    // Pass a callback for dirty checking if needed, or handle it inside form
    // We need 'checkChanges' to be available for map drag end
    let formLogic = null;
    const checkChangesWrapper = () => {
      if (formLogic && formLogic.checkChanges) formLogic.checkChanges();
    };

    const map = initMap(element, location, editMode, initialData, onRetake, checkChangesWrapper);

    // 2. Initialize Photo
    const cleanupPhoto = initPhoto(element, imageBlob, location, editMode);

    // 3. Initialize Form Logic
    formLogic = initFormLogic(element, location, editMode, initialData);

    // 4. Initialize Buttons & Orchestration (Submit, Delete, Back)

    // BACK / RETAKE BUTTON
    const retakeBtn = element.querySelector('#retake-btn');
    if (retakeBtn) {
      if (editMode) {
        // Convert to Cancel Button
        retakeBtn.classList.remove('hidden');
        retakeBtn.style.display = 'flex';
        retakeBtn.style.zIndex = '50';
        retakeBtn.setAttribute('aria-label', t('confirm.cancel_btn') || "Abbrechen");
        retakeBtn.innerHTML = icon('close');
      }

      retakeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (editMode && formLogic?.hasChanges() && !confirm(t('confirm.discard_changes'))) return;
        setEditDraftDirty(false);
        if (onRetake && typeof onRetake.back === 'function') {
          onRetake.back();
        } else {
          import('../components/overlay.js').then(({ showMessageOverlay }) => {
            showMessageOverlay(element, t('general.error'), t('error.back_unavailable'), 'error');
          });
        }
      });
    }

    // DELETE BUTTON
    if (editMode && onDelete) {
      const delSection = element.querySelector('#delete-section');
      if (delSection) delSection.classList.remove('hidden');

      const delBtn = element.querySelector('#delete-hydrant-btn');
      if (delBtn) {
        delBtn.setAttribute('aria-label', t('confirm.delete_btn'));
        delBtn.onclick = () => {
          let confirmMsg = t('confirm.delete_confirm');
          if (initialData.tags) {
            if (initialData.tags['emergency'] === 'water_tank') {
              confirmMsg = t('confirm.delete_confirm_cistern') || confirmMsg;
            } else if (initialData.tags['emergency'] === 'suction_point') {
              confirmMsg = t('confirm.delete_confirm_suction') || confirmMsg;
            } else if (initialData.tags['emergency'] === 'defibrillator') {
                confirmMsg = t('confirm.delete_confirm_aed') || confirmMsg;
            }
          }

          if (confirm(confirmMsg)) {
            onDelete(initialData.id, initialData.version);
          }
        };
      }
    }

    // SUBMIT BUTTON
    const submitBtn = element.querySelector('#submit-img-btn');

    if (submitBtn) {
      if (editMode) {
        submitBtn.innerHTML = `<span>${t('confirm.save_btn') || 'Speichern'}</span>`;
      }

      const submitHandler = (e) => {
        if (e) e.preventDefault();

        // Edit Mode: If no changes, just go back
        const changes = formLogic ? formLogic.hasChanges() : false;

        if (editMode && formLogic && !changes) {
          setEditDraftDirty(false);
          if (onRetake && onRetake.back) onRetake.back();
          return;
        }

        const typeInput = element.querySelector('#hydrant-type');
        const posInput = element.querySelector('#hydrant-position');
        const diameterInput = element.querySelector('#hydrant-diameter');
        const refInput = element.querySelector('#hydrant-ref');
        const noteInput = element.querySelector('#hydrant-note');
        const sourceInput = element.querySelector('#hydrant-water-source');
        const volumeInput = element.querySelector('#hydrant-volume');
        const signInput = element.querySelector('#hydrant-sign');
        const selectedType = typeInput ? typeInput.value : '';
        const selectedPos = posInput ? posInput.value : '';

        // AED: the AED mask plans which tags are written (additions and corrections, never deletions).
        // If a value is invalid, saving stops and the mask jumps to the field with the problem.
        let aedTags = {};
        if (selectedType === 'aed' && formLogic && formLogic.aedForm) {
          const plan = formLogic.aedForm.getPlan();
          if (!plan.ok) {
            formLogic.aedForm.showProblem(plan);
            return;
          }
          aedTags = plan.tags;
        }

        let tags;
        if (editMode && initialData && formLogic?.getUpdatePlan) {
          const plan = formLogic.getUpdatePlan();
          if (plan.typeChanged && plan.removedKeys.length) {
            const keys = plan.removedKeys.join(', ');
            if (!confirm(`${t('confirm.type_change_warning')}\n\n${keys}`)) return;
          }
          const positionChanged = Math.abs(location.lat - initialData.lat) > 0.000001 ||
            Math.abs(location.lng - initialData.lng) > 0.000001;
          const changeSummary = [...plan.changedKeys, ...(positionChanged ? [t('confirm.position_label')] : [])];
          if (!confirm(`${t('confirm.review_changes')}\n\n${changeSummary.join(', ')}`)) return;
          tags = plan.tags;
        } else {
          // Keep the established new-object behavior separate from the sparse edit patch.
          tags = prepareHydrantTags(
            {},
            selectedType,
            selectedPos,
            diameterInput ? diameterInput.value : null,
            refInput ? refInput.value : null,
            noteInput ? noteInput.value : null,
            sourceInput ? sourceInput.value : null,
            volumeInput ? volumeInput.value : null,
            signInput ? signInput.value : 'unknown',
            aedTags
          );
        }

        onSubmit({
          ...location,
          tags: tags,
          id: editMode ? initialData.id : null,
          version: editMode ? initialData.version : null
        });
      };

      submitBtn.addEventListener('click', submitHandler);
    }

    return () => {
      if (typeof cleanupPhoto === 'function') cleanupPhoto();
      if (map) {
        map._cleanupBasemap?.();
        map.remove();
      }
    };

  } catch (err) {
    console.error("FATAL ConfirmView Error", err);
    import('../components/overlay.js').then(({ showMessageOverlay }) => {
      showMessageOverlay(element, "UI Error", err.message, 'error');
    });
  }
}
