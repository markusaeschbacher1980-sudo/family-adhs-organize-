let hbIdx = 0, hbPlaying = false, hbTimer = null;

window.getHbChapters = function(){
  const base = [
    {ico:'📅', t:'1. 24H-Kalender & Mini-Monatskalender', k:'Im 24-Stunden-Kalender planst du Termine mit Wahlrädern und Bemerkungen. Oben im kleinen Monatskalender tippst du direkt auf jeden Tag, um sofort dorthin zu springen.'},
    {ico:'👨‍👩‍👧‍👦', t:'2. Familien-Zugriff & Teilen', k:'Teile deinen Kalender per WhatsApp oder AirDrop mit deiner Familie – oder exportiere Termine für den Apple-Kalender mit deinem iOS-Klingelton.'},
    {ico:'🧭', t:'3. Wo ist was? (ADHS-Ablage-Finder)', k:'Speichere mit einem Klick, wo du Pässe, Schlüssel oder Kabel hingelegt hast – und finde sie über die Live-Suche sofort wieder.'},
    {ico:'📸', t:'4. Universal-Scanner (PDF & Kamera)', k:'Scanne Medikamenten-Packungen, Arbeitspläne, PDFs oder Schul-Zettel direkt mit der Kamera in deine App.'},
    {ico:'✨', t:'5. Individueller Putzplan & Timer', k:'Gestalte deine eigenen Putz-Schritte, hake sie ab und nutze den Fokus-Timer gegen Aufschieberitis.'},
    {ico:'⏰', t:'6. Erinnerungen & Wecker', k:'Lege Aufgaben zeitlich begrenzt oder ganztägig an und verbinde sie mit Klingeltönen und Pop-up-Alarmen.'},
    {ico:'💊', t:'7. Medikation & Vorrats-Countdown', k:'Verwalte Medikamente für Erwachsene und Kinder inklusive Dosierungs-Scan, Vorrats-Zähler und Einnahme-Wecker.'},
    {ico:'📚', t:'8. Ratgeber, ADHS-Coach & Jesper Juul', k:'Nutze den interaktiven ADHS-Coach mit Suchfunktion, Erziehungs-Impulse nach Jesper Juul und Schweizer Rezepte.'},
    {ico:'⌚', t:'9. Smartwatch-Kopplung', k:'Verbinde Garmin, Apple Watch, Samsung, Fitbit oder Polar und behalte Schlaf, Stress und Energie im Blick.'},
    {ico:'🌤️', t:'10. GPS-Wetter, Klapp, Ferien & Medien', k:'Wetter mit GPS-Ortung oder manueller Ortswahl, bearbeitbare Schulferien, Klapp, Fäger sowie Ron Orp, Watson, The Radavist und Pinkbike.'}
  ];
  const p = document.getElementById('pnl');
  if(p){
    const known = ['Kalender','Familien','Wo ist was','Scanner','Putzplan','Erinnerung','Medis','Ratgeber','Smartwatch','Wetter','Klapp','Events','Ferien','Medien','Handbuch'];
    Array.from(p.querySelectorAll('button')).slice(1).forEach(b => {
      const txt = b.textContent.trim();
      if(!known.some(k => txt.includes(k))) base.push({ico:'🆕', t: txt, k: 'Neu hinzugefügte App-Funktion: ' + txt + ' – automatisch im Handbuch erfasst.'});
    });
  }
  return base;
};

window.toggleHbTour = function(){
  hbPlaying = !hbPlaying;
  const list = getHbChapters();
  if(hbPlaying){
    showHbScene(hbIdx);
    hbTimer = setInterval(() => { hbIdx = (hbIdx + 1) % list.length; showHbScene(hbIdx); }, 7500);
  } else {
    clearInterval(hbTimer);
    if(window.speechSynthesis) speechSynthesis.cancel();
    vHandbuch(hbIdx);
  }
};

window.showHbScene = function(i){
  const list = getHbChapters();
  hbIdx = (i + list.length) % list.length;
  vHandbuch(hbIdx);
  if(hbPlaying && window.speechSynthesis){
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(list[hbIdx].k);
    u.lang = 'de-CH';
    speechSynthesis.speak(u);
  }
};

window.vHandbuch = function(idx = hbIdx){
  const list = getHbChapters();
  hbIdx = idx % list.length;
  const c = list[hbIdx];
  const own = '© 2026 Markus Aeschbacher • Alpenstrasse 30, 3084 Wabern • Alle Rechte vorbehalten';
  let h = '<div class="box"><div style="background:#0f172a;color:#fff;padding:18px;border-radius:18px;margin-bottom:12px;border:2px solid #4f46e5;text-align:center">';
  h += '<div style="display:flex;justify-content:space-between;font-size:11px;color:#a5b4fc;margin-bottom:6px"><span>🎬 APP-VORSTELLUNG ('+(hbIdx+1)+'/'+list.length+')</span><span>'+(hbPlaying?'● SPRACH-TOUR LÄUFT':'❚❚ BEREIT')+'</span></div>';
  h += '<div style="font-size:40px;margin:4px 0">'+c.ico+'</div><h3 style="margin-bottom:6px">'+c.t+'</h3>';
  h += '<div style="background:rgba(255,255,255,.12);padding:10px;border-radius:10px;font-size:13px;margin-bottom:12px;line-height:1.4">💬 <i>«'+c.k+'»</i></div>';
  h += '<div style="display:flex;justify-content:center;gap:8px"><button class="btn" style="background:#334155" onclick="showHbScene('+(hbIdx-1)+')">⏮</button><button class="btn" style="background:'+(hbPlaying?'#e11d48':'#16a34a')+';padding:8px 16px" onclick="toggleHbTour()">'+(hbPlaying?'⏸ Pause':'▶ Vorstellung starten')+'</button><button class="btn" style="background:#334155" onclick="showHbScene('+(hbIdx+1)+')">⏭</button></div></div>';
  h += '<div style="font-size:11px;color:#16a34a;font-weight:700;margin-bottom:8px">🔄 Aktualisiert sich automatisch bei jeder neuen Funktion ('+list.length+' Kapitel)</div>';
  h += list.map((x, i) => '<div class="ev" style="cursor:pointer;background:'+(i===hbIdx?'#eef2ff':'#f8fafc')+'" onclick="showHbScene('+i+')"><b>'+x.ico+' '+x.t+'</b><div style="font-size:12px;color:#475569;margin-top:2px">'+x.k+'</div></div>').join('');
  h += '<div style="margin-top:12px;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;font-size:12px;text-align:center"><b>⚖️ Urheberrecht & Eigentum</b><br>'+own+'</div></div>';
  view.innerHTML = h;
};
