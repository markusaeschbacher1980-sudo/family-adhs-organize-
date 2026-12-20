window.APP_URL = 'https://github.io';
window.APP_VER_NOW = '1.2.8';
window.invMode = 'fam';
function getCleanInv() {
  const desc = '📱 Family ADHS – Die ruhige Alltags-App:\n• Gemeinsamer Kalender & Erinnerungen\n• Notizen, Medis & ADHS-Ratgeber\n\n';
  if (window.invMode === 'fam') {
    const c = window.famCode ? '\n🔑 Familien-Code: ' + window.famCode : '';
    return '👨‍👩‍👧‍👦 Einladung in unseren Familien-Kalender!\n\n' + desc + 'Öffnen: ' + window.APP_URL + c;
  }
  return '🤝 Empfehlung: Die App «Family ADHS»!\n\n' + desc + 'Hier ansehen: ' + window.APP_URL;
}
function doCopyInv() {
  const t = getCleanInv();
  const el = document.getElementById('invBoxTxt');
  if (el) { el.focus(); el.select(); el.setSelectionRange(0, 9999); }
  try { document.execCommand('copy'); } catch (e) {}
  if (navigator.clipboard) navigator.clipboard.writeText(t).catch(() => {});
  alert('✅ Einladungstext wurde kopiert!');
}
function doIosShare() {
  const t = getCleanInv();
  if (navigator.share) navigator.share({ title: 'Family ADHS', text: t }).catch(() => {});
  else doCopyInv();
}
copyInvite = function() {
  const t = getCleanInv();
  let h = '<div style="display:flex;gap:6px;margin-bottom:8px">';
  h += '<button type="button" class="btn" style="flex:1;opacity:' + (window.invMode==='fam'?1:0.55) + '" onclick="window.invMode=\'fam\';copyInvite()">👨‍👩‍👧‍👦 Familie</button>';
  h += '<button type="button" class="btn" style="flex:1;opacity:' + (window.invMode==='frd'?1:0.55) + '" onclick="window.invMode=\'frd\';copyInvite()">🤝 Freunde</button></div>';
  h += '<textarea id="invBoxTxt" readonly rows="6" style="width:100%;padding:8px;border-radius:8px;border:1px solid #cbd5e1;font-size:12px">' + t + '</textarea>';
  h += '<div style="display:flex;gap:6px;margin-top:8px">';
  h += '<button type="button" class="btn" style="flex:1" onclick="doIosShare()">📤 Teilen (WhatsApp)</button>';
  h += '<button type="button" class="btn" style="flex:1" onclick="doCopyInv()">📋 Kopieren</button></div>';
  showBox('📤 Familie & Freunde einladen', h);
};
async function forceReloadApp() {
  if ('caches' in window) {
    const ks = await caches.keys();
    await Promise.all(ks.map(k => caches.delete(k)));
  }
  if ('serviceWorker' in navigator) {
    const regs = await navigator.serviceWorker.getRegistrations();
    await Promise.all(regs.map(r => r.unregister()));
  }
  location.reload();
}
runManualUpdate = async function() {
  let d = { ver: window.APP_VER_NOW, date: '21.12.2026', notes: '• Stabile Seitenleiste & Kalender\n• Familie vs. Freunde Einladung\n• Live-Software-Update-Prüfung' };
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    if (r.ok) d = await r.json();
  } catch (e) {}
  const hasNew = d.ver && d.ver !== window.APP_VER_NOW;
  let h = '<div class="ev" style="background:' + (hasNew ? '#dcfce7' : '#f8fafc') + '">';
  h += '<b>' + (hasNew ? '🆕 Neues Software-Update verfügbar!' : '✅ Deine App ist auf dem neuesten Stand') + '</b><br>';
  h += '<small>Installiert: <b>v' + window.APP_VER_NOW + '</b> • Server: <b>v' + d.ver + '</b></small></div>';
  h += '<div class="ev" style="white-space:pre-line;font-size:12px"><b>Info zu v' + d.ver + ':</b><br>' + (d.notes || '') + '</div>';
  h += '<div style="display:flex;gap:6px;margin-top:8px">';
  h += '<button type="button" class="btn" style="flex:1;background:#16a34a !important" onclick="forceReloadApp()">✅ Update laden</button>';
  h += '<button type="button" class="btn" style="flex:1;background:#64748b !important" onclick="closeBox()">⏳ Schliessen</button></div>';
  showBox('🔄 Software-Update (v' + d.ver + ')', h);
};
vHub = function() {
  let h = '<div class="box"><h3>⚙️ Einstellungen & Updates</h3>';
  h += '<div class="ev"><b>ℹ️ App-Version:</b> v' + window.APP_VER_NOW + '</div>';
  h += '<button type="button" class="btn" style="width:100%;margin:6px 0" onclick="runManualUpdate()">🔄 Nach Software-Update suchen</button>';
  h += '<button type="button" class="btn" style="width:100%;margin:6px 0" onclick="copyInvite()">📤 Familie & Freunde einladen</button>';
  if (typeof exportBak === 'function') h += '<button type="button" class="btn" style="width:100%;margin:6px 0" onclick="exportBak()">💾 Backup erstellen</button>';
  if (typeof checkPin === 'function') h += '<button type="button" class="btn" style="width:100%;margin:6px 0" onclick="checkPin()">🔒 Urheber-Cockpit</button>';
  h += '</div>';
  view.innerHTML = h;
};
document.addEventListener('click', function(e) {
  const b = e.target && e.target.closest('button');
  if (b && (b.textContent.includes('Einstellungen') || b.textContent.includes('Info, Handbuch'))) {
    e.preventDefault(); e.stopPropagation(); closeDrw(); vHub();
  }
}, true);
window.myTheme = JSON.parse(
  localStorage.getItem('fa_theme_clean') || 'null'
) || { bg: '#f1f5f9', card: '#ffffff', btn: '#4f46e5' };
function applyCleanTheme() {
  let st = document.getElementById('cleanThemeCss');
  if (!st) {
    st = document.createElement('style');
    st.id = 'cleanThemeCss';
    document.head.appendChild(st);
  }
  const fg = myTheme.btn === '#ffffff' ? '#0f172a' : '#ffffff';
  const bd = myTheme.btn === '#ffffff' ? '1.5px solid #334155' : 'none';
  st.textContent =
    'html,body,#view,.main{background:' + myTheme.bg + ' !important;}' +
    '.box,#top,#dock{background:' + myTheme.card + ' !important;}' +
    '.btn:not([data-pal]),#fab{background:' + myTheme.btn + ' !important;' +
    'color:' + fg + ' !important;border:' + bd + ' !important;}';
}
function setCleanCol(k, c) {
  myTheme[k] = c;
  localStorage.setItem('fa_theme_clean', JSON.stringify(myTheme));
  applyCleanTheme();
}
function palLine(lbl, k, cols) {
  return '<div style="margin:6px 0"><b style="font-size:12px">' + lbl +
    ':</b><div style="display:flex;gap:5px;margin-top:4px">' +
    cols.map(c => '<button type="button" data-pal="1" onclick="setCleanCol(\'' +
      k + '\',\'' + c + '\')" style="flex:1;height:28px;border-radius:8px;' +
      'border:1.5px solid #64748b;background:' + c + '"></button>').join('') +
    '</div></div>';
}
const _vhOnlyColors = vHub;
vHub = function() {
  _vhOnlyColors();
  const box = view.querySelector('.box');
  if (!box) return;
  const c1 = ['#ffffff','#f1f5f9','#e0f2fe','#dcfce7','#fef9c3','#fae8ff','#0f172a'];
  const c2 = ['#ffffff','#f8fafc','#fffbeb','#f0fdf4','#eff6ff','#1e293b'];
  const c3 = ['#ffffff','#4f46e5','#0284c7','#16a34a','#d97706','#e11d48','#0f172a'];
  const h3 = box.querySelector('h3');
  if (h3) h3.insertAdjacentHTML('afterend',
    palLine('Hintergrund','bg',c1) +
    palLine('Karten','card',c2) +
    palLine('Buttons','btn',c3)
  );
};
applyCleanTheme();
