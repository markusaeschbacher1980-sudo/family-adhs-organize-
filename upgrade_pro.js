window.openNiceBox = function(title, bodyHtml){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(15,23,42,.55);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:250;padding:16px'}));
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="max-width:430px;width:100%;border-radius:20px;padding:18px;box-shadow:0 20px 40px rgba(0,0,0,.25)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><b style="font-size:16px">'+title+'</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#f1f5f9;border-radius:50%;width:30px;height:30px;font-weight:800;cursor:pointer">✕</button></div>'+bodyHtml+'</div>';
};

window.vWoIstWas = function(){
  const items = [
    ['📅 Kalender (24H)', 'Wochenplan mit Wahlrädern, Zeitzonen, Wiederholungen, Bemerkungen, Bereichs-Farben & E-Mail-PDF-Sync.'],
    ['✨ Putzplan', 'Individuell gestaltbare Reinigungs-Schritte mit ADHS-Fokus-Modus & Sprint-Timer.'],
    ['⏰ Erinnerungen & To-dos', 'Aufgaben & Einkaufsliste mit Wecker, zeitlicher Begrenzung oder Ganztages-Erinnerung.'],
    ['💊 Medis & Vorrat', 'Einnahmezeiten & Stückzahl-Countdown mit Warnung 5 Tage vor Ende.'],
    ['📚 Ratgeber & ADHS-Coach', 'Interaktiver ADHS-Coach, Jesper Juul, Profile für Erwachsene & Kinder, Garmin-Check & Schweizer Rezepte.'],
    ['🌤️ Wetter (GPS & Orte)', 'Live-Wetter mit GPS-Ortung (nach Erlaubnis) oder manueller Ortswahl & Kleider-Check.'],
    ['📰 Medien & 🌴 Ferien/Links', 'Ron Orp, Watson, The Radavist, Pinkbike, Fäger & ortsgebundene Schulferien.']
  ];
  view.innerHTML = '<div class="box"><h3>🧭 Wo ist was? (Schnell-Übersicht)</h3><br>' + items.map(x=>'<div class="ev" style="cursor:pointer" onclick="vCal()"><b>'+x[0]+'</b><div style="font-size:12px;color:#475569;margin-top:2px">'+x[1]+'</div></div>').join('') + '</div>';
};

let mediaLinks = JSON.parse(localStorage.getItem('fa_media_v1')) || [
  {n:'🏙️ Ron Orp Bern', u:'https://ronorp.net', cat:'Lokal & Kultur'},
  {n:'🇨🇭 Watson News', u:'https://watson.ch', cat:'News & Wissen'},
  {n:'🚲 The Radavist', u:'https://theradavist.com', cat:'Bikepacking & Gravel'},
  {n:'🚵 Pinkbike', u:'https://pinkbike.com', cat:'MTB & Technik'}
];
function saveMedia(){ localStorage.setItem('fa_media_v1', JSON.stringify(mediaLinks)); }

window.vMedien = function(){
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>📰 Medien & Magazine (frei wählbar)</h3><button class="btn" onclick="openAddMedia()">+ Medium</button></div>';
  mediaLinks.forEach((m, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center"><a href="'+m.u+'" target="_blank" style="text-decoration:none;color:#0f172a;flex:1"><b>'+m.n+' ↗</b><div style="font-size:11px;color:#64748b">'+m.cat+' • '+m.u+'</div></a><button class="btn" style="background:#e11d48;padding:4px 8px" onclick="mediaLinks.splice('+i+',1);saveMedia();vMedien()">🗑️</button></div>';
  });
  view.innerHTML = h + '</div>';
};

window.openAddMedia = function(){
  openNiceBox('📰 Neues Medium / Link hinzufügen', '<input id="mdN" placeholder="Name (z.B. The Radavist, NZZ)..." style="width:100%;padding:9px;margin-bottom:8px"><input id="mdC" placeholder="Kategorie (z.B. Velo, News)..." style="width:100%;padding:9px;margin-bottom:8px"><input id="mdU" placeholder="Web-Adresse (z.B. pinkbike.com)..." style="width:100%;padding:9px;margin-bottom:12px"><button class="btn" style="width:100%" onclick="if(mdN.value&&mdU.value){let u=mdU.value.trim();if(!u.startsWith(\'http\'))u=\'https://\'+u;mediaLinks.push({n:mdN.value.trim(),cat:mdC.value.trim()||\'Magazin\',u});saveMedia();modal.style.display=\'none\';vMedien()}">✓ Speichern</button>');
};
window.askGpsWeather = function(){
  openNiceBox('📍 Standort & GPS-Ortungsdienst', '<p style="font-size:13px;color:#475569;margin-bottom:12px">Darf die App deinen aktuellen Standort über den <b>GPS-Ortungsdienst</b> abrufen, um das lokale Wetter anzuzeigen?</p><div style="display:flex;gap:8px"><button class="btn" style="flex:1;background:#16a34a" onclick="modal.style.display=\'none\';runGpsWeather()">✅ Ja, GPS erlauben</button><button class="btn" style="flex:1;background:#64748b" onclick="modal.style.display=\'none\'">Nein</button></div>');
};

