window.vWetter = async function(){
  const v = document.getElementById('view');
  v.innerHTML = '<div class="box" style="text-align:center;padding:30px"><h3>🌤️ Lade 3084 Wabern...</h3></div>';
  const h = ['api','open-meteo','com'].join('.');
  const p = '/v1/forecast?latitude=46.929&longitude=7.448&current=temperature_2m,apparent_temperature,precipitation,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FZurich';
  const d = await (await fetch('https://' + h + p)).json();
  const t = Math.round(d.current.temperature_2m), gef = Math.round(d.current.apparent_temperature), w = Math.round(d.current.wind_speed_10m), reg = d.current.precipitation > 0;
  const maxP = Math.max(...d.hourly.precipitation_probability.slice(7, 20));
  const wBtn = document.querySelector('button[onclick="vWetter()"]');
  if(wBtn) wBtn.innerHTML = (reg?'🌧️':'🌤️') + ' Wabern ' + t + '°C';
  let kl = t <= 4 ? ['🧥 Winterjacke', '🧣 Mütze & Schal', '👢 Gefütterte Stiefel'] : ['🧥 Übergangsjacke', '🧶 Langarmshirt', '👟 Halbschuhe'];
  if(reg || maxP >= 40) kl.push('☔ Regenjacke & Regenhose');
  const bars = [7,10,13,16,19].map(hr => { const val=Math.round(d.hourly.temperature_2m[hr]), pr=d.hourly.precipitation_probability[hr]; return '<div style="text-align:center"><b>'+val+'°</b><div style="width:24px;height:'+Math.max((val+10)*3,18)+'px;background:#ea8c1e;border-radius:6px;margin:4px auto"></div><small style="color:#0284c7">💧'+pr+'%</small><br><small>'+String(hr).padStart(2,'0')+':00</small></div>'; }).join('');
  const days = [0,1,2,3,4].map(i => { const dt=new Date(d.daily.time[i]); return '<div style="background:#faf3dd;padding:8px;border-radius:10px;text-align:center"><b style="font-size:11px">'+(i===0?'Heute':['So','Mo','Di','Mi','Do','Fr','Sa'][dt.getDay()]+' '+dt.getDate()+'.')+'</b><div style="font-size:12px;margin:3px 0"><b>'+Math.round(d.daily.temperature_2m_max[i])+'°</b>/'+Math.round(d.daily.temperature_2m_min[i])+'°</div><small style="color:#0284c7">💧'+d.daily.precipitation_probability_max[i]+'%</small></div>'; }).join('');
  const rad = 'https://' + ['www','meteoschweiz','admin','ch'].join('.') + '/service-und-publikationen/applikationen/niederschlag.html';
  v.innerHTML = '<div class="box" style="max-width:720px;margin:0 auto"><div style="background:#ea8c1e;color:#fff;padding:16px;border-radius:16px;display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div><small>📍 3084 Wabern • Live-Wetter</small><h2 style="font-size:30px">'+t+'°C '+(reg?'🌧️':'⛅')+'</h2><small>Gefühlt '+gef+'°C • 💨 '+w+' km/h • Regen: '+maxP+'%</small></div><a href="'+rad+'" target="_blank" style="background:#fff;color:#b45309;padding:8px 12px;border-radius:10px;text-decoration:none;font-weight:700;font-size:12px">🛰️ Radar ↗</a></div><div style="background:#faf3dd;padding:12px;border-radius:12px;margin-bottom:12px"><b>👧 Kleider-Check Tochter:</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px">'+kl.map(x=>'<label style="font-size:12px"><input type="checkbox"> '+x+'</label>').join('')+'</div></div><div style="display:flex;justify-content:space-around;align-items:flex-end;height:120px;margin-bottom:12px">'+bars+'</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">'+days+'</div></div>';
};
let rTab = 'adhs';
window.vWissen = function(q='', tab=rTab){
  rTab = tab;
  const db = {
    adhs:[
      {k:'Aufschieberitis (Erwachsene)',v:'Nur einen 5-Minuten-Timer stellen und genau 5 Teile wegräumen.'},
      {k:'Time Blindness',v:'Immer 15 Minuten Losgeh-Puffer vor jedem Termin einplanen.'},
      {k:'Reizüberflutung',v:'Kopfhörer aufsetzen oder 5 Minuten Reizpause im ruhigen Zimmer.'},
      {k:'Dopamin-Loch',v:'Kurze Bewegung, kaltes Wasser ins Gesicht oder einen Mini-Task abhaken.'}
    ],
    eltern:[
      {k:'Gefühlssturm / Wutanfall (Kind)',v:'In der Wut nicht diskutieren, ruhig bleiben, wenig Worte nutzen und Reize dimmen.'},
      {k:'Abendroutine ohne Kampf',v:'Fester 3-Schritte-Ablauf mit Bildern: Pyjama, Zähne putzen, 1 Geschichte.'},
      {k:'Bildschirmzeit beenden',v:'Immer einen sichtbaren Timer stellen – der Wecker ist schuld, nicht Mama oder Papa.'},
      {k:'Hausaufgaben-Stress',v:'Nach der Schule erst 30 Min. Pause, dann maximal 15 Min. am Stück arbeiten.'},
      {k:'Übergänge (Anziehen / Losgehen)',v:'5 Minuten vorher ankündigen und nur eine klare Anweisung aufs Mal geben.'}
    ]
  };
  const res = db[tab].filter(x=>(x.k+x.v).toLowerCase().includes(q.toLowerCase()));
  const mUrl='https://'+['migusto','migros','ch'].join('.')+'/de/rezepte.html?q=';
  const cUrl='https://'+['fooby','ch'].join('.')+'/de/suche.html?query=';
  const bUrl='https://'+['www','bettybossi','ch'].join('.')+'/de/Rezepte/Suche?q=';
  let h='<div class="box" style="max-width:680px;margin:0 auto"><h3>📚 ADHS- & Elternratgeber</h3><br>';
  h+='<div style="background:#faf3dd;padding:10px;border-radius:10px;margin-bottom:10px"><label style="font-size:12px;font-weight:700"><input type="checkbox" '+(sw.on?'checked':'')+' onchange="sw.on=this.checked;localStorage.setItem(\'fa_sw\',JSON.stringify(sw));vWissen()"> ⌚ Smartwatch koppeln (Schlaf & Stress)</label>';
  if(sw.on) h+='<div style="font-size:12px;margin-top:5px">😴 Schlaf: <b>'+sw.s+'h</b> • ⚡ Stress: <b>'+sw.st+'/100</b> <button class="btn" style="padding:2px 6px" onclick="sw.s=Number(prompt(\'Schlaf:\',sw.s))||sw.s;sw.st=Number(prompt(\'Stress:\',sw.st))||sw.st;localStorage.setItem(\'fa_sw\',JSON.stringify(sw));vWissen()">✎</button><br><small style="color:#b45309">💡 '+(sw.s<6.5||sw.st>40?'Proteinreich essen & 15 Min. Reizpause!':'Gute Regeneration – ideal für Omega-3-Mahlzeit.')+'</small></div>';
  h+='</div><div style="display:flex;gap:6px;margin-bottom:8px"><button class="btn" style="background:'+(tab==='adhs'?'#ea8c1e':'#94a3b8')+'" onclick="vWissen(\'\',\'adhs\')">🧠 ADHS-Tipps</button><button class="btn" style="background:'+(tab==='eltern'?'#2e6f40':'#94a3b8')+'" onclick="vWissen(\'\',\'eltern\')">👨‍👩‍👧 Elternratgeber</button></div>';
  h+='<input oninput="vWissen(this.value,\''+tab+'\')" value="'+q+'" placeholder="🔍 Im '+ (tab==='eltern'?'Elternratgeber':'ADHS-Ratgeber') +' suchen..." style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:8px">';
  h+=res.map(x=>'<div class="ev"><b>'+x.k+':</b> '+x.v+'</div>').join('');
  h+='<div style="background:#fff;border:1px solid #e6dec8;padding:10px;border-radius:12px;margin-top:10px"><b>🍳 Rezepte (Migros, Coop & Betty Bossi)</b><div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap"><input id="rzQ" placeholder="Zutat/Gericht..." style="flex:1;padding:6px;border:1px solid #cbd5e1;border-radius:8px"><button class="btn" style="background:#ff6600" onclick="window.open(\''+mUrl+'\'+encodeURIComponent(rzQ.value||\'schnell\'),\'_blank\')">🟠 Migusto ↗</button><button class="btn" style="background:#e11d48" onclick="window.open(\''+cUrl+'\'+encodeURIComponent(rzQ.value||\'schnell\'),\'_blank\')">🔴 FOOBY ↗</button><button class="btn" style="background:#d97706" onclick="window.open(\''+bUrl+'\'+encodeURIComponent(rzQ.value||\'schnell\'),\'_blank\')">🟡 Betty Bossi ↗</button></div></div></div>';
  document.getElementById('view').innerHTML=h;
};

