window.APP_URL = 'https://github.io';
window.APP_VER_NOW = '1.3.0';
window.invMode = 'fam';
window.liveDesign = JSON.parse(localStorage.getItem('fa_live_sliders') || 'null') ||
  { h: 42, rad: 12, hue: 245, btnMode: 'col', bgL: 96, cardL: 100 };

function renderLiveSliders() {
  let st = document.getElementById('sliderCss');
  if (!st) { st = document.createElement('style'); st.id = 'sliderCss'; document.head.appendChild(st); }
  const bg = 'hsl(' + liveDesign.hue + ',25%,' + liveDesign.bgL + '%)';
  const card = 'hsl(' + liveDesign.hue + ',20%,' + liveDesign.cardL + '%)';
  const btn = liveDesign.btnMode === 'white' ? '#ffffff' : liveDesign.btnMode === 'black' ? '#0f172a' : 'hsl(' + liveDesign.hue + ',75%,48%)';
  const fg = liveDesign.btnMode === 'white' ? '#0f172a' : '#ffffff';
  const fs = Math.round(liveDesign.h * 0.34);
  st.textContent =
    'html,body,#view,.main{background:' + bg + ' !important;}' +
    '.box,#top,#dock{background:' + card + ' !important;}' +
    '.btn:not([data-pal]),#pnl button{min-height:' + liveDesign.h + 'px !important;font-size:' + fs + 'px !important;border-radius:' + liveDesign.rad + 'px !important;background:' + btn + ' !important;color:' + fg + ' !important;margin:5px 0 !important;}' +
    'div[style*="display:flex"],div[style*="display: flex"]{gap:10px !important;}' +
    '#fab{background:' + btn + ' !important;color:' + fg + ' !important;}';
}
function updSlider(k, v) {
  liveDesign[k] = Number(v);
  if (k === 'hue') liveDesign.btnMode = 'col';
  renderLiveSliders();
}
function cycleBtnForm() {
  const next = liveDesign.rad <= 4 ? 12 : liveDesign.rad <= 20 ? 999 : 3;
  updSlider('rad', next);
  vHub();
}
function saveSliderDesign() {
  localStorage.setItem('fa_live_sliders', JSON.stringify(liveDesign));
  alert('✅ Design dauerhaft gespeichert!');
}
renderLiveSliders();
function getCleanInv() {
  const desc = '📱 Family ADHS – Die ruhige Alltags-App:\n• Gemeinsamer Kalender & Erinnerungen\n• Notizen, Medis & ADHS-Ratgeber\n\n';
  if (window.invMode === 'fam') {
    const c = window.famCode ? '\n🔑 Familien-Code: ' + window.famCode : '';
    return '👨‍👩‍👧‍👦 Einladung in unseren Familien-Kalender!\n\n' + desc + 'Öffnen: ' + window.APP_URL + c;
  }
  return '🤝 Empfehlung: Die App «Family ADHS»!\n\n' + desc + 'Hier ansehen: ' + window.APP_URL;
}
function doIosShare() {
  const t = getCleanInv();
  if (navigator.share) navigator.share({ title: 'Family ADHS', text: t }).catch(() => {});
  else { navigator.clipboard?.writeText(t); alert('✅ Einladung kopiert!'); }
}
copyInvite = function() {
  const t = getCleanInv();
  let h = '<div style="display:flex;gap:8px;margin-bottom:8px">' +
    '<button type="button" class="btn" style="flex:1;opacity:' + (window.invMode==='fam'?1:0.55) + '" onclick="window.invMode=\'fam\';copyInvite()">👨‍👩‍👧‍👦 Familie</button>' +
    '<button type="button" class="btn" style="flex:1;opacity:' + (window.invMode==='frd'?1:0.55) + '" onclick="window.invMode=\'frd\';copyInvite()">🤝 Freunde</button></div>' +
    '<textarea id="invBoxTxt" readonly rows="5" style="width:100%;padding:8px;border-radius:8px;border:1px solid #cbd5e1;font-size:12px">' + t + '</textarea>' +
    '<button type="button" class="btn" style="width:100%;margin-top:8px" onclick="doIosShare()">📤 Teilen (WhatsApp / SMS)</button>';
  showBox('📤 Familie & Freunde einladen', h);
};
vHub = function() {
  const r = liveDesign.rad;
  const lbl = r <= 4 ? 'Eckig' : r <= 20 ? 'Modern' : 'Rund';
  let h = '<div class="box"><h3>⚙️ Einstellungen & Updates</h3>' +
    '<div class="ev" style="background:#f8fafc"><b>🎛️ Live-Design (Schieberegler)</b>' +
    '<div style="margin:6px 0;font-size:12px">📏 Button-Grösse:<input type="range" min="30" max="62" value="' + liveDesign.h + '" oninput="updSlider(\'h\',this.value)" style="width:100%"></div>' +
    '<button type="button" class="btn" style="width:100%" onclick="cycleBtnForm()">🔲 Button-Form: ' + lbl + ' (wechseln)</button>' +
    '<div style="margin:6px 0;font-size:12px">🎨 Button-Farbe:<input type="range" min="0" max="360" value="' + liveDesign.hue + '" oninput="updSlider(\'hue\',this.value)" style="width:100%"></div>' +
    '<div style="margin:6px 0;font-size:12px">🖼️ Hintergrund:<input type="range" min="10" max="100" value="' + liveDesign.bgL + '" oninput="updSlider(\'bgL\',this.value)" style="width:100%"></div>' +
    '<div style="margin:6px 0;font-size:12px">🃏 Karten:<input type="range" min="15" max="100" value="' + liveDesign.cardL + '" oninput="updSlider(\'cardL\',this.value)" style="width:100%"></div>' +
    '<button type="button" class="btn" style="width:100%;background:#16a34a !important" onclick="saveSliderDesign()">💾 Design speichern</button></div>' +
    '<button type="button" class="btn" style="width:100%" onclick="copyInvite()">📤 Familie & Freunde einladen</button>' +
    '<button type="button" class="btn" style="width:100%" onclick="location.reload()">🔄 Software aktualisieren (v' + window.APP_VER_NOW + ')</button></div>';
  view.innerHTML = h;
};
