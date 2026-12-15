const navBar = document.querySelector('.nav');
if(navBar && !document.getElementById('hbBtn')){
  const btn = document.createElement('button');
  btn.id = 'hbBtn'; btn.textContent = '📖 Handbuch'; btn.onclick = () => vHandbuch(0);
  navBar.appendChild(btn);
}

const tourSteps = [
  {t:'1. Kalender & Arbeitszeiten (Veloplus)', d:'Deine Schichten erscheinen als durchgehende Zeitbalken. Mit einem Klick auf einen Balken oder "+ Termin" drehst du Tag, Monat & Uhrzeit per Rad ein, wählst einzelne Wochentage (Mo–So) oder importierst euer Timetool-PDF.'},
  {t:'2. 3-Std-Putzplan & ADHS-Fokus-Modus', d:'Eure komplette 114 m² Checkliste in 5 Blöcken. Mit "🎯 ADHS-Fokus" siehst du nur den einen nächsten Schritt – ohne Reizüberflutung. Mit "📅 In Kalender" planst du ihn per Drehrad ein.'},
  {t:'3. Medis-Countdown & Scanner', d:'Bei jedem Medikament läuft der Tabletten-Countdown in Tagen mit und warnt 5 Tage vor Ende rechtzeitig zum Nachbestellen. Mit der Kamera scannst du Rezepte oder Pläne.'},
  {t:'4. Ratgeber & Smartwatch (Schlaf/Stress)', d:'Im Ratgeber koppelst du per Häkchen euren Schlaf- und Stress-Score. Die App passt ihre Ernährungs- und ADHS-Tipps direkt daran an und bietet eine Live-Suche.'},
  {t:'5. Live-Wetter 3084 Wabern & iPhone-App', d:'Zeigt euch aktuelle Temperatur, Tagesverlauf, 5-Tage-Trend und den Kleider-Check für eure Tochter. In Safari unter "Teilen -> Zum Home-Bildschirm" wird die Seite zur echten iPhone-App.'}
];

window.vHandbuch = function(step = 0){
  const s = tourSteps[step];
  let h = '<div class="box" style="max-width:720px;margin:0 auto">';
  h += '<div style="background:linear-gradient(135deg,#ea8c1e,#f59e0b);color:#fff;padding:18px;border-radius:18px;margin-bottom:14px">';
  h += '<small>🎬 INTERAKTIVE APP-VORSTELLUNG ('+(step+1)+' / '+tourSteps.length+')</small>';
  h += '<h3 style="margin:6px 0">'+s.t+'</h3><p style="font-size:13px;line-height:1.5">'+s.d+'</p>';
  h += '<div style="display:flex;justify-content:space-between;margin-top:12px">';
  h += '<button class="btn" style="background:rgba(255,255,255,.25)" onclick="vHandbuch('+(step>0?step-1:tourSteps.length-1)+')">◀ Zurück</button>';
  h += '<button class="btn" style="background:#fff;color:#b45309" onclick="vHandbuch('+((step+1)%tourSteps.length)+')">Nächster Schritt ▶</button></div></div>';

  h += '<h3>📖 Kurz-Handbuch (Alle Funktionen auf einen Blick)</h3><br>';
  tourSteps.forEach(x => h += '<div class="ev" style="display:block;padding:10px"><b>'+x.t+'</b><div style="font-size:12px;margin-top:3px;font-weight:400">'+x.d+'</div></div>');
  document.getElementById('view').innerHTML = h + '</div>';
};
