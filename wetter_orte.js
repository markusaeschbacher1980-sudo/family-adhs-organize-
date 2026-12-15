let wOrte = JSON.parse(localStorage.getItem('fa_worte_v1')) || [
  {name:'3084 Wabern', lat:46.929, lon:7.448},
  {name:'Bern', lat:46.948, lon:7.447}
];
let actWIdx = Number(localStorage.getItem('fa_widx_v1')) || 0;
function saveWOrte(){ localStorage.setItem('fa_worte_v1', JSON.stringify(wOrte)); localStorage.setItem('fa_widx_v1', String(actWIdx)); }

window.addWetterOrt = async function(){
  const q = prompt('Ort oder PLZ eingeben (z.B. Thun, Grindelwald, Zürich):');
  if(!q || !q.trim()) return;
  const gHost = ['geocoding-api','open-meteo','com'].join('.');
  const res = await (await fetch('https://' + gHost + '/v1/search?name=' + encodeURIComponent(q.trim()) + '&count=1&language=de')).json();
  if(!res.results || !res.results.length){ alert('❌ Ort nicht gefunden.'); return; }
  const r = res.results[0];
  wOrte.push({name: r.name, lat: r.latitude, lon: r.longitude});
  actWIdx = wOrte.length - 1; saveWOrte(); vWetter();
};
window.vWetter = async function(){
  if(actWIdx >= wOrte.length) actWIdx = 0;
  const ort = wOrte[actWIdx], v = document.getElementById('view');
  v.innerHTML = '<div class="box" style="text-align:center;padding:30px"><h3>🌤️ Lade '+ort.name+'...</h3></div>';
  const h = ['api','open-meteo','com'].join('.');
  const p = '/v1/forecast?latitude='+ort.lat+'&longitude='+ort.lon+'&current=temperature_2m,apparent_temperature,precipitation,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FZurich';
  const d = await (await fetch('https://' + h + p)).json();
  const t = Math.round(d.current.temperature_2m), gef = Math.round(d.current.apparent_temperature), w = Math.round(d.current.wind_speed_10m), reg = d.current.precipitation > 0;
  const maxP = Math.max(...d.hourly.precipitation_probability.slice(7, 20));
  let kl = t <= 4 ? ['🧥 Winterjacke', '🧣 Mütze & Schal', '👢 Stiefel'] : ['🧥 Übergangsjacke', '🧶 Langarmshirt', '👟 Halbschuhe'];
  if(reg || maxP >= 40) kl.push('☔ Regenjacke');
  const bars = [7,10,13,16,19].map(hr => '<div style="text-align:center"><b>'+Math.round(d.hourly.temperature_2m[hr])+'°</b><div style="width:22px;height:'+Math.max((Math.round(d.hourly.temperature_2m[hr])+10)*3,18)+'px;background:#4f46e5;border-radius:6px;margin:4px auto"></div><small style="color:#0284c7">💧'+d.hourly.precipitation_probability[hr]+'%</small><br><small>'+String(hr).padStart(2,'0')+':00</small></div>').join('');
  const days = [0,1,2,3,4].map(i => '<div style="background:#f8fafc;border:1px solid #e2e8f0;padding:8px;border-radius:10px;text-align:center"><b style="font-size:11px">'+(i===0?'Heute':['So','Mo','Di','Mi','Do','Fr','Sa'][new Date(d.daily.time[i]).getDay()]+' '+new Date(d.daily.time[i]).getDate()+'.')+'</b><div style="font-size:12px;margin:3px 0"><b>'+Math.round(d.daily.temperature_2m_max[i])+'°</b>/'+Math.round(d.daily.temperature_2m_min[i])+'°</div><small style="color:#0284c7">💧'+d.daily.precipitation_probability_max[i]+'%</small></div>').join('');
  let tabs = '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' + wOrte.map((o, idx) => '<button class="btn" style="background:'+(idx===actWIdx?'#4f46e5':'#f1f5f9')+';color:'+(idx===actWIdx?'#fff':'#0f172a')+';padding:6px 10px" onclick="actWIdx='+idx+';saveWOrte();vWetter()">📍 '+o.name+'</button>').join('') + '<button class="btn" style="background:#16a34a;padding:6px 10px" onclick="addWetterOrt()">+ Ort</button>' + (wOrte.length>1?'<button class="btn" style="background:#e11d48;padding:6px 9px" onclick="wOrte.splice('+actWIdx+',1);actWIdx=0;saveWOrte();vWetter()">🗑️</button>':'') + '</div>';
  v.innerHTML = '<div class="box" style="max-width:720px;margin:0 auto">' + tabs + '<div style="background:#0f172a;color:#fff;padding:16px;border-radius:16px;margin-bottom:12px"><small>📍 '+ort.name+'</small><h2 style="font-size:30px">'+t+'°C '+(reg?'🌧️':'⛅')+'</h2><small>Gefühlt '+gef+'°C • 💨 '+w+' km/h • Regen: '+maxP+'%</small></div><div style="background:#f8fafc;border:1px solid #e2e8f0;padding:12px;border-radius:12px;margin-bottom:12px"><b>👧 Kleider-Check:</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px">'+kl.map(x=>'<label style="font-size:12px"><input type="checkbox"> '+x+'</label>').join('')+'</div></div><div style="display:flex;justify-content:space-around;align-items:flex-end;height:120px;margin-bottom:12px">'+bars+'</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">'+days+'</div></div>';
};
