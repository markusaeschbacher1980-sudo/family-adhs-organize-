window.APP_URL = 'https://github.io';
window.invMode = 'fam';
function getCleanInv() {
  const desc = '📱 Family ADHS – Die ruhige Alltags-App für Familien & ADHS:\n' +
    '• Gemeinsamer 24H- & Wochenkalender (Live-Sync)\n' +
    '• Erinnerungen, Notizen & Sprachaufnahmen\n' +
    '• Medis-Scanner, Putzplan & Apple-Ratgeber\n\n';
  if (invMode === 'fam') {
    const c = window.famCode ? '\n🔑 Unser Familien-Code: ' + window.famCode : '';
    return '👨‍👩‍👧‍👦 Einladung in unseren Familien-Kalender!\n\n' + desc +
      'Hier öffnen: ' + window.APP_URL + c;
  }
  return '🤝 Empfehlung für euch: Die App «Family ADHS»!\n\n' + desc +
    'Kostenlos ausprobieren & eigenen Familien-Code anlegen:\n' + window.APP_URL;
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
  h += '<button type="button" class="btn" style="flex:1;opacity:' + (invMode==='fam'?1:0.55) +
    '" onclick="invMode=\'fam\';copyInvite()">👨‍👩‍👧‍👦 Familie</button>';
  h += '<button type="button" class="btn" style="flex:1;opacity:' + (invMode==='frd'?1:0.55) +
    '" onclick="invMode=\'frd\';copyInvite()">🤝 Freunde</button></div>';
  h += '<textarea id="invBoxTxt" readonly rows="6" style="width:100%;padding:8px;' +
    'border-radius:8px;border:1px solid #cbd5e1;font-size:12px">' + t + '</textarea>';
  h += '<div style="display:flex;gap:6px;margin-top:8px">';
  h += '<button type="button" class="btn" style="flex:1" onclick="doIosShare()">📤 Teilen (WhatsApp)</button>';
  h += '<button type="button" class="btn" style="flex:1" onclick="doCopyInv()">📋 Kopieren</button></div>';
  showBox('📤 Familie & Freunde einladen', h);
};
window.APP_URL = 'https://github.io';
const APP_VER_NOW = '1.2.8';
window.latestVerInfo = null;
async function checkVersionLive() {
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    if (r.ok) {
      window.latestVerInfo = await r.json();
      if (latestVerInfo.ver && latestVerInfo.ver !== APP_VER_NOW && !document.getElementById('updBanner')) {
        const b = document.createElement('div');
        b.id = 'updBanner';
        b.style.cssText = 'background:#16a34a;color:#fff;padding:8px 12px;font-size:12px;display:flex;justify-content:space-between;align-items:center';
        b.innerHTML = '<span>🆕 Update <b>v' + latestVerInfo.ver + '</b> verfügbar!</span>' +
          '<button class="btn" style="padding:3px 8px;font-size:11px;background:#0f172a !important" onclick="runManualUpdate()">Ansehen</button>';
        document.body.insertBefore(b, document.body.firstChild);
      }
    }
  } catch (e) {}
}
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
  await checkVersionLive();
  const d = window.latestVerInfo || { ver: APP_VER_NOW, date: '21.12.2026',
    notes: '• Familie vs. Freunde Einladung mit App-Beschreibung\n• Automatische Software-Update-Erkennung' };
  const hasNew = d.ver && d.ver !== APP_VER_NOW;
  let h = '<div class="ev" style="background:' + (hasNew ? '#dcfce7' : '#f8fafc') + '">';
  h += '<b>' + (hasNew ? '🆕 Neues Software-Update verfügbar!' : '✅ Deine App ist auf dem neuesten Stand') + '</b><br>';
  h += '<small>Installierte Version: <b>v' + APP_VER_NOW + '</b> • Server-Version: <b>v' + d.ver + '</b> (' + (d.date || '') + ')</small></div>';
  h += '<div class="ev" style="white-space:pre-line;font-size:12px"><b>Inhalt von v' + d.ver + ':</b><br>' + (d.notes || '') +
    '<br><br><small>🔒 Deine gespeicherten Daten bleiben zu 100 % erhalten.</small></div>';
  h += '<div style="display:flex;gap:6px;margin-top:8px">';
  h += '<button type="button" class="btn" style="flex:1;background:#16a34a !important" onclick="forceReloadApp()">✅ Update jetzt laden</button>';
  h += '<button type="button" class="btn" style="flex:1;background:#64748b !important" onclick="closeBox()">⏳ Schliessen</button></div>';
  showBox('🔄 Software-Update (v' + d.ver + ')', h);
};
const _vhVer = vHub;
vHub = function() {
  _vhVer();
  Array.from(view.querySelectorAll('button')).forEach(b => {
    if (b.textContent.includes('App-Update')) {
      const nv = window.latestVerInfo && window.latestVerInfo.ver !== APP_VER_NOW ?
        '🆕 Update v' + window.latestVerInfo.ver + ' verfügbar!' :
        '🔄 Software-Update prüfen (Installiert: v' + APP_VER_NOW + ')';
      b.textContent = nv;
    }
  });
};
checkVersionLive();
async function checkVersionLive() {
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    if (r.ok) {
      window.latestVerInfo = await r.json();
      if (latestVerInfo.ver && latestVerInfo.ver !== window.APP_VER_NOW && !document.getElementById('updBanner')) {
        const b = document.createElement('div');
        b.id = 'updBanner';
        b.style.cssText = 'background:#16a34a;color:#fff;padding:8px 12px;font-size:12px;display:flex;justify-content:space-between;align-items:center';
        b.innerHTML = '<span>🆕 Update <b>v' + latestVerInfo.ver + '</b> verfügbar!</span>' +
          '<button class="btn" style="padding:3px 8px;font-size:11px;background:#0f172a !important" onclick="runManualUpdate()">Ansehen</button>';
        document.body.insertBefore(b, document.body.firstChild);
      }
    }
  } catch (e) {}
}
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
  await checkVersionLive();
  const d = window.latestVerInfo || { ver: window.APP_VER_NOW, date: '21.12.2026',
    notes: '• Familie vs. Freunde Einladung inkl. App-Beschreibung\n• Live-Software-Update-Anzeige' };
  const hasNew = d.ver && d.ver !== window.APP_VER_NOW;
  let h = '<div class="ev" style="background:' + (hasNew ? '#dcfce7' : '#f8fafc') + '">';
  h += '<b>' + (hasNew ? '🆕 Neues Software-Update verfügbar!' : '✅ Deine App ist auf dem neuesten Stand') + '</b><br>';
  h += '<small>Installiert: <b>v' + window.APP_VER_NOW + '</b> • Verfügbar: <b>v' + d.ver + '</b></small></div>';
  h += '<div class="ev" style="white-space:pre-line;font-size:12px"><b>Inhalt von v' + d.ver + ':</b><br>' + (d.notes || '') + '</div>';
  h += '<div style="display:flex;gap:6px;margin-top:8px">';
  h += '<button type="button" class="btn" style="flex:1;background:#16a34a !important" onclick="forceReloadApp()">✅ Update laden</button>';
  h += '<button type="button" class="btn" style="flex:1;background:#64748b !important" onclick="closeBox()">⏳ Schliessen</button></div>';
  showBox('🔄 Software-Update (v' + d.ver + ')', h);
};
const _vhVer = vHub;
vHub = function() {
  _vhVer();
  Array.from(view.querySelectorAll('button')).forEach(b => {
    if (b.textContent.includes('App-Update')) {
      b.textContent = (window.latestVerInfo && window.latestVerInfo.ver !== window.APP_VER_NOW) ?
        '🆕 Update v' + window.latestVerInfo.ver + ' verfügbar!' :
        '🔄 Software-Update prüfen (Installiert: v' + window.APP_VER_NOW + ')';
    }
  });
};
checkVersionLive();
