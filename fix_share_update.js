function getCleanInv() {
  const u = 'https://github.io';
  const c = window.famCode ?
    '\n🔑 Familien-Code: ' + window.famCode : '';
  return '👋 Schau dir unsere App «Family ADHS» an!\n' +
    'Gemeinsamer Kalender, Erinnerungen, Medis & Notizen:\n' + u + c;
}
function doIosShare() {
  const t = getCleanInv();
  if (navigator.share) {
    navigator.share({ title: 'Family ADHS', text: t }).catch(() => {});
  } else {
    doCopyInv();
  }
}
function doCopyInv() {
  const el = document.getElementById('invBoxTxt');
  if (el) { el.select(); el.setSelectionRange(0, 9999); }
  if (navigator.clipboard) navigator.clipboard.writeText(getCleanInv());
  else document.execCommand('copy');
  alert('✅ Einladung & Familien-Code kopiert!');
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
openInviteBox = copyInvite;
const sTop = document.getElementById('topShareBtn');
if (sTop) {
  const clone = sTop.cloneNode(true);
  sTop.parentNode.replaceChild(clone, sTop);
  clone.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation(); copyInvite();
  });
}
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
  let msg = 'Aktuelle Version: <b>v' + APP_VER_NOW + '</b>';
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    if (r.ok) {
      const d = await r.json();
      if (d.ver && d.ver !== APP_VER_NOW) {
        msg = '🆕 Neue Version <b>v' + d.ver + '</b> verfügbar!<br><small>' + (d.notes || '') + '</small>';
      } else {
        msg = '✅ Du hast bereits die neueste Version (<b>v' + APP_VER_NOW + '</b>).';
      }
    }
  } catch (e) {}
  showBox('🔄 App-Update', '<div class="ev">' + msg + '</div>' +
    '<button type="button" class="btn" style="width:100%;margin-top:8px" ' +
    'onclick="forceReloadApp()">⚡ Jetzt neu laden & Cache leeren</button>');
};