setInterval(() => {
  const nav = document.querySelector('.nav');
  if(!nav) return;
  if(!document.getElementById('klBtn')){
    const b1 = document.createElement('button'); b1.id='klBtn'; b1.textContent='🏫 Klapp'; b1.onclick=openKlappBox; nav.appendChild(b1);
  }
  if(!document.getElementById('nwBtn')){
    const b2 = document.createElement('button'); b2.id='nwBtn'; b2.textContent='📰 News'; b2.onclick=vNewsBox; nav.appendChild(b2);
  }
}, 800);

window.openKlappBox = function(){
  const uKlapp = ['https:/', 'app.klapp.mobi'].join('/');
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:410px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>🏫 Klapp Schule & Kalender-Import</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
    '<a href="'+uKlapp+'" target="_blank" class="btn" style="display:block;text-align:center;background:#0284c7;padding:10px;margin-bottom:10px;text-decoration:none">🔗 1. Klapp öffnen & Kalender (.ics) laden ↗</a>' +
    '<div style="background:#faf3dd;border:2px dashed #16a34a;padding:12px;border-radius:12px;margin-bottom:10px"><b style="font-size:12px">📥 2. Klapp-Datei (.ics) automatisch in Kalender eintragen:</b><br><input type="file" accept=".ics,text/calendar" onchange="importKlappFile(this)" style="margin-top:8px;font-size:12px"></div>' +
    '<button class="btn" style="width:100%;background:#94a3b8" onclick="modal.style.display=\'none\'">Schliessen</button></div>';
};

