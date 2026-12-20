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
  ['📚','7. Apple-Ratgeber & Küche',
   'Zutaten aus dem Kühlschrank eingeben, unpassende Ideen mit X wegwischen und wertvolle Tipps teilen.'],
  ['🎨','8. Eure eigenen Farben & Ordnung',
   'Gestaltet Farben, Seitenleiste und Buttons genau so, wie es für eure Augen und euren Alltag passt.']
];
vHub = function() {
  const idx = (window.gIdx || 0) % 9;
  const c = gSteps9[idx];
  const vs = typeof getDeVoices === 'function' ?
    getDeVoices() : [];
  let h = '<div class="box"><h3>⚙️ Einstellungen</h3>';
  h += '<div class="ev" style="background:#0f172a;' +
    'color:#fff;margin:8px 0"><div style="display:' +
    'flex;justify-content:space-between;font-size:' +
    '11px;color:#94a3b8"><span>🎬 VIDEORUNDGANG (' +
    (idx + 1) + '/9)</span><span>' +
    (window.tourPlaying ? '🔊 Läuft' : 'Bereit') +
    '</span></div><div style="text-align:center;' +
    'margin:8px 0"><div style="font-size:28px">' +
    c[0] + '</div><b>' + c[1] + '</b><p style="' +
    'font-size:12px;margin:5px 0;color:#e2e8f0">' +
    c[2] + '</p></div><div style="display:flex;' +
    'gap:6px"><button class="btn" style="flex:1" ' +
    'onclick="stopTourPlay();gIdx=(idx+8)%9;vHub()">' +
    '⏮</button><button class="btn" style="flex:2;' +
    'background:' + (window.tourPlaying ? '#e11d48' :
    '#16a34a') + ' !important" onclick="' +
    'toggleTourPlay()">' + (window.tourPlaying ?
    '⏸ Pause' : '▶ Abspielen') + '</button>' +
    '<button class="btn" style="flex:1" onclick="' +
    'stopTourPlay();gIdx=(idx+1)%9;vHub()">⏭' +
    '</button></div><div style="display:flex;gap:5px;' +
    'margin-top:6px"><select onchange="selVoiceName=' +
    'this.value;localStorage.setItem(\'fa_voice\',' +
    'this.value)" style="flex:1;padding:4px;' +
    'border-radius:6px;font-size:11px;background:' +
    '#1e293b;color:#fff">' +
    '<option value="">🎙️ Beste Stimme</option>' +
    vs.map(v => '<option value="' + v.name + '"' +
    (v.name === window.selVoiceName ? ' selected' : '') +
    '>' + v.name + '</option>').join('') +
    '</select><button class="btn" style="padding:' +
    '4px 8px;font-size:11px" onclick="tourMuted=' +
    '!window.tourMuted;if(tourMuted)speechSynthesis.cancel();' +
    'vHub()">' + (window.tourMuted ? '🔇 Stumm' : '🔊 Ton') +
    '</button></div></div>';
  h += '<details class="ev" style="margin:8px 0" open>' +
    '<summary style="font-weight:800;cursor:pointer">' +
    '📖 Komplettes Handbuch (Schritt für Schritt)' +
    '</summary><div style="font-size:12px;' +
    'line-height:1.45;margin-top:6px">' +
    '<b>1. iPhone-Start:</b> Link in Safari öffnen → ' +
    '<b>Teilen (⬆️) → Zum Home-Bildschirm</b>.<br><br>' +
    '<b>2. Dauer-Login:</b> Einmal anmelden – bleibt ' +
    'offen, bis du unten auf <b>«🚪 Ausloggen»</b> tippst.<br><br>' +
    '<b>3. Familien-Cloud:</b> Unten auf <b>«🔑 ' +
    'Familien-Code»</b> tippen (z.B. <i>Aeschbacher-5041</i>) ' +
    'und auf allen Familien-Handys eingeben.<br><br>' +
    '<b>4. Termine & QR:</b> Über <b>+</b> eintragen, ' +
    '<b>📷 QR scannen</b>, <b>🎤</b> diktieren oder ' +
    '<b>🎙️</b> aufnehmen.<br><br>' +
    '<b>5. Ratgeber & Küche:</b> Zutaten eingeben, ' +
    'Tipps mit <b>✕</b> wegklicken (nächster folgt), ' +
    'mit <b>📤</b> teilen & Putzplan mit <b>📷</b> scannen.' +
    '</div></details>';
  h += '<div class="ev" style="background:#eef2ff;' +
    'border-color:#4f46e5;margin:8px 0">' +
    '<b>☁️ Familien-Cloud & Live-Sync</b><br>' +
    '<small>' + (window.famCode ? '🟢 Aktiv: <b>' +
    famCode + '</b>' : '⚪ Noch kein Code') +
    '</small><button class="btn" style="width:' +
    '100%;margin-top:6px" onclick="setFamilyCode()">' +
    '🔑 Familien-Code festlegen / teilen</button></div>';
  h += mkPalRow('Hintergrund','bg',['#ffffff','#f1f5f9','#e0f2fe','#dcfce7','#fef9c3','#0f172a']) +
    mkPalRow('Karten','card',['#ffffff','#f8fafc','#fffbeb','#f0fdf4','#eff6ff','#1e293b']) +
    mkPalRow('Buttons','btn',['#ffffff','#4f46e5','#0284c7','#16a34a','#d97706','#e11d48']);
  h += '<div style="display:flex;justify-content:' +
    'space-between;align-items:center;margin:8px 0">' +
    '<b>Seitenfenster:</b><div><button class="btn" ' +
    'onclick="proCfg.side=\'left\';saveProCfg()">' +
    '◀ Links</button> <button class="btn" onclick="' +
    'proCfg.side=\'right\';saveProCfg()">Rechts ▶' +
    '</button></div></div>';
  h += '<div style="display:flex;gap:6px;margin-top:8px">' +
    '<button class="btn" style="flex:1" onclick="' +
    'runAppSelfTest()">🧪 Test</button><button ' +
    'class="btn" style="flex:1" onclick="exportBak()">' +
    '💾 Backup</button><button class="btn" style="flex:1" ' +
    'onclick="checkPin()">🔒 Cockpit</button></div>';
  h += '<button class="btn" style="width:100%;margin-top:8px;' +
    'background:#e11d48 !important" onclick="lockApp()">' +
    '🚪 Ausloggen & App sperren</button></div>';
  view.innerHTML = h;
};
