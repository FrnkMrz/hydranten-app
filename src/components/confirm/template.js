import { t } from '../../services/i18n.js';
import { icon } from '../icons.js';
import { renderAedFormMarkup } from './aed-form.js';

export function renderConfirmView(editMode = false) {
   // Size the edit map against the available screen height, including after rotation.
   const mapHeight = editMode ? 'h-[48%] max-h-[34rem]' : 'h-[25vh]';
   // Keep the edit controls outside the scroll area so they cannot cover input fields.
   const footerClass = editMode
      ? 'shrink-0 w-full px-4 py-3'
      : 'fixed bottom-0 left-0 right-0 p-4 pb-20 bg-gradient-to-t from-ink-900 via-ink-900/95 to-transparent z-50';
   return `
    <div class="hj-screen h-full w-full flex flex-col animate-fade-in pb-safe">
      <!-- Existing objects open with a large map; new-object flow keeps its compact preview. -->
      <div id="map-shell" class="relative w-full ${mapHeight} bg-ink-800 shrink-0 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)]">
        
        <!-- MAIN: Map -->
        <div id="map" class="w-full h-full z-0"></div>

        <!-- OVERLAY: Photo (Thumbnail - Smaller) -->
        <div class="absolute bottom-4 right-4 w-20 h-28 rounded-2xl border border-ivory/80 shadow-2xl overflow-hidden bg-black z-50 transition transform origin-bottom-right hover:scale-[2.5] active:scale-[2.5] cursor-pointer group">
            <img id="preview-img" class="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition" alt="${t('confirm.preview_alt')}" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
        </div>

        <!-- Back Button (Floating) - Ensuring correct z-index -->
        <div class="absolute left-4 z-50" style="top: calc(0.75rem + env(safe-area-inset-top, 20px));">
           <button id="retake-btn" class="hj-fab" aria-label="${t('confirm.back_btn_aria') || 'Back to Camera'}">
              ${icon('arrowLeft')}
           </button>
        </div>

        <!-- Accuracy Pill & Retry -->
        <div class="absolute right-4 z-50 flex flex-col items-end gap-2" style="top: calc(0.75rem + env(safe-area-inset-top, 20px));">
           <!-- Accuracy Pill Removed -->
           <!--
           <div class="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-white/90 border border-white/10 shadow-lg" id="geo-status-pill">
              GPS: ...
           </div>
           -->
           
           <button id="gps-retry-btn" class="hj-pill min-h-9 px-3.5 py-2 text-[11px] font-medium text-ivory active:scale-95 transition hidden flex items-center gap-1.5" aria-label="${t('confirm.retry_gps_aria')}">
              ${icon('refresh', 'w-3.5 h-3.5')}<span>GPS</span>
           </button>
           <span id="gps-accuracy-hint" class="hidden max-w-[15rem] rounded-xl bg-ink-950/85 px-3 py-2 text-right text-[11px] leading-snug text-ivory shadow-lg" role="status" aria-live="polite"></span>
        </div>

        ${editMode ? `
        <div id="position-view-controls" class="absolute bottom-3 left-3 right-3 z-50 flex items-center justify-between gap-2">
           <span id="way-status" class="hj-pill px-3 py-2 text-[11px] leading-tight" role="status"></span>
           <div class="flex gap-2">
             <button id="way-retry-btn" class="hj-btn hj-btn-ghost min-h-11 px-3 hidden">${t('confirm.way_retry')}</button>
             <button id="position-change-btn" class="hj-btn hj-btn-light min-h-11 px-3">${t('confirm.change_position')}</button>
           </div>
        </div>
        <div id="position-mode-controls" class="pointer-events-none absolute inset-0 z-[70] hidden flex-col justify-between bg-ink-950/25 p-4" style="padding-top:calc(1rem + env(safe-area-inset-top, 0px));padding-bottom:calc(1rem + env(safe-area-inset-bottom, 0px))">
           <div class="self-center rounded-2xl bg-ink-950/85 px-4 py-3 text-center text-sm text-ivory shadow-xl" id="position-instruction">${t('confirm.position_instruction')}</div>
           <div class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-ember-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]" aria-hidden="true">${icon('locate', 'w-12 h-12')}</div>
           <div class="mt-auto grid grid-cols-3 gap-2">
             <button id="position-original-btn" class="pointer-events-auto hj-btn hj-btn-ghost min-h-12 px-2 text-xs">${t('confirm.position_restore')}</button>
             <button id="position-cancel-btn" class="pointer-events-auto hj-btn hj-btn-ghost min-h-12 px-2">${t('general.cancel')}</button>
             <button id="position-apply-btn" class="pointer-events-auto hj-btn hj-btn-light min-h-12 px-2">${t('confirm.position_apply')}</button>
           </div>
        </div>` : `
        <div class="absolute bottom-4 left-4 z-50">
           <button id="map-expand-btn" class="hj-fab" aria-label="${t('confirm.position_adjustable')}">${icon('expand')}</button>
        </div>`}
      </div>

      <!-- Scrollable Form Content -->
      <div class="custom-scrollbar flex-grow overflow-y-auto px-4 pt-6 ${editMode ? 'pb-4' : 'pb-48'} space-y-7">
         
         <div class="relative mb-4 flex items-center justify-center gap-3">
            <h2 id="confirm-title" class="hj-wordmark text-[2.2rem]">${t('confirm.title')}</h2>
            
            <!-- Delete Button Container (injected via JS if edit mode) -->
            <!-- Delete Button Container REMOVED from header -->
            <div id="delete-btn-container" class="hidden"></div>
         </div>

         <!-- Type Selection (Grid) -->
          <div class="space-y-3">
             <h3 class="hj-eyebrow ml-1">${t('confirm.type_label')}</h3>
             
             <!-- Row 1: Main Types (above-ground / underground hydrant) -->
             <div id="type-grid-main" class="grid grid-cols-2 gap-2">
                 <!-- JS Populated Main -->
             </div>
             
             <!-- Row 2: Secondary Types -->
             <div id="type-grid-secondary" class="grid grid-cols-4 gap-2">
                 <!-- JS Populated Secondary -->
             </div>

             <!-- Row 3: AED (separate option at the very bottom, opens its own mask) -->
             <div id="type-grid-aed" class="pt-1">
                 <!-- JS Populated AED -->
             </div>
             <p id="hydrant-preserved-values" class="hidden text-xs leading-relaxed text-ivory/55" aria-live="polite"></p>
             
             <!-- SIGN Container (Moved here for proximity) -->
             <div id="sign-container" class="hidden mt-3 animate-fade-in">
                 <label class="hj-eyebrow block mb-1.5">${t('confirm.sign_label')}</label>
                 <div class="hj-seg grid grid-cols-3 gap-1">
                     <button type="button" class="sign-option-btn hj-seg-btn min-h-[44px] px-1 text-xs flex items-center justify-center gap-1.5" data-value="yes">
                        ${icon('check', 'w-4 h-4')} ${t('confirm.sign_options.yes')}
                     </button>
                     <button type="button" class="sign-option-btn hj-seg-btn min-h-[44px] px-1 text-xs flex items-center justify-center gap-1.5" data-value="no">
                        ${icon('close', 'w-4 h-4')} ${t('confirm.sign_options.no')}
                     </button>
                     <button type="button" class="sign-option-btn hj-seg-btn min-h-[44px] px-1 text-xs flex items-center justify-center gap-1.5" data-value="unknown">
                        ${icon('question', 'w-4 h-4')} ${t('confirm.sign_options.unknown')}
                     </button>
                 </div>
                 <input type="hidden" id="hydrant-sign" value="unknown">
             </div>

             <input type="hidden" id="hydrant-type" value="pillar">
          </div>

         <!-- Position Selection -->
         <div id="position-container" class="space-y-3">
             <h3 class="hj-eyebrow ml-1">${t('confirm.position_label')}</h3>
             <div class="hj-seg grid grid-cols-5 gap-1">
                 <button type="button" class="pos-option-btn hj-seg-btn min-h-[44px] min-w-0 px-0.5 text-[10px] tracking-tight leading-tight flex flex-col items-center justify-center gap-1.5 py-2.5" data-value="">
                    ${icon('posNone', 'w-6 h-6')}<span class="max-w-full hyphens-auto [overflow-wrap:anywhere]">${t('confirm.locations.none')}</span>
                 </button>
                <button type="button" class="pos-option-btn hj-seg-btn min-h-[44px] min-w-0 px-0.5 text-[10px] tracking-tight leading-tight flex flex-col items-center justify-center gap-1.5 py-2.5" data-value="sidewalk">
                   ${icon('posSidewalk', 'w-6 h-6')}<span class="max-w-full hyphens-auto [overflow-wrap:anywhere]">${t('confirm.locations.sidewalk')}</span>
                </button>
                <button type="button" class="pos-option-btn hj-seg-btn min-h-[44px] min-w-0 px-0.5 text-[10px] tracking-tight leading-tight flex flex-col items-center justify-center gap-1.5 py-2.5" data-value="lane">
                   ${icon('posLane', 'w-6 h-6')}<span class="max-w-full hyphens-auto [overflow-wrap:anywhere]">${t('confirm.locations.street')}</span>
                </button>
                <button type="button" class="pos-option-btn hj-seg-btn min-h-[44px] min-w-0 px-0.5 text-[10px] tracking-tight leading-tight flex flex-col items-center justify-center gap-1.5 py-2.5" data-value="parking_lane">
                   ${icon('posParking', 'w-6 h-6')}<span class="max-w-full hyphens-auto [overflow-wrap:anywhere]">${t('confirm.locations.parking')}</span>
                </button>
                <button type="button" class="pos-option-btn hj-seg-btn min-h-[44px] min-w-0 px-0.5 text-[10px] tracking-tight leading-tight flex flex-col items-center justify-center gap-1.5 py-2.5" data-value="green">
                   ${icon('posGreen', 'w-6 h-6')}<span class="max-w-full hyphens-auto [overflow-wrap:anywhere]">${t('confirm.locations.green')}</span>
                </button>
             </div>
             <input type="hidden" id="hydrant-position" value="sidewalk">
         </div>

         <!-- AED mask (own input mask, only visible when the AED type is selected) -->
         ${renderAedFormMarkup()}

         <!-- Hydrant details (hidden completely when the AED type is selected) -->
         <div id="hydrant-details-container" class="space-y-5 pt-6 border-t border-ivory/10">
            
            <!-- Diameter / Volume -->
             <div id="diameter-container">
                 <label for="hydrant-diameter" class="hj-eyebrow block mb-1.5">${t('confirm.diameter_label')}</label>
                 <!-- Using type="tel" to trigger numeric keypad on mobile but avoid spinner arrows -->
                  <input type="tel" inputmode="numeric" pattern="[0-9]*" id="hydrant-diameter" placeholder="${t('confirm.diameter_placeholder')}" class="hj-input appearance-none">
             </div>

            <div id="volume-container" class="hidden">
                <label for="hydrant-volume" class="hj-eyebrow block mb-1.5">Volumen (m³)</label>
                <input type="text" id="hydrant-volume" placeholder="${t('confirm.volume_placeholder')}" class="hj-input">
            </div>

            <div class="space-y-4">
               <!-- SIGN Container removed from here -->
               
               <div id="ref-container">
                  <label id="hydrant-ref-label" for="hydrant-ref" class="hj-eyebrow block mb-1.5">${t('confirm.number_label')}</label>
                  <input type="text" id="hydrant-ref" placeholder="${t('confirm.number_placeholder')}" maxlength="50" class="hj-input">
               </div>

               <!-- Water Source (NEW) -->
               <div id="water-source-container">
                  <label for="hydrant-water-source" class="hj-eyebrow block mb-1.5">${t('confirm.water_source_label')}</label>
                   <div class="relative">
                      <select id="hydrant-water-source" class="hj-input appearance-none">
                        <option value="">${t('confirm.water_source_default')}</option>
                        <option value="main">${t('confirm.water_source_main')}</option>
                        <option value="groundwater">${t('confirm.water_source_groundwater')}</option>
                        <option value="pond">${t('confirm.water_source_pond')}</option>
                        <option value="lake">${t('confirm.water_source_lake')}</option>
                        <option value="river">${t('confirm.water_source_river')}</option>
                        <option value="reservoir">${t('confirm.water_source_reservoir')}</option>
                      </select>
                      <!-- Custom Arrow -->
                      <div class="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-ivory/50">
                        ${icon('chevronDown', 'w-4 h-4')}
                      </div>
                   </div>
               </div>
               
               <div>
                  <label for="hydrant-note" class="hj-eyebrow block mb-1.5">${t('confirm.notes_label')}</label>
                  <textarea id="hydrant-note" placeholder="${t('confirm.notes_placeholder')}" maxlength="255" class="hj-input h-24 resize-none"></textarea>
               </div>
            </div>
         </div>

          <!-- DELETE BUTTON SECTION (New) -->
          <div id="delete-section" class="pt-8 pb-4 hidden">
             <button id="delete-hydrant-btn" class="hj-btn hj-btn-danger w-full">
                ${icon('trash', 'w-[1.125rem] h-[1.125rem]')}
                <span>${t('confirm.delete_btn')}</span>
             </button>
          </div>
      </div>

      <!-- Submit Footer -->
      <div class="${footerClass} max-w-sm mx-auto">
         <button id="submit-img-btn" class="hj-btn hj-btn-light w-full min-h-[3.75rem] text-[0.8125rem] uppercase tracking-[0.2em]">
            <span>${t('confirm.upload_btn')}</span>
         </button>
      </div>
    </div>
  `;
}