window.runGpsWeather = function(){
  if(!navigator.geolocation){ alert('GPS wird von diesem Gerät nicht unterstützt.'); return; }
  view.innerHTML = '<div class="box" style="text-align:center;padding:30px"><h3>📡 Ermittle GPS-Standort...</h3></div>';
  navigator.geolocation.getCurrentPosition(pos => {
    wOrte.unshift({name:'📍 Mein GPS-Standort', lat:pos.coords.latitude, lon:pos.coords.longitude});
    wIdx = 0; localStorage.setItem('fa_worte_v1', JSON.stringify(wOrte)); vWetter();
  }, () => { alert('⚠️ Standortzugriff wurde abgelehnt oder ist deaktiviert.'); vWetter(); });
};

window.openManualWOrt = function(){
  openNiceBox('🌍 Wetter-Ort manuell eingeben', '<input id="wCityInp" placeholder="Ort oder PLZ (z.B. 3084 Wabern, Grindelwald)..." style="width:100%;padding:9px;margin-bottom:12px"><button class="btn" style="width:100%" onclick="searchAndAddWCity()">🔍 Ort suchen & speichern</button>');
};

window.searchAndAddWCity = async function(){
  const q = wCityInp.value.trim(); if(!q) return;
  const r = await(await fetch('https://'+['geocoding-api','open-meteo','com'].join('.')+'/v1/search?name='+encodeURIComponent(q)+'&count=1&language=de')).json();
  if(r.results && r.results[0]){
    wOrte.push({name:r.results[0].name, lat:r.results[0].latitude, lon:r.results[0].longitude});
    localStorage.setItem('fa_worte_v1', JSON.stringify(wOrte)); wIdx = wOrte.length - 1;
    modal.style.display = 'none'; vWetter();
  } else alert('❌ Ort nicht gefunden.');
};

window.vWetter = async function(){
  if(wIdx >= wOrte.length) wIdx = 0;
  const o = wOrte[wIdx]; view.innerHTML = '<div class="box" style="text-align:center;padding:24px">Lade Wetter für '+o.name+'...</div>';
  const d = await(await fetch('https://'+['api','open-meteo','com'].join('.')+'/v1/forecast?latitude='+o.lat+'&longitude='+o.lon+'&current=temperature_2m,apparent_temperature,precipitation,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FZurich')).json();
  const t = Math.round(d.current.temperature_2m), gef = Math.round(d.current.apparent_temperature), w = Math.round(d.current.wind_speed_10m), reg = d.current.precipitation > 0;
  const maxP = Math.max(...d.hourly.precipitation_probability.slice(7, 20));
  const bars = [7,10,13,16,19].map(hr => '<div style="text-align:center"><b>'+Math.round(d.hourly.temperature_2m[hr])+'°</b><div style="width:24px;height:'+Math.max((Math.round(d.hourly.temperature_2m[hr])+10)*3,18)+'px;background:#ea8c1e;border-radius:6px;margin:4px auto"></div><small style="color:#0284c7">💧'+d.hourly.precipitation_probability[hr]+'%</small><br><small>'+String(hr).padStart(2,'0')+':00</small></div>').join('');
  const days = [0,1,2,3,4].map(i => '<div style="background:#faf3dd;padding:8px;border-radius:10px;text-align:center"><b style="font-size:11px">'+(i===0?'Heute':['So','Mo','Di','Mi','Do','Fr','Sa'][new Date(d.daily.time[i]).getDay()]+' '+new Date(d.daily.time[i]).getDate()+'.')+'</b><div style="font-size:12px;margin:3px 0"><b>'+Math.round(d.daily.temperature_2m_max[i])+'°</b>/'+Math.round(d.daily.temperature_2m_min[i])+'°</div><small style="color:#0284c7">💧'+d.daily.precipitation_probability_max[i]+'%</small></div>').join('');
  let topBtns = '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' + wOrte.map((x,i)=>'<button class="btn" style="background:'+(i===wIdx?'#ea8c1e':'#f1f5f9')+';color:'+(i===wIdx?'#fff':'#0f172a')+';padding:6px 10px" onclick="wIdx='+i+';vWetter()">📍 '+x.name+'</button>').join('') + '<button class="btn" style="background:#0284c7;padding:6px 10px" onclick="askGpsWeather()">📡 GPS-Ortung</button><button class="btn" style="background:#16a34a;padding:6px 10px" onclick="openManualWOrt()">+ Ort</button></div>';
  view.innerHTML = '<div class="box">' + topBtns + '<div style="background:#ea8c1e;color:#fff;padding:16px;border-radius:16px;margin-bottom:12px"><small>📍 '+o.name+' • Live-Wetter</small><h2 style="font-size:30px">'+t+'°C '+(reg?'🌧️':'⛅')+'</h2><small>Gefühlt '+gef+'°C • 💨 '+w+' km/h • Regen: '+maxP+'%</small></div><div style="background:#faf3dd;padding:12px;border-radius:12px;margin-bottom:12px"><b>👧 Kleider-Check:</b> '+(t<=4?'🧥 Winterjacke, 🧣 Mütze & Schal, 👢 Stiefel':'🧥 Übergangsjacke & 👟 Halbschuhe')+'</div><div style="display:flex;justify-content:space-around;align-items:flex-end;height:120px;margin-bottom:12px">'+bars+'</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">'+days+'</div></div>';
};

