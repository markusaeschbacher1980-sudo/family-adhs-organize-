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
