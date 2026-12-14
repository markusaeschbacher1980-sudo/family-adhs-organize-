function vManual(q=""){
  const docs = [
    {t:"📅 24h-Kalender & Monatsansicht", d:"Links Datum antippen, in der Mitte erscheinen Schichten & Ferien farbig ausgefüllt."},
    {t:"🔴 Einsatzplan & Ferien Sync", d:"Schichtzeiten und Ferientage aus Mails einfügen und sofort übernehmen."},
    {t:"✨ ADHS-Putzplan (114 m²)", d:"Fokus-Modus zeigt immer 1 Schritt. Jeder Punkt wird mit Uhrzeit bestätigt."},
    {t:"💊 Medis, Wecker, Ratgeber & Köniz", d:"Vorräte prüfen, Wecker stellen, ADHS-Tipps & Rezepte nutzen und Kleider-Check prüfen."},
    {t:"🎬 Video-Tour & ⚙️ Einstellungen", d:"6-teilige Vorstellung mit Ton, E-Mail-Adresse, Suchwörter, Farbe & Schriftgrösse."}
  ].filter(x => (x.t + x.d).toLowerCase().includes(q.toLowerCase()));
  document.getElementById("view").innerHTML = '<div class="box" style="max-width:680px;margin:0 auto"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><h3>📖 Handbuch (Auto-Update)</h3><button class="btn" onclick="openVideo(0,true)">🎬 Video-Tour</button></div>' +
    '<input value="' + q + '" oninput="vManual(this.value)" placeholder="🔍 Funktion suchen..." style="width:100%;padding:8px;margin-bottom:10px">' +
    docs.map(x => '<div class="ev" style="display:block"><b>' + x.t + '</b><div style="font-size:12px;margin-top:3px">' + x.d + '</div></div>').join("") + '</div>';
}

function openVideo(i=0, ton=true){
  const sl = [
    {ic:"🌿", t:"1. Willkommen im Family ADHS Organizer", d:"Diese App strukturiert euren Familienalltag ruhig und übersichtlich – speziell angepasst für ADHS."},
    {ic:"📅", t:"2. Monats- & 24h-Wochenkalender", d:"Links Datum wählen, in der Mitte sind Schichten und Ferientage ausgefüllt, rechts steht Mein Tag."},
    {ic:"🔴", t:"3. Einsatzplan & Ferien Sync", d:"Trage unter Einstellungen E-Mail und Suchwörter ein und übernimm Mail-Zeilen mit einem Klick."},
    {ic:"✨", t:"4. ADHS-Putzplan mit Bestätigung", d:"Im Fokus-Modus siehst du nur einen Schritt. Jeder Punkt wird mit Uhrzeit verbindlich bestätigt."},
    {ic:"💊", t:"5. Medis, Wecker, Ratgeber & Köniz", d:"Behalte Vorräte und Wecker im Blick, nutze Blitzrezepte und den Kleider-Check für Köniz."},
    {ic:"⚙️", t:"6. Einstellungen & Handbuch", d:"Passe Farbe und Schriftgrösse an und schlage jede Funktion jederzeit im Handbuch nach."}
  ];
  const s = sl[i % 6];
  try { if(window.speechSynthesis) speechSynthesis.cancel(); } catch(e){}
  if(ton && window.speechSynthesis){
    const u = new SpeechSynthesisUtterance(s.t + ". " + s.d);
    u.lang = "de-CH";
    speechSynthesis.speak(u);
  }
  const m = document.getElementById("modal"); m.style.display = "flex";
  m.innerHTML = '<div class="box" style="max-width:410px;width:100%"><button class="xbtn" onclick="closeM()">✕</button><b>🎬 Video-Tour (' + ((i%6)+1) + '/6)</b>' +
    '<div style="background:#fef3c7;padding:14px;border-radius:12px;text-align:center;margin:10px 0"><div style="font-size:36px">' + s.ic + '</div><b>' + s.t + '</b><p style="font-size:12px;margin-top:5px;line-height:1.4">' + s.d + '</p></div>' +
    '<button class="btn-g" onclick="openVideo(' + (i+5) + ',' + ton + ')">◀</button> ' +
    '<button class="btn" style="background:#0284c7" onclick="openVideo(' + i + ',' + (!ton) + ')">' + (ton ? "🔊 Ton AN" : "🔇 Ton AUS") + '</button> ' +
    '<button class="btn-g" onclick="openVideo(' + (i+1) + ',' + ton + ')">▶</button> ' +
    '<button class="btn" style="background:#16a34a" onclick="closeM()">✓ Fertig</button></div>';
}

function openSet(){
  const m = document.getElementById("modal"); m.style.display = "flex";
  m.innerHTML = '<div class="box" style="max-width:400px;width:100%"><button class="xbtn" onclick="closeM()">✕</button><b>⚙️ Einstellungen & Sync</b>' +
    '<div style="margin:8px 0">Farbe: ' + ["#d97706","#2e6f40","#0284c7","#7e22ce","#1e293b"].map(c => '<button onclick="cfg.theme=\'' + c + '\';sv(\'o8_cfg\',cfg);document.getElementById(\'topNav\').style.background=\'' + c + '\'" style="width:22px;height:22px;border-radius:50%;background:' + c + ';border:none;margin-right:4px;cursor:pointer"></button>').join("") + '</div>' +
    '<div style="margin-bottom:8px">Schriftgrösse: <input type="range" min="85" max="130" value="' + cfg.size + '" oninput="cfg.size=Number(this.value);sv(\'o8_cfg\',cfg);document.documentElement.style.fontSize=this.value+\'%\'"></div>' +
    '<input id="sN" value="' + cfg.name + '" placeholder="Name" style="width:100%;padding:7px;margin-bottom:5px">' +
    '<input id="sM" value="' + cfg.mail + '" placeholder="E-Mail-Adresse" style="width:100%;padding:7px;margin-bottom:5px">' +
    '<input id="sK" value="' + cfg.kw + '" placeholder="Suchwörter (Einsatzplan, Ferien)" style="width:100%;padding:7px;margin-bottom:8px">' +
    '<button class="btn" style="width:100%" onclick="cfg.name=sN.value;cfg.mail=sM.value;cfg.kw=sK.value;sv(\'o8_cfg\',cfg);closeM()">✓ Speichern</button></div>';
}

document.getElementById("topNav").style.background = cfg.theme;
document.documentElement.style.fontSize = cfg.size + "%";
vCal();
