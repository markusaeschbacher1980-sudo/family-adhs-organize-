const SB_URL = 'https://supabase.co';
const SB_KEY = 'sb_publishable_lxsTY7U3SBM8XT3ezssHnQ_gMgCcse9';
window.famCode = localStorage.getItem('fa_famcode') || '';
window.lastSyncHash = '';
function getPackData() {
  return {
    evs: window.evs || [],
    rems: window.rems || [],
    notes: window.nList || [],
    meds: window.meds || [],
    ferien: window.ferienList || [],
    putz: window.putzList || [],
    wiw: window.wiw || []
  };
}
function applyPackData(d) {
  if (!d) return;
  if (d.evs) { evs = d.evs; saveEv(); }
  if (d.rems) { rems = d.rems; saveRem(); }
  if (d.notes) { nList = d.notes; saveN(); }
  if (d.meds) { meds = d.meds; saveMeds(); }
  if (d.ferien) { ferienList = d.ferien; saveFerien(); }
  if (d.putz) { putzList = d.putz; savePutz(); }
  if (d.wiw) { wiw = d.wiw; saveWiw(); }
}
async function pushFamilyCloud() {
  if (!famCode) return;
  const payload = getPackData();
  const h = JSON.stringify(payload);
  if (h === lastSyncHash) return;
  lastSyncHash = h;
  await fetch(SB_URL + '/rest/v1/family_sync', {
    method: 'POST',
    headers: {
      'apikey': SB_KEY,
      'Authorization': 'Bearer ' + SB_KEY,
      'Content-Type': 'application/json',
      'Prefer': 'resolution=merge-duplicates'
    },
    body: JSON.stringify({
      family_code: famCode,
      data: payload,
      updated_at: new Date().toISOString()
    })
  });
}
async function pullFamilyCloud() {
  if (!famCode) return;
  try {
    const r = await fetch(SB_URL + '/rest/v1/family_sync?family_code=eq.' + encodeURIComponent(famCode), {
      headers: { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY }
    });
    const rows = await r.json();
    if (rows && rows[0] && rows[0].data) {
      const h = JSON.stringify(rows[0].data);
      if (h !== lastSyncHash) {
        lastSyncHash = h;
        applyPackData(rows[0].data);
        if (document.querySelector('#view h3')?.textContent.includes('Kalender')) vCal();
      }
    }
  } catch (e) {}
}
function setFamilyCode() {
  const c = prompt('☁️ Familien-Code eingeben oder neu festlegen (z.B. Aeschbacher-5041):', famCode);
  if (c === null) return;
  famCode = c.trim();
  localStorage.setItem('fa_famcode', famCode);
  lastSyncHash = '';
  if (famCode) { pullFamilyCloud().then(() => pushFamilyCloud()); alert('✅ Verbunden mit Familie: ' + famCode); }
  vHub();
}
setInterval(() => {
  if (famCode && !document.hidden) {
    pushFamilyCloud().then(() => pullFamilyCloud());
  }
}, 6000);
const _vhCloud = vHub;
vHub = function() {
  _vhCloud();
  const box = view.querySelector('.box');
  if (!box) return;
  const card = '<div class="ev" style="background:#eef2ff;border-color:#4f46e5;margin:8px 0">' +
    '<b>☁️ Familien-Cloud & Live-Sync</b><br><small>' +
    (famCode ? '🟢 Aktiv für Code: <b>' + famCode + '</b>' : '⚪ Noch kein Familien-Code gesetzt') +
    '</small><button class="btn" style="width:100%;margin-top:6px" onclick="setFamilyCode()">🔑 Familien-Code festlegen / teilen</button></div>';
  box.querySelector('h3').insertAdjacentHTML('afterend', card);
};
if (famCode) pullFamilyCloud();
getGuideSteps = function() {
  return [
    { ico: '📅', t: '1. 24H- & Monatskalender',
      d: '7-Tage-Woche (Mo–So), 1-Tag-Ansicht, Wochenwechsel und Monatskalender.' },
    { ico: '🔐', t: '2. Sicherer Login & Dauer-Anmeldung',
      d: 'Einmal anmelden, dauerhaft offen bleiben – gezielt abmelden in Einstellungen.' },
    { ico: '☁️', t: '3. Familien-Cloud & Live-Sync',
      d: 'Eigenen Familien-Code festlegen und Termine, Notizen & Medis live teilen.' },
    { ico: '🧠', t: '4. ADHS-Coach & Start-Fokus',
      d: '5- oder 15-Minuten-Timer gegen Start-Blockaden plus schnelle Akut-Hilfe.' },
    { ico: '⏰', t: '5. Erinnerungen, Notizen & Audio',
      d: 'Alles in einem Bereich mit Text-Diktat, Sprachaufnahme & Teilen-Button.' },
    { ico: '💊', t: '6. Medis-Scanner & Vorrat',
      d: 'Packung fotografieren, Einnahmezeit & Vorrat direkt im Kalender sehen.' },
    { ico: '🏫', t: '7. Schule, Medien & Ferien',
      d: 'Automatische Ferien-Prüfung, Foto/PDF-Scan und eigene Schul-Links.' },
    { ico: '📚', t: '8. Apple-Ratgeber & Küchen-Finder',
      d: 'ADHS Kind/Erwachsene, Jesper Juul, Zutaten-Suche mit X-Wegklicken & Teilen.' },
    { ico: '🎨', t: '9. Farben, Layout & Putzplan-Scan',
      d: 'Eigene Farbpalette, Menü Links/Rechts, Buttons sortieren & Putzplan scannen.' }
  ];
};
const _vhManual = vHub;
vHub = function() {
  _vhManual();
  const box = view.querySelector('.box');
  if (!box) return;
  const l = getGuideSteps(), c = l[gIdx % l.length];
  let m = '<div class="ev" style="background:#0f172a;color:#fff;margin:8px 0">';
  m += '<div style="display:flex;justify-content:space-between;font-size:11px;color:#94a3b8">';
  m += '<span>🎬 RUNDGANG (' + ((gIdx % l.length) + 1) + '/9)</span><span>Interaktiv</span></div>';
  m += '<div style="text-align:center;margin:6px 0"><div style="font-size:26px">' + c.ico + '</div>';
  m += '<b>' + c.t + '</b><p style="font-size:12px;margin:4px 0">' + c.d + '</p></div>';
  m += '<div style="display:flex;gap:6px;justify-content:center">';
  m += '<button class="btn" onclick="gIdx=(gIdx+8)%9;vHub()">⏮</button>';
  m += '<button class="btn" onclick="gIdx=(gIdx+1)%9;vHub()">⏭ Nächster Schritt</button></div></div>';
  m += '<details class="ev" style="margin:8px 0" open><summary style="font-weight:800;cursor:pointer">📖 Komplettes Handbuch (Schritt für Schritt)</summary>';
  m += '<div style="font-size:12px;line-height:1.45;margin-top:6px">';
  m += '<b>1. App auf dem iPhone installieren:</b><br>Link in Safari öffnen → <b>Teilen (⬆️) → Zum Home-Bildschirm</b>.<br><br>';
  m += '<b>2. Einmalig anmelden:</b><br>Eigenes Passwort/PIN vergeben. Dein Gerät bleibt angemeldet, bis du in den Einstellungen auf <b>«🚪 Ausloggen»</b> tippst.<br><br>';
  m += '<b>3. Familie live verbinden (Cloud-Sync):</b><br>Oben auf <b>«🔑 Familien-Code festlegen / teilen»</b> tippen und einen gemeinsamen Code wählen (z. B. <i>Aeschbacher-5041</i>). Alle Handys mit demselben Code teilen Kalender, Notizen, Medis & Putzplan automatisch in Echtzeit.<br><br>';
  m += '<b>4. Termine, QR-Codes & Sprache:</b><br>Über <b>«+»</b> Termine eintragen, per <b>📷 QR-Code scannen</b>, per <b>🎤</b> diktieren oder als <b>🎙️ Sprachnotiz</b> speichern.<br><br>';
  m += '<b>5. Ratgeber, Küche & Putzplan:</b><br>Im Ratgeber Zutaten eingeben, gelesene Tipps/Rezepte mit <b>✕</b> wegklicken (nächster Vorschlag rückt nach) und mit <b>📤</b> teilen. Im Putzplan mit <b>📷 Plan einscannen</b> Vorlagen abfotografieren.<br><br>';
  m += '<b>6. Farben & Menü anpassen:</b><br>In den Einstellungen Hintergrund, Karten & Buttons einfärben, Seitenmenü auf <b>Links oder Rechts</b> stellen und Buttons sortieren oder ausblenden.';
  m += '</div></details>';
  box.querySelector('h3').insertAdjacentHTML('afterend', m);
};
