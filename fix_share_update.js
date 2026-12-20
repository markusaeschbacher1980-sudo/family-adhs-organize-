window.APP_URL = 'https://github.io';
function getCleanInv() {
  const c = window.famCode ?
    '\n🔑 Familien-Code: ' + window.famCode : '';
  return '👋 Einladung zu «Family ADHS»!\n' +
    'Gemeinsamer Kalender, Erinnerungen, Medis & Notizen:\n' +
    window.APP_URL + c;
}
function doCopyInv() {
  const t = getCleanInv();
  const el = document.getElementById('invBoxTxt');
  if (el) { el.focus(); el.select(); el.setSelectionRange(0, 9999); }
  try { document.execCommand('copy'); } catch (e) {}
  if (navigator.clipboard) navigator.clipboard.writeText(t).catch(() => {});
  alert('✅ Einladung & Link wurden kopiert!');
}
function doIosShare() {
  const t = getCleanInv();
  if (navigator.share) {
    navigator.share({ title: 'Family ADHS', text: t }).catch(() => {});
  } else {
    doCopyInv();
  }
}
copyInvite = function() {
  const t = getCleanInv();
  let h = '<textarea id="invBoxTxt" readonly rows="4" ' +
    'style="width:100%;padding:8px;border-radius:8px;' +
    'border:1px solid #cbd5e1;font-size:12px">' + t +
    '</textarea><div style="display:flex;gap:6px;margin-top:8px">';
  h += '<button type="button" class="btn" style="flex:1" ' +
    'onclick="doIosShare()">📤 Teilen (WhatsApp / SMS)</button>';
  h += '<button type="button" class="btn" style="flex:1" ' +
    'onclick="doCopyInv()">📋 Kopieren</button></div>';
  showBox('📤 Familie & Freunde einladen', h);
};
window.APP_URL = 'https://github.io';
const APP_VER_NOW = '1.2.7';
async function forceReloadApp() {
  if ('caches' in window) {
    const ks = await caches.keys();
    await Promise.all(ks.map(k => caches.delete(k)));
  }
  if ('serviceWorker' in navigator) {
    const regs = await navigator.serviceWorker.getRegistrations();
    await Promise.all(regs.map(r => r.unregister()));
  }
  location.href = location.pathname + '?v=' + Date.now();
}
runManualUpdate = async function() {
  let ver = APP_VER_NOW;
  let notes = '• Familien-Cloud Live-Sync\n• 7-Tage-Wochenkalender & QR-Scan\n• Apple-Ratgeber & Küchen-Finder\n• Videorundgang & Bedienerhandbuch';
  let status = 'Du nutzt aktuell <b>v' + APP_VER_NOW + '</b>.';
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    if (r.ok) {
      const d = await r.json();
      if (d.ver) ver = d.ver;
      if (d.notes) notes = d.notes;
      status = d.ver !== APP_VER_NOW ?
        '🆕 Neue Version <b>v' + d.ver + '</b> ist bereit!' :
        '✅ Version <b>v' + ver + '</b> ist verfügbar.';
    }
  } catch (e) {}
  let h = '<div class="ev">' + status + '</div>';
  h += '<div class="ev" style="white-space:pre-line;font-size:12px;background:#f8fafc"><b>Was ist neu in v' + ver + ':</b><br>' + notes + '<br><br><small>🔒 Deine Termine, Medis, Notizen & Einstellungen bleiben zu 100 % erhalten.</small></div>';
  h += '<div style="display:flex;gap:6px;margin-top:8px">';
  h += '<button type="button" class="btn" style="flex:1;background:#16a34a !important" onclick="forceReloadApp()">✅ Ja, Update laden</button>';
  h += '<button type="button" class="btn" style="flex:1;background:#64748b !important" onclick="closeBox()">⏳ Nein, behalten</button></div>';
  showBox('🔄 App-Update (v' + ver + ')', h);
};
