const OWNER_TXT = '© 2026 Markus Aeschbacher • Alpenstrasse 30, 3084 Wabern • Alle Rechte vorbehalten';

window.buildDynamicChapters = function(){
  const ch = [
    {fn:()=>typeof vCal==='function', ico:'📅', t:'24H-Kalender & Drehräder', k:'Durchgehende Zeitbalken über 24 Stunden, scrollbare Drehräder für Datum/Uhrzeit und Wochen-Wiederholungen.'},
    {fn:()=>typeof openEmailPdfSync==='function', ico:'📄', t:'E-Mail-PDF- & Echtzeit-Sync', k:'Importiert Termine und Arbeitspläne (z. B. Veloplus Timetool oder Schul-PDFs) direkt in den Kalender.'},
    {fn:()=>typeof vPutz==='function', ico:'✨', t:'3-Std-Putzplan & ADHS-Fokus-Timer', k:'Haushaltsplan mit Einzelschritt-Fokus und zuschaltbarem Sprint-Timer (5 bis 30 Min.) inklusive Gong.'},
    {fn:()=>typeof vTodo==='function', ico:'✅', t:'To-dos & Einkauf mit Wecker', k:'Aufgaben mit Zeitangabe, Bestätigungs-Häkchen, Wecker-Kopplung und 1-Klick-Übernahme in den Kalender.'},
    {fn:()=>typeof vMedis==='function', ico:'💊', t:'Medis-Countdown & Rezept-Scan', k:'Überwacht Einnahmezeiten für Erwachsene und Kinder, zählt den Vorrat herunter und warnt 5 Tage vor Ende.'},
    {fn:()=>typeof vWissen==='function', ico:'📚', t:'ADHS- & Elternratgeber + Garmin', k:'Getrennte Profile für Erwachsene und Kinder (jeweils mit oder ohne ADHS), Garmin-Gesundheits-Check sowie Rezepte von Migros, Coop und Betty Bossi.'},
    {fn:()=>typeof vWetter==='function', ico:'🌤️', t:'Live-Wetter 3084 Wabern', k:'Aktuelle Temperatur, Tagesverlauf, 5-Tage-Trend, Radar-Link und Kleider-Checkliste für eure Tochter.'},
    {fn:()=>typeof vFerienLinks==='function', ico:'🌴', t:'Ortsgebundene Ferien & Eigene Links (Fäger)', k:'Trägt offizielle Schulferien (z. B. 3084 Wabern / Köniz) automatisch in den Kalender ein und verwaltet Fäger sowie eigene Links.'},
    {fn:()=>typeof openKlappBox==='function', ico:'🏫', t:'Klapp Schule & Schweizer News', k:'Direktzugriff auf Klapp-Schultermine sowie Ron Orp Bern und Watson Nachrichten.'},
    {fn:()=>typeof openAlarmModal==='function', ico:'🔔', t:'Wecker, Klingelton & Smartphone Pop-ups', k:'Akustische Erinnerungen und Pop-up-Mitteilungen gekoppelt an Termine, Events und To-dos.'},
    {fn:()=>typeof openSyncModal==='function', ico:'🔄', t:'Gemeinsamer Familien-Sync & Layout-Sperre', k:'Teilt den gesamten Kalenderstand per iCloud zwischen Partnern und fixiert das individuelle Design per Sperrknopf.'}
  ];
  return ch.filter(x => x.fn());
};

let dynStep = 0, dynPlay = false, dynTimer = null;
window.toggleDynVid = function(){
  dynPlay = !dynPlay;
  const list = buildDynamicChapters();
  if(dynPlay){
    playDynScene(dynStep);
    dynTimer = setInterval(()=>{ dynStep = (dynStep + 1) % list.length; playDynScene(dynStep); }, 7000);
  } else { clearInterval(dynTimer); if(window.speechSynthesis) speechSynthesis.cancel(); vHandbuch(dynStep); }
};

window.playDynScene = function(s){
  const list = buildDynamicChapters();
  dynStep = s % list.length; vHandbuch(dynStep);
  if(dynPlay && window.speechSynthesis){
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(list[dynStep].k); u.lang = 'de-CH'; speechSynthesis.speak(u);
  }
};

window.vHandbuch = function(s = dynStep){
  const list = buildDynamicChapters();
  dynStep = s % list.length;
  const c = list[dynStep];
  let h = '<div class="box" style="max-width:720px;margin:0 auto">';
  h += '<div style="background:#0f172a;color:#fff;padding:18px;border-radius:18px;margin-bottom:12px;border:2px solid #4f46e5;text-align:center">';
  h += '<div style="display:flex;justify-content:space-between;font-size:11px;color:#a5b4fc;margin-bottom:6px"><span>🎬 LIVE-APP-VORSTELLUNG ('+(dynStep+1)+'/'+list.length+' aktive Module)</span><span>'+(dynPlay?'● TON AKTIV':'❚❚ PAUSIERT')+'</span></div>';
  h += '<div style="font-size:42px;margin:6px 0">'+c.ico+'</div><h3 style="margin-bottom:6px">'+c.t+'</h3>';
  h += '<div style="background:rgba(255,255,255,.12);padding:10px;border-radius:10px;font-size:13px;margin-bottom:12px">💬 <i>«'+c.k+'»</i></div>';
  h += '<div style="display:flex;justify-content:center;gap:8px"><button class="btn" style="background:#334155" onclick="playDynScene('+(dynStep>0?dynStep-1:list.length-1)+')">⏮</button><button class="btn" style="background:'+(dynPlay?'#e11d48':'#16a34a')+';padding:8px 16px" onclick="toggleDynVid()">'+(dynPlay?'⏸ Pause':'▶ Video & Kommentar')+'</button><button class="btn" style="background:#334155" onclick="playDynScene('+(dynStep+1)+')">⏭</button></div></div>';
  h += '<div style="font-size:11px;color:#16a34a;font-weight:700;margin-bottom:8px">🔄 Automatisch aktualisiert: Erkennt '+list.length+' aktive App-Module</div>';
  h += list.map((x,i)=>'<div class="ev" onclick="playDynScene('+i+')"><b>'+x.ico+' '+x.t+':</b> '+x.k+'</div>').join('');
  h += '<div style="margin-top:14px;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;font-size:12px;text-align:center"><b>⚖️ Urheberrecht & Eigentum</b><br>'+OWNER_TXT+'</div></div>';
  document.getElementById('view').innerHTML = h;
};

setInterval(() => {
  if(!document.getElementById('ownerBar')){
    const f = document.createElement('div'); f.id = 'ownerBar';
    f.style.cssText = 'text-align:center;font-size:10px;color:#64748b;padding:4px 8px;background:#f8fafc;border-top:1px solid #e2e8f0';
    f.textContent = OWNER_TXT;
    document.body.appendChild(f);
  }
}, 1200);