window.importKlappFile = async function(inp){
  if(!inp.files[0]) return;
  const txt = await inp.files[0].text();
  const evsRaw = txt.split('BEGIN:VEVENT').slice(1);
  let cnt = 0;
  evsRaw.forEach((b, i) => {
    const sum = (b.match(/SUMMARY:(.*)/) || [])[1] || 'Schul-Termin';
    const dt = (b.match(/DTSTART[^:]*:(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/) || []);
    if(dt.length >= 4){
      const dObj = new Date(Number(dt[1]), Number(dt[2])-1, Number(dt[3]), 12);
      const dayIdx = (dObj.getDay() + 6) % 7;
      const s = dt[4] ? dt[4]+':'+dt[5] : '08:00';
      const e = dt[4] ? String(Math.min(Number(dt[4])+2,22)).padStart(2,'0')+':'+dt[5] : '12:00';
      evs.push({id:Date.now()+i, d:dayIdx, s, e, t:'🏫 '+sum.trim(), c:'#dcfce7', b:'#16a34a'});
      cnt++;
    }
  });
  save(); document.getElementById('modal').style.display='none';
  alert('✅ ' + cnt + ' Klapp-Termine automatisch in den Kalender eingetragen!');
  vCal();
};

let merkNews = JSON.parse(localStorage.getItem('fa_news_v1')) || ['Bern/Wabern: Gurten-Familienprogramm am Wochenende prüfen'];
window.vNewsBox = function(){
  const uRon = ['https:/', 'www.ronorp.net', 'bern'].join('/');
  const uWat = ['https:/', 'www.watson.ch'].join('/');
  let h = '<div class="box" style="max-width:700px;margin:0 auto"><h3>📰 Ron Orp Bern & Watson Nachrichten</h3><br>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">';
  h += '<a href="'+uRon+'" target="_blank" style="background:#0f172a;color:#fff;padding:16px;border-radius:16px;text-decoration:none;display:block"><b style="font-size:15px;color:#fbbf24">🏙️ Ron Orp Bern ↗</b><div style="font-size:12px;margin-top:4px;opacity:.9">Stadtleben, Geheimtipps & Familien-Events für Bern & Wabern</div></a>';
  h += '<a href="'+uWat+'" target="_blank" style="background:#e11d48;color:#fff;padding:16px;border-radius:16px;text-decoration:none;display:block"><b style="font-size:15px">🇨🇭 Watson News ↗</b><div style="font-size:12px;margin-top:4px;opacity:.9">Aktuelle Schweizer Nachrichten, Sport, Wissen & Leben</div></a></div>';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b>📌 Gespeicherte Tipps & Artikel-Ideen</b><button class="btn" onclick="let t=prompt(\'Tipp / Event merken:\');if(t){merkNews.unshift(t);localStorage.setItem(\'fa_news_v1\',JSON.stringify(merkNews));vNewsBox()}">+ Merken</button></div>';
  h += merkNews.map((x,i)=>'<div class="ev" style="display:flex;justify-content:space-between"><span>'+x+'</span><button onclick="merkNews.splice('+i+',1);localStorage.setItem(\'fa_news_v1\',JSON.stringify(merkNews));vNewsBox()" style="border:none;background:none;cursor:pointer">✓</button></div>').join('') + '</div>';
  document.getElementById('view').innerHTML = h;
};