const coachSteps = {
  start:'<b>🚀 ADHS-Coach (Start-Blockade):</b><br>1. Handy weglegen.<br>2. Timer auf genau <b>5 Minuten</b> stellen.<br>3. Nur <b>1 winzige Sache</b> anfangen (z.B. 3 Teile wegräumen).',
  reiz:'<b>🧘 ADHS-Coach (Reizüberflutung):</b><br>1. Kopfhörer aufsetzen oder ins ruhige Zimmer gehen.<br>2. 1 grosses Glas kaltes Wasser trinken.<br>3. 5 Minuten nichts entscheiden.',
  zeit:'<b>⏰ ADHS-Coach (Time Blindness):</b><br>1. Immer <b>15 Minuten Puffer</b> vor dem Termin einplanen.<br>2. Schuhe, Jacke und Tasche schon bereitstellen.'
};
const origWissen2 = window.vWissen;
window.vWissen = function(q=''){
  if(typeof origWissen2 === 'function') origWissen2(q);
  const box = document.querySelector('#view .box');
  if(!box || document.getElementById('coachBox')) return;
  const c = document.createElement('div'); c.id = 'coachBox';
  c.style.cssText = 'background:#eef2ff;border:1px solid #6366f1;padding:12px;border-radius:14px;margin-bottom:12px';
  c.innerHTML = '<b>🧠 Interaktiver ADHS-Coach (Sofort-Hilfe):</b><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0"><button class="btn" style="padding:5px 9px" onclick="coachOut.innerHTML=coachSteps.start">🚀 Kann nicht starten</button><button class="btn" style="padding:5px 9px;background:#7c3aed" onclick="coachOut.innerHTML=coachSteps.reiz">🧘 Alles zu viel</button><button class="btn" style="padding:5px 9px;background:#0284c7" onclick="coachOut.innerHTML=coachSteps.zeit">⏰ Zeit-Stress</button></div><div id="coachOut" style="font-size:12px;background:#fff;padding:8px 10px;border-radius:10px">Wähle oben eine Situation – dein ADHS-Coach gibt dir sofort 3 klare Mini-Schritte.</div>';
  box.insertBefore(c, box.children[2]);
};
function wheelSel(id, max, def, step=1){
  let s = '<select id="'+id+'" size="3" style="padding:4px 6px;border-radius:10px;border:1px solid #cbd5e1;font-weight:800;text-align:center">';
  for(let i=0; i<=max; i+=step){ const v=String(i).padStart(2,'0'); s+='<option value="'+v+'"'+(Number(v)===Number(def)?' selected':'')+'>'+v+'</option>'; }
  return s + '</select>';
}

let evCol = '#e11d48', evBg = '#fee2e2';
window.pickAreaColor = function(bg, bd, el){
  evBg = bg; evCol = bd;
  document.querySelectorAll('.areaBtn').forEach(b => b.style.outline = 'none');
  el.style.outline = '3px solid #0f172a';
};

