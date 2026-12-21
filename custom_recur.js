window.liveDesign = JSON.parse(
  localStorage.getItem('fa_live_sliders') || 'null'
) || { h: 42, rad: 10, hue: 245, btnMode: 'col', bgL: 96, cardL: 100 };
function renderLiveSliders() {
  let st = document.getElementById('sliderCss');
  if (!st) {
    st = document.createElement('style');
    st.id = 'sliderCss';
    document.head.appendChild(st);
  }
  const bg = 'hsl(' + liveDesign.hue + ', 25%, ' + liveDesign.bgL + '%)';
  const card = 'hsl(' + liveDesign.hue + ', 20%, ' + liveDesign.cardL + '%)';
  const btn = liveDesign.btnMode === 'white' ? '#ffffff' :
    liveDesign.btnMode === 'black' ? '#0f172a' :
    'hsl(' + liveDesign.hue + ', 75%, 48%)';
  const fg = liveDesign.btnMode === 'white' ? '#0f172a' : '#ffffff';
  const bd = liveDesign.btnMode === 'white' ? '1.5px solid #334155' : 'none';
  const fs = Math.round(liveDesign.h * 0.34);
  st.textContent =
    'html,body,#view,.main{background:' + bg + ' !important;}' +
    '.box,#top,#dock{background:' + card + ' !important;}' +
    '.btn:not([data-pal]),#pnl button{' +
    'min-height:' + liveDesign.h + 'px !important;' +
    'font-size:' + fs + 'px !important;' +
    'border-radius:' + liveDesign.rad + 'px !important;' +
    'background:' + btn + ' !important;' +
    'color:' + fg + ' !important;border:' + bd + ' !important;}' +
    '#fab{background:' + btn + ' !important;color:' + fg + ' !important;}';
}
function updSlider(k, v) {
  liveDesign[k] = Number(v);
  if (k === 'hue') liveDesign.btnMode = 'col';
  renderLiveSliders();
}
function saveSliderDesign() {
  localStorage.setItem('fa_live_sliders', JSON.stringify(liveDesign));
  alert('✅ Deine Button-Grösse, Form & Farben wurden gespeichert!');
}
const _vhSliders = vHub;
vHub = function() {
  _vhSliders();
  const box = view.querySelector('.box');
  if (!box) return;
  let ui = '<div class="ev" style="margin:8px 0;background:#f8fafc">' +
    '<b>🎛️ Live-Design (Schieberegler)</b>' +
    '<div style="margin:6px 0;font-size:12px">📏 Button-Grösse:' +
    '<input type="range" min="30" max="62" value="' + liveDesign.h + '" oninput="updSlider(\'h\',this.value)" style="width:100%"></div>' +
    '<div style="margin:6px 0;font-size:12px">🔲 Button-Form (Eckig ↔ Rund):' +
    '<input type="range" min="0" max="30" value="' + liveDesign.rad + '" oninput="updSlider(\'rad\',this.value)" style="width:100%"></div>' +
    '<div style="margin:6px 0;font-size:12px">🎨 Button-Farbe (Regenbogen):' +
    '<input type="range" min="0" max="360" value="' + liveDesign.hue + '" oninput="updSlider(\'hue\',this.value)" style="width:100%;accent-color:hsl(' + liveDesign.hue + ',75%,48%)">' +
    '<div style="display:flex;gap:5px;margin-top:4px">' +
    '<button type="button" data-pal="1" onclick="liveDesign.btnMode=\'white\';renderLiveSliders()" style="flex:1;padding:5px;border-radius:6px;border:1px solid #64748b;background:#fff;color:#000">Weiss</button>' +
    '<button type="button" data-pal="1" onclick="liveDesign.btnMode=\'black\';renderLiveSliders()" style="flex:1;padding:5px;border-radius:6px;border:none;background:#0f172a;color:#fff">Schwarz</button></div></div>' +
    '<div style="margin:6px 0;font-size:12px">🖼️ Hintergrund-Helligkeit (Dunkel ↔ Hell):' +
    '<input type="range" min="10" max="100" value="' + liveDesign.bgL + '" oninput="updSlider(\'bgL\',this.value)" style="width:100%"></div>' +
    '<div style="margin:6px 0;font-size:12px">🃏 Karten-Helligkeit (Dunkel ↔ Weiss):' +
    '<input type="range" min="15" max="100" value="' + liveDesign.cardL + '" oninput="updSlider(\'cardL\',this.value)" style="width:100%"></div>' +
    '<button type="button" class="btn" style="width:100%;margin-top:6px;background:#16a34a !important" onclick="saveSliderDesign()">💾 Design speichern</button></div>';
  const h3 = box.querySelector('h3');
  if (h3) h3.insertAdjacentHTML('afterend', ui);
};
renderLiveSliders();
const _origOpenForm = openForm;
openForm = function(kind, id = null, defD = getWeek().todayIdx, defH = 9) {
  _origOpenForm(kind, id, defD, defH);
  const saveBtn = document.querySelector('#boxBody button.btn');
  if (!saveBtn || document.getElementById('recBox')) return;
  const defEnd = new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0];
  const html = '<div id="recBox" class="ev" style="margin:8px 0;background:#f8fafc">' +
    '<b>🔁 Wiederholung & Enddatum:</b><div style="display:flex;gap:6px;margin-top:5px">' +
    '<select id="fRec" style="flex:1;padding:7px;border-radius:8px;border:1px solid #cbd5e1">' +
    '<option value="none">Einmalig</option><option value="daily">Täglich</option>' +
    '<option value="weekly">Wöchentlich</option><option value="biweekly">Alle 2 Wochen</option>' +
    '<option value="monthly">Monatlich</option><option value="yearly">Jährlich</option></select>' +
    '<input type="date" id="fEnd" value="' + defEnd + '" style="flex:1;padding:7px;border-radius:8px;border:1px solid #cbd5e1"></div></div>';
  saveBtn.insertAdjacentHTML('beforebegin', html);
};
function expandSeries(arr, saveFn, isEv) {
  const rec = document.getElementById('fRec') ? fRec.value : 'none';
  const endStr = document.getElementById('fEnd') ? fEnd.value : '';
  if (!rec || rec === 'none' || !endStr || !arr.length) return;
  const base = arr[arr.length - 1];
  const startIso = base.iso || base.date || new Date().toISOString().split('T')[0];
  let cur = new Date(startIso + 'T12:00:00');
  const end = new Date(endStr + 'T23:59:59');
  let count = 0;
  while (count < 120) {
    if (rec === 'daily') cur.setDate(cur.getDate() + 1);
    else if (rec === 'weekly') cur.setDate(cur.getDate() + 7);
    else if (rec === 'biweekly') cur.setDate(cur.getDate() + 14);
    else if (rec === 'monthly') cur.setMonth(cur.getMonth() + 1);
    else if (rec === 'yearly') cur.setFullYear(cur.getFullYear() + 1);
    if (cur > end) break;
    const copy = Object.assign({}, base, {
      id: Date.now() + (++count),
      iso: cur.toISOString().split('T')[0],
      d: (cur.getDay() + 6) % 7
    });
    if (!isEv) copy.date = copy.iso;
    arr.push(copy);
  }
  saveFn();
}
const _origSaveItem = saveItem;
saveItem = function(kind, id) {
  const lenEv = evs.length, lenRem = rems.length;
  _origSaveItem(kind, id);
  if (kind === 'term' && evs.length > lenEv) expandSeries(evs, saveEv, true);
  if (kind === 'rem' && rems.length > lenRem) expandSeries(rems, saveRem, false);
  if (kind === 'term') vCal(); else vRem();
};
const _vhFormBtns = vHub;
vHub = function() {
  _vhFormBtns();
  const rngs = view.querySelectorAll('input[type="range"]');
  if (rngs[1] && rngs[1].parentElement) {
    rngs[1].parentElement.innerHTML =
      '🔲 Button-Form:<div style="display:flex;gap:5px;margin-top:4px">' +
      '<button type="button" class="btn" style="flex:1" onclick="updSlider(\'rad\',3)">Eckig</button>' +
      '<button type="button" class="btn" style="flex:1" onclick="updSlider(\'rad\',10)">Modern</button>' +
      '<button type="button" class="btn" style="flex:1" onclick="updSlider(\'rad\',999)">Rund</button></div>';
  }
};
function parseCopiedToEvent(raw) {
  if (!raw || !raw.trim()) return;
  const txt = raw.trim();
  const dm = txt.match(/(\d{1,2})\.(\d{1,2})\.(\d{2,4})/);
  if (dm && document.getElementById('fIso')) {
    const y = dm[3].length === 2 ? '20' + dm[3] : dm[3];
    const iso = y + '-' + dm[2].padStart(2,'0') + '-' + dm[1].padStart(2,'0');
    fIso.value = iso;
    const dt = new Date(iso + 'T12:00:00');
    if (!isNaN(dt) && document.getElementById('fD')) fD.value = (dt.getDay() + 6) % 7;
  }
  const tm = txt.match(/(\d{1,2})[:.](\d{2})(?:\s*[-–]\s*(\d{1,2})[:.](\d{2}))?/);
  if (tm) {
    const sh = tm[1].padStart(2,'0'), sm = tm[2];
    if (document.getElementById('fS')) fS.value = sh + ':' + sm;
    if (document.getElementById('fE')) {
      fE.value = tm[3] ? tm[3].padStart(2,'0') + ':' + tm[4] :
        String((Number(sh) + 1) % 24).padStart(2,'0') + ':' + sm;
    }
  }
  const cleanTitle = txt.split('\n')[0].slice(0, 48);
  if (document.getElementById('fT') && !fT.value) fT.value = cleanTitle;
  if (document.getElementById('fN')) fN.value = txt;
}
const _ofPaste = openForm;
openForm = function(kind, id = null, defD = getWeek().todayIdx, defH = 9) {
  _ofPaste(kind, id, defD, defH);
  const body = document.getElementById('boxBody');
  if (!body || document.getElementById('pasteBox')) return;
  const pHtml = '<div id="pasteBox" class="ev" style="margin-bottom:8px;background:#eef2ff;border-color:#4f46e5">' +
    '<b>📋 Kopierten Text einfügen (WhatsApp, Mail, Schulinfo):</b>' +
    '<textarea id="pasteIn" rows="2" oninput="parseCopiedToEvent(this.value)" ' +
    'placeholder="Hier Text reinkopieren – Datum, Zeit & Titel werden sofort erkannt..." ' +
    'style="width:100%;padding:6px;margin-top:4px;border-radius:8px;border:1px solid #cbd5e1;font-size:12px"></textarea></div>';
  body.insertAdjacentHTML('afterbegin', pHtml);
};
forceReloadApp = async function() {
  try {
    if ('caches' in window) {
      const ks = await caches.keys();
      await Promise.all(ks.map(k => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
    }
  } catch (e) {}
  location.reload();
};
const _vhColReg = vHub;
vHub = function() {
  _vhColReg();
  const box = view.querySelector('.ev');
  if (!box || document.getElementById('btnHueRng')) return;
  const fBtn = document.getElementById('btnFormCycle');
  if (!fBtn) return;
  const colUi = '<div style="margin:8px 0;font-size:12px">' +
    '🎨 Button-Farbe (Regenbogen-Regler):' +
    '<input id="btnHueRng" type="range" min="0" max="360" ' +
    'value="' + liveDesign.hue + '" ' +
    'oninput="updSlider(\'hue\',this.value)" style="width:100%">' +
    '<div style="display:flex;gap:5px;margin-top:4px">' +
    '<button type="button" data-pal="1" onclick="liveDesign.btnMode=\'white\';renderLiveSliders()" style="flex:1;padding:5px;border-radius:6px;border:1px solid #64748b;background:#fff;color:#000">Weiss</button>' +
    '<button type="button" data-pal="1" onclick="liveDesign.btnMode=\'black\';renderLiveSliders()" style="flex:1;padding:5px;border-radius:6px;border:none;background:#0f172a;color:#fff">Schwarz</button></div></div>';
  fBtn.parentElement.insertAdjacentHTML('afterend', colUi);
};
const _origRenderSliders = renderLiveSliders;
renderLiveSliders = function() {
  _origRenderSliders();
  const st = document.getElementById('sliderCss');
  if (!st) return;
  st.textContent +=
    '#boxBody .btn,#pnl button,.box .btn{' +
    'margin-top:5px !important;margin-bottom:5px !important;}' +
    '#boxBody div[style*="display:flex"],' +
    '#boxBody div[style*="display: flex"]{' +
    'gap:10px !important;margin-top:8px !important;}' +
    '#pnl{display:flex !important;flex-direction:column;' +
    'gap:8px !important;padding:12px !important;}';
};
renderLiveSliders();
