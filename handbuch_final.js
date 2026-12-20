window.hbSteps = [
  ['🍫','Willkommen bei Family ADHS',
   'Hier hat alles seinen ruhigen Platz, damit euer Kopf frei bleibt.'],
  ['📅','1. 24H- & Monatskalender',
   'Die ganze Woche (Mo–So) und Monatskalender auf einen Blick.'],
  ['☁️','2. Familien-Cloud Live-Sync',
   'Ein Familien-Code verbindet eure Handys in Echtzeit.'],
  ['🧠','3. ADHS-Coach & Start-Fokus',
   '5- oder 15-Minuten-Timer gegen Start-Blockaden.'],
  ['⏰','4. Erinnerungen & Notizen',
   'Kurz sprechen, als Audio speichern oder mit der Familie teilen.'],
  ['💊','5. Medis-Scanner & Vorrat',
   'Packung fotografieren und Einnahmezeit im Kalender sehen.'],
  ['🏫','6. Schule, Medien & Ferien',
   'Schulinfos scannen, Ferientage prüfen & eigene Links.'],
  ['📚','7. Apple-Ratgeber & Küche',
   'Zutaten eingeben, Tipps mit X weiterklicken & teilen.'],
  ['🎨','8. Eure eigenen Farben & Layout',
   'Farben, Seitenfenster Links/Rechts & Buttons anpassen.']
];
window.hbIdx = 0; window.hbPlay = false;
window.hbTmr = null;
function hbStop() {
  hbPlay = false;
  if (hbTmr) clearInterval(hbTmr);
  hbTmr = null;
  if ('speechSynthesis' in window)
    window.speechSynthesis.cancel();
}
function hbToggle() {
  if (hbPlay) { hbStop(); vHub(); return; }
  hbPlay = true;
  const run = () => {
    const s = hbSteps[hbIdx % 9];
    if (typeof speakWarm === 'function')
      speakWarm(s[1] + '. ' + s[2]);
    vHub();
  };
  run();
  hbTmr = setInterval(() => {
    hbIdx = (hbIdx + 1) % 9; run();
  }, 7500);
}
window.hbChapters = [
  ['1. 📲 Installation & Dauer-Login',
   'In Safari → Teilen (⬆️) → Zum Home-Bildschirm. Einmal anmelden, bleibt offen (Ausloggen unten).'],
  ['2. ☁️ Familien-Cloud & Einladung',
   'Familien-Code festlegen (z.B. Aeschbacher-5041) & über 📤 oben rechts per WhatsApp/Mail teilen.'],
  ['3. 📅 24H- & Monatskalender',
   '7-Tage-Woche (Mo–So) oder 1-Tag-Ansicht, Wochenwechsel ◀/▶ und Monatskalender mit Ferien.'],
  ['4. ➕ Termine, QR-Scan & Sprache',
   'Über + oder freie Stunde eintragen, 📷 QR-Code scannen, per 🎤 diktieren oder 🎙️ aufnehmen.'],
  ['5. 🧠 ADHS-Coach & Start-Fokus',
   '5- oder 15-Minuten-Timer gegen Aufschieben plus schnelle Schritte bei Reizüberflutung.'],
  ['6. ⏰ Erinnerungen & 📝 Notizen',
   'Unten im Dock & Menü vereint – mit Diktat, Sprachaufnahme, Bearbeiten (✎) & Löschen (🗑️).'],
  ['7. 💊 Medis-Scanner & Vorrat',
   'Packung fotografieren, Zeit & Vorrat wählen – Einnahmen erscheinen direkt im Kalender.'],
  ['8. 🧭 Wo ist was?',
   'Schlüssel, Ausweise oder Sportzeug mit Ort, Foto & Spracheingabe speichern.'],
  ['9. 🏫 Schule, Medien & Ferien',
   'Automatische Ferien-Prüfung, Foto/PDF-Scan von Schulinfos und eigene Links.'],
  ['10. 📚 Apple-Ratgeber & Küche',
   'ADHS Kind/Erwachsene, Jesper Juul, Zutaten-Suche, Rezepte mit ✕ weiterklicken & 📤 teilen.'],
  ['11. ✨ Putzplan-Scan & 🎨 Design',
   'Putzplan per 📷 einscannen, Serien-Mails, Events, Wetter & Farben/Seitenmenü anpassen.']
];
const _vhEnd = vHub;
vHub = function() {
  _vhEnd();
  const box = view.querySelector('.box');
  if (!box) return;
  const s = hbSteps[hbIdx % 9];
  const ch = hbChapters.map(x =>
    '<div class="ev" style="margin:5px 0">' +
    '<b>' + x[0] + '</b><br><small>' +
    x[1] + '</small></div>'
  ).join('');
  let m = '<div class="ev" style="background:' +
    '#0f172a;color:#fff;margin:8px 0">' +
    '<div style="font-size:11px;color:#94a3b8">' +
    '🎬 VIDEORUNDGANG (' + ((hbIdx%9)+1) + '/9)' +
    '</div><div style="text-align:center;' +
    'margin:8px 0"><div style="font-size:28px">' +
    s[0] + '</div><b>' + s[1] + '</b><p style="' +
    'font-size:12px;margin:4px 0;color:#e2e8f0">' +
    s[2] + '</p></div><div style="display:flex;' +
    'gap:6px"><button class="btn" style="flex:1" ' +
    'onclick="hbStop();hbIdx=(hbIdx+8)%9;vHub()">' +
    '⏮</button><button class="btn" style="flex:2;' +
    'background:' + (hbPlay ? '#e11d48' :
    '#16a34a') + ' !important" onclick="' +
    'hbToggle()">' + (hbPlay ? '⏸ Pause' :
    '▶ Abspielen') + '</button><button class="btn" ' +
    'style="flex:1" onclick="hbStop();hbIdx=' +
    '(hbIdx+1)%9;vHub()">⏭</button></div></div>';
  m += '<details class="ev" style="margin:8px 0" open>' +
    '<summary style="font-weight:800;cursor:' +
    'pointer">📖 Bedienerhandbuch (Alle 11 ' +
    'Funktionen)</summary>' + ch + '</details>';
  const h3 = box.querySelector('h3');
  if (h3) h3.insertAdjacentHTML('afterend', m);
};
function getInvMsg() {
  const u = 'https://github.io';
  const c = window.famCode ?
    '\n🔑 Familien-Code: ' + window.famCode : '';
  return '👋 Schau dir unsere App «Family ADHS» an!\n' +
    'Gemeinsamer Kalender, Erinnerungen, Medis & Notizen:\n' +
    u + c;
}
function copyInvNow() {
  const t = getInvMsg();
  if (navigator.clipboard)
    navigator.clipboard.writeText(t);
  alert('📋 Einladungstext kopiert! Jetzt einfach einfügen & senden.');
}
function shareInvNative() {
  const t = getInvMsg();
  if (navigator.share)
    navigator.share({ title: 'Family ADHS', text: t }).catch(() => {});
  else copyInvNow();
}
copyInvite = function() {
  const t = getInvMsg();
  const e = encodeURIComponent(t);
  let h = '<div class="ev" style="white-space:' +
    'pre-line;font-size:12px;background:#f8fafc">' +
    t + '</div><div style="display:grid;' +
    'grid-template-columns:1fr 1fr;gap:6px;' +
    'margin-top:8px">';
  h += '<a href="whatsapp://send?text=' + e +
    '" class="btn" style="' +
    'text-decoration:none">💬 WhatsApp</a>';
  h += '<a href="mailto:?subject=Family%20ADHS' +
    '&body=' + e + '" class="btn" style="' +
    'text-decoration:none">✉️ E-Mail</a>';
  h += '<button class="btn" onclick="' +
    'shareInvNative()">📤 Teilen / SMS</button>';
  h += '<button class="btn" onclick="' +
    'copyInvNow()">📋 Kopieren</button></div>';
  showBox('📤 Familie & Freunde einladen', h);
};
const shBtn = document.getElementById('topShareBtn');
if (shBtn) shBtn.onclick = copyInvite;
function openInviteBox() {
  const u = 'https://github.io';
  const c = window.famCode ?
    '\n🔑 Familien-Code: ' + window.famCode : '';
  const t = '👋 Einladung zu «Family ADHS»!\n' +
    'Gemeinsamer Kalender, Erinnerungen, Medis & Notizen:\n' + u + c;
  const e = encodeURIComponent(t);
  let h = '<div class="ev" style="white-space:' +
    'pre-line;font-size:12px;background:#f8fafc">' +
    t + '</div><div style="display:grid;' +
    'grid-template-columns:1fr 1fr;gap:6px;' +
    'margin-top:8px">';
  h += '<a href="whatsapp://send?text=' + e +
    '" class="btn" style="' +
    'text-decoration:none">💬 WhatsApp</a>';
  h += '<a href="mailto:?subject=Family%20ADHS' +
    '&body=' + e + '" class="btn" style="' +
    'text-decoration:none">✉️ E-Mail</a>';
  h += '<button class="btn" onclick="' +
    'shareInvNative()">📤 Teilen / SMS</button>';
  h += '<button class="btn" onclick="' +
    'copyInvNow()">📋 Kopieren</button></div>';
  showBox('📤 Familie & Freunde einladen', h);
}
copyInvite = openInviteBox;
document.addEventListener('click', ev => {
  if (ev.target && ev.target.id === 'topShareBtn') {
    ev.preventDefault();
    openInviteBox();
  }
});
const _vhUpd = vHub;
vHub = function() {
  _vhUpd();
  const box = view.querySelector('.box');
  if (!box) return;
  const uBtn = '<button class="btn" style="width:100%;margin-top:6px" onclick="runManualUpdate()">🔄 Nach App-Update suchen (v1.2.6)</button>';
  box.insertAdjacentHTML('beforeend', uBtn);
};
const _vhUpd = vHub;
vHub = function() {
  _vhUpd();
  const box = view.querySelector('.box');
  if (!box) return;
  const uBtn = '<button class="btn" style="width:100%;margin-top:6px" onclick="runManualUpdate()">🔄 Nach App-Update suchen (v1.2.6)</button>';
  box.insertAdjacentHTML('beforeend', uBtn);
};
function sendWhatsAppSafe() {
  const t = getInvMsg();
  if (navigator.share) {
    navigator.share({
      title: 'Family ADHS',
      text: t
    }).catch(() => {});
  } else {
    window.location.href =
      'whatsapp://send?text=' +
      encodeURIComponent(t);
  }
}
openInviteBox = function() {
  const t = getInvMsg();
  let h = '<div class="ev" style="white-space:' +
    'pre-line;font-size:12px;background:#f8fafc">' +
    t + '</div><div style="display:grid;' +
    'grid-template-columns:1fr 1fr;gap:6px;' +
    'margin-top:8px">';
  h += '<button class="btn" onclick="' +
    'sendWhatsAppSafe()">💬 WhatsApp / Teilen</button>';
  h += '<button class="btn" onclick="' +
    'copyInvNow()">📋 Text kopieren</button></div>';
  showBox('📤 Familie & Freunde einladen', h);
};
copyInvite = openInviteBox;
openInviteBox = function() {
  const t = getInvMsg();
  let h = '<textarea id="invArea" readonly ' +
    'rows="4" style="width:100%;padding:8px;' +
    'border-radius:8px;border:1px solid ' +
    '#cbd5e1;font-size:12px">' + t +
    '</textarea><div style="display:flex;' +
    'gap:6px;margin-top:8px">';
  h += '<button class="btn" style="flex:1" ' +
    'onclick="if(navigator.share)' +
    'navigator.share({text:invArea.value})' +
    '.catch(()=>{});else{invArea.select();' +
    'document.execCommand(\'copy\');' +
    'alert(\'Kopiert!\')}">📤 Teilen (WhatsApp)' +
    '</button>';
  h += '<button class="btn" style="flex:1" ' +
    'onclick="invArea.select();' +
    'document.execCommand(\'copy\');' +
    'alert(\'📋 Kopiert!\')">📋 Kopieren</button></div>';
  showBox('📤 Familie & Freunde einladen', h);
};
copyInvite = openInviteBox;