window.editEv = function(id=null, defD=getWeek().todayIdx, defH=9){
  const it = id ? evs.find(x=>x.id===id) : {id:Date.now(), d:defD, s:String(defH).padStart(2,'0')+':00', e:String(Math.min(defH+1,23)).padStart(2,'0')+':00', t:'', tz:'Europe/Zurich', rep:'none', note:'', c:'#fee2e2', b:'#e11d48'};
  evBg = it.c || '#fee2e2'; evCol = it.b || '#e11d48';
  const [sh, sm] = it.s.split(':'), [eh, em] = it.e.split(':');
  const areas = [['💼 Arbeit','#fee2e2','#e11d48'],['👨‍👩‍👧 Familie','#dcfce7','#16a34a'],['🏫 Schule','#e0e7ff','#4f46e5'],['💊 Gesundheit','#fef3c7','#d97706'],['🚲 Velo/Sport','#cffafe','#0891b2']];
  let html = '<input id="eT" value="'+it.t+'" placeholder="Termin / Event Titel..." style="width:100%;padding:9px;margin-bottom:8px">' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><select id="eD" style="padding:8px">'+getWeek().days.map(x=>'<option value="'+x.i+'"'+(x.i===it.d?' selected':'')+'>'+x.l+' '+x.n+'. '+getWeek().month+'</option>').join('')+'</select>' +
    '<select id="eTz" style="padding:8px"><option value="Europe/Zurich"'+(it.tz==='Europe/Zurich'?' selected':'')+'>🇨🇭 MEZ (Zürich)</option><option value="Europe/London"'+(it.tz==='Europe/London'?' selected':'')+'>🇬🇧 GMT (London)</option><option value="America/New_York"'+(it.tz==='America/New_York'?' selected':'')+'>🇺🇸 EST (New York)</option><option value="Asia/Tokyo"'+(it.tz==='Asia/Tokyo'?' selected':'')+'>🇯🇵 JST (Tokio)</option></select></div>' +
    '<div style="display:flex;justify-content:space-around;background:#f8fafc;padding:8px;border-radius:12px;margin-bottom:8px"><div><small style="display:block;text-align:center;font-weight:700">Start</small>'+wheelSel('wSH',23,sh)+':'+wheelSel('wSM',55,sm,5)+'</div><div><small style="display:block;text-align:center;font-weight:700">Ende</small>'+wheelSel('wEH',23,eh)+':'+wheelSel('wEM',55,em,5)+'</div></div>' +
    '<div style="margin-bottom:8px"><small style="font-weight:700">Bereich (Farbe):</small><div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px">'+areas.map(a=>'<button type="button" class="areaBtn" onclick="pickAreaColor(\''+a[1]+'\',\''+a[2]+'\',this)" style="background:'+a[1]+';border:2px solid '+a[2]+';padding:5px 8px;border-radius:10px;font-size:11px;font-weight:700;cursor:pointer">'+a[0]+'</button>').join('')+'</div></div>' +
    '<select id="eRep" style="width:100%;padding:8px;margin-bottom:8px"><option value="none"'+(it.rep==='none'?' selected':'')+'>🔁 Einmaliges Ereignis</option><option value="daily"'+(it.rep==='daily'?' selected':'')+'>🔁 Täglich wiederholen</option><option value="weekly"'+(it.rep==='weekly'?' selected':'')+'>🔁 Wöchentlich wiederholen</option><option value="monthly"'+(it.rep==='monthly'?' selected':'')+'>🔁 Monatlich wiederholen</option></select>' +
    '<input id="eNote" value="'+(it.note||'')+'" placeholder="📝 Bemerkungen / Notiz..." style="width:100%;padding:8px;margin-bottom:10px">' +
    '<div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="saveProEv('+it.id+')">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button>'+(id?'<button class="btn" style="background:#e11d48" onclick="evs=evs.filter(x=>x.id!=='+it.id+');save();modal.style.display=\'none\';vCal()">🗑️</button>':'')+'</div>';
  openNiceBox(id ? '✎ Termin / Event bearbeiten' : '+ Neuer Termin / Event', html);
};

window.saveProEv = function(id){
  const t = eT.value.trim(); if(!t) return;
  const s = wSH.value + ':' + wSM.value, e = wEH.value + ':' + wEM.value, d = Number(eD.value);
  const base = {id, d, s, e, t, tz:eTz.value, rep:eRep.value, note:eNote.value.trim(), c:evBg, b:evCol};
  const idx = evs.findIndex(x=>x.id===id);
  if(idx >= 0) evs[idx] = base; else evs.push(base);
  if(eRep.value === 'daily'){ for(let i=0;i<7;i++) if(i!==d) evs.push({...base, id:Date.now()+i, d:i}); }
  save(); modal.style.display = 'none'; vCal();
};

setInterval(() => {
  const p = document.getElementById('pnl');
  if(p){
    if(!document.getElementById('wiwBtn')){ const b=document.createElement('button'); b.id='wiwBtn'; b.textContent='🧭 Wo ist was?'; b.onclick=()=>{drw.style.display='none';vWoIstWas();}; p.insertBefore(b, p.children[1]); }
    if(!document.getElementById('medBtn')){ const b=document.createElement('button'); b.id='medBtn'; b.textContent='📰 Medien (Radavist, Pinkbike...)'; b.onclick=()=>{drw.style.display='none';vMedien();}; p.appendChild(b); }
  }
}, 900);
