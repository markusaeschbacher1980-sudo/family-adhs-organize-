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
const gSteps9 = [
  ['🍫','Willkommen bei Family ADHS',
   'Das Leben mit ADHS ist wie eine Schachtel voller Gedanken. Hier hat alles seinen ruhigen Platz, damit euer Kopf frei bleibt.'],
  ['📅','1. 24H- & Monatskalender',
   'Die ganze Woche von Montag bis Sonntag auf einen Blick – mit klarer Zeitlinie und Ferientagen.'],
  ['☁️','2. Familien-Cloud Live-Sync',
   'Ein gemeinsamer Familien-Code verbindet eure Handys sofort – jeder Termin erscheint überall zugleich.'],
  ['🧠','3. ADHS-Coach & Start-Fokus',
   'Wenn der Anfang schwerfällt, hilft der 5- oder 15-Minuten-Timer Schritt für Schritt ohne Druck.'],
  ['⏰','4. Erinnerungen, Notizen & Audio',
   'Nichts geht mehr verloren: einfach kurz sprechen, als Sprachnotiz festhalten oder mit der Familie teilen.'],
  ['💊','5. Medis-Scanner & Vorrat',
   'Packung abfotografieren, Einnahmezeit festlegen und den Vorrat ganz entspannt im Blick behalten.'],
  ['🏫','6. Schule, Medien & Ferien',
   'Schulinfos abfotografieren, Ferientage automatisch prüfen und wichtige Links griffbereit halten.'],
  ['📚','7. Apple-Ratgeber & Küchen-Finder',
   'Zutaten aus dem Kühlschrank eingeben, unpassende Ideen mit X wegwischen und wertvolle Tipps teilen.'],
  ['🎨','8. Eure eigenen Farben & Ordnung',
   'Gestaltet Farben, Seitenleiste und Buttons genau so, wie es für eure Augen und euren Alltag passt.']
];
window.tourTimer = null;
window.tourPlaying = false;
function speakWarm(txt) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(txt);
  const vs = window.speechSynthesis.getVoices();
  const best = vs.find(v => /de[-_](CH|DE|AT)/i.test(v.lang) &&
    /Anna|Markus|Helena|Petra|Yannick|Siri|Premium|Enhanced/i.test(v.name)) ||
    vs.find(v => /de/i.test(v.lang));
  if (best) u.voice = best;
  u.lang = 'de-CH';
  u.rate = 0.92;
  u.pitch = 0.95;
  window.speechSynthesis.speak(u);
}
function stopTourPlay() {
  tourPlaying = false;
  if (tourTimer) clearInterval(tourTimer);
  tourTimer = null;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}
function toggleTourPlay() {
  if (tourPlaying) {
    stopTourPlay(); vHub(); return;
  }
  tourPlaying = true;
  const playStep = () => {
    const idx = (window.gIdx || 0) % gSteps9.length;
    speakWarm(gSteps9[idx][1] + '. ' + gSteps9[idx][2]);
    vHub();
  };
  playStep();
  tourTimer = setInterval(() => {
    window.gIdx = ((window.gIdx || 0) + 1) % gSteps9.length;
    playStep();
  }, 7500);
}
const _vhM3 = vHub;
vHub = function() {
  _vhM3();
  const box = view.querySelector('.box');
  if (!box) return;
  const idx = (window.gIdx || 0) % gSteps9.length;
  const c = gSteps9[idx];
  let m = '<div class="ev" style="background:#0f172a;color:#fff;margin:8px 0">';
  m += '<div style="display:flex;justify-content:space-between;font-size:11px;color:#94a3b8">';
  m += '<span>🎬 VIDEORUNDGANG (' + (idx + 1) + '/' + gSteps9.length + ')</span>';
  m += '<span>' + (tourPlaying ? '🔊 Läuft...' : 'Bereit') + '</span></div>';
  m += '<div style="text-align:center;margin:8px 0"><div style="font-size:28px">' + c[0] + '</div>';
  m += '<b style="font-size:15px">' + c[1] + '</b>';
  m += '<p style="font-size:12px;line-height:1.45;margin:6px 0;color:#e2e8f0">' + c[2] + '</p></div>';
  m += '<div style="display:flex;gap:6px">';
  m += '<button class="btn" style="flex:1" onclick="stopTourPlay();gIdx=(idx+8)%9;vHub()">⏮</button>';
  m += '<button class="btn" style="flex:2;background:' + (tourPlaying ? '#e11d48' : '#16a34a') + ' !important" onclick="toggleTourPlay()">' + (tourPlaying ? '⏸ Pause' : '▶ Abspielen') + '</button>';
  m += '<button class="btn" style="flex:1" onclick="stopTourPlay();gIdx=(idx+1)%9;vHub()">⏭</button>';
  m += '</div></div>';
  m += '<details class="ev" style="margin:8px 0"><summary style="font-weight:800;cursor:pointer">📖 Komplettes Handbuch lesen</summary>';
  m += '<div style="font-size:12px;line-height:1.45;margin-top:6px">';
  m += '<b>1. iPhone-Installation:</b> Link in Safari öffnen → <b>Teilen (⬆️) → Zum Home-Bildschirm</b>.<br><br>';
  m += '<b>2. Dauer-Login:</b> Einmal anmelden – dein Gerät bleibt offen, bis du unten auf <b>«🚪 Ausloggen»</b> tippst.<br><br>';
  m += '<b>3. Familie verbinden:</b> Oben auf <b>«🔑 Familien-Code»</b> tippen (z.B. <i>Aeschbacher-5041</i>) und auf allen Familien-Handys eingeben.<br><br>';
  m += '<b>4. Termine & QR-Scan:</b> Über <b>«+»</b> eintragen, <b>📷 QR-Code scannen</b>, <b>🎤</b> diktieren oder <b>🎙️</b> aufnehmen.<br><br>';
  m += '<b>5. Ratgeber & Putzplan:</b> Zutaten eingeben, Tipps mit <b>✕</b> wegklicken, mit <b>📤</b> teilen & Putzplan mit <b>📷</b> einscannen.</div></details>';
  box.querySelector('h3').insertAdjacentHTML('afterend', m);
};
window.selVoiceName = localStorage.getItem('fa_voice') || '';
window.tourMuted = false;
function getDeVoices() {
  if (!('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices()
    .filter(v => /^de/i.test(v.lang));
}
speakWarm = function(txt) {
  if (tourMuted || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(txt);
  const vs = getDeVoices();
  const pick = vs.find(v => v.name === selVoiceName) ||
    vs.find(v => /Markus|Yannick|Anna|Helena|Petra/i.test(v.name) && !/Compact/i.test(v.name)) ||
    vs.find(v => /de-DE/i.test(v.lang)) || vs[0];
  if (pick) u.voice = pick;
  u.lang = pick ? pick.lang : 'de-DE';
  u.rate = 0.96;
  u.pitch = 1.0;
  window.speechSynthesis.speak(u);
};
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => getDeVoices();
}
const _vhVoice = vHub;
vHub = function() {
  _vhVoice();
  const vs = getDeVoices();
  const vid = view.querySelector('.ev[style*="#0f172a"]');
  if (!vid) return;
  let bar = '<div style="display:flex;gap:5px;margin-top:6px">';
  bar += '<select onchange="selVoiceName=this.value;localStorage.setItem(\'fa_voice\',this.value)" style="flex:1;padding:4px;border-radius:6px;font-size:11px;background:#1e293b;color:#fff;border:1px solid #334155">';
  bar += '<option value="">🎙️ Automatisch (Beste Stimme)</option>';
  bar += vs.map(v => '<option value="' + v.name + '"' + (v.name===selVoiceName?' selected':'') + '>' + v.name + ' (' + v.lang + ')</option>').join('');
  bar += '</select><button class="btn" style="padding:4px 8px;font-size:11px" onclick="tourMuted=!tourMuted;if(tourMuted)speechSynthesis.cancel();vHub()">' + (tourMuted ? '🔇 Stumm' : '🔊 Ton an') + '</button></div>';
  vid.insertAdjacentHTML('beforeend', bar);
};
window.selVoiceName = localStorage.getItem('fa_voice') || '';
window.tourMuted = false;
function getDeVoices() {
  if (!('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices()
    .filter(v => /^de/i.test(v.lang));
}
speakWarm = function(txt) {
  if (tourMuted || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(txt);
  const vs = getDeVoices();
  const pick = vs.find(v => v.name === selVoiceName) ||
    vs.find(v => /Markus|Yannick|Anna|Helena|Petra/i.test(v.name) && !/Compact/i.test(v.name)) ||
    vs.find(v => /de-DE/i.test(v.lang)) || vs[0];
  if (pick) u.voice = pick;
  u.lang = pick ? pick.lang : 'de-DE';
  u.rate = 0.96;
  u.pitch = 1.0;
  window.speechSynthesis.speak(u);
};
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => getDeVoices();
}
const _vhVoice = vHub;
vHub = function() {
  _vhVoice();
  const vs = getDeVoices();
  const vid = view.querySelector('.ev[style*="#0f172a"]');
  if (!vid) return;
  let bar = '<div style="display:flex;gap:5px;margin-top:6px">';
  bar += '<select onchange="selVoiceName=this.value;localStorage.setItem(\'fa_voice\',this.value)" style="flex:1;padding:4px;border-radius:6px;font-size:11px;background:#1e293b;color:#fff;border:1px solid #334155">';
  bar += '<option value="">🎙️ Automatisch (Beste Stimme)</option>';
  bar += vs.map(v => '<option value="' + v.name + '"' + (v.name===selVoiceName?' selected':'') + '>' + v.name + ' (' + v.lang + ')</option>').join('');
  bar += '</select><button class="btn" style="padding:4px 8px;font-size:11px" onclick="tourMuted=!tourMuted;if(tourMuted)speechSynthesis.cancel();vHub()">' + (tourMuted ? '🔇 Stumm' : '🔊 Ton an') + '</button></div>';
  vid.insertAdjacentHTML('beforeend', bar);
};
