const wBtn = document.querySelector('button[onclick="vWetter()"]');
if(wBtn) wBtn.innerHTML = '🌤️ Wabern (3084)';

window.vWetter = async function(){
  const v = document.getElementById('view');
  v.innerHTML = '<div class="box" style="text-align:center;padding:30px"><h3>🌤️ Lade Live-Wetter für 3084 Wabern...</h3></div>';
  try {
    const u = 'https://' + ['api.open-meteo','com'].join('.') + '/v1/forecast?latitude=46.929&longitude=7.448&current=temperature_2m,apparent_temperature,precipitation,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FZurich';
    const d = await (await fetch(u)).json();
    const t = Math.round(d.current.temperature_2m), gef = Math.round(d.current.apparent_temperature), w = Math.round(d.current.wind_speed_10m), reg = d.current.precipitation > 0;
    const maxP = Math.max(...d.hourly.precipitation_probability.slice(7, 20));
    if(wBtn) wBtn.innerHTML = (reg?'🌧️':'🌤️') + ' Wabern ' + t + '°C';
    let kl = t<=4 ? ['🧥 Winterjacke','🧣 Mütze & Schal','👢 Gefütterte Stiefel','🧶 Warmer Pullover'] : (t<=13 ? ['🧥 Übergangsjacke','🧶 Langarmshirt','👟 Halbschuhe'] : ['👕 T-Shirt','👟 Sneakers']);
    if(reg || maxP>=40) kl.push('☔ Regenjacke & Regenhose');
    const bars = [7,10,13,16,19].map(h => { const val=Math.round(d.hourly.temperature_2m[h]), pr=d.hourly.precipitation_probability[h]; return '<div style="text-align:center"><b>'+val+'°</b><div style="width:24px;height:'+Math.max((val+10)*3,18)+'px;background:#ea8c1e;border-radius:6px;margin:4px auto"></div><small style="color:#0284c7">💧'+pr+'%</small><br><small>'+String(h).padStart(2,'0')+':00</small></div>'; }).join('');
    const days = [0,1,2,3,4].map(i => { const dt=new Date(d.daily.time[i]); return '<div style="background:#faf3dd;padding:8px;border-radius:10px;text-align:center"><b style="font-size:11px">'+(i===0?'Heute':['So','Mo','Di','Mi','Do','Fr','Sa'][dt.getDay()]+' '+dt.getDate()+'.')+'</b><div style="font-size:12px;margin:3px 0"><b>'+Math.round(d.daily.temperature_2m_max[i])+'°</b>/'+Math.round(d.daily.temperature_2m_min[i])+'°</div><small style="color:#0284c7">💧'+d.daily.precipitation_probability_max[i]+'%</small></div>'; }).join('');
    const rad = 'https://' + ['www.meteoschweiz.admin','ch'].join('.') + '/service-und-publikationen/applikationen/niederschlag.html';
    v.innerHTML = '<div class="box" style="max-width:720px;margin:0 auto"><div style="background:#ea8c1e;color:#fff;padding:16px;border-radius:16px;display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div><small>📍 3084 Wabern • Live-Wetter</small><h2 style="font-size:30px">'+t+'°C '+(reg?'🌧️':'⛅')+'</h2><small>Gefühlt '+gef+'°C • 💨 '+w+' km/h • Regen: '+maxP+'%</small></div><a href="'+rad+'" target="_blank" style="background:#fff;color:#b45309;padding:8px 12px;border-radius:10px;text-decoration:none;font-weight:700;font-size:12px">🛰️ Radar ↗</a></div><div style="background:#faf3dd;padding:12px;border-radius:12px;margin-bottom:12px"><b>👧 Kleider-Check Tochter:</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px">'+kl.map(x=>'<label style="font-size:12px"><input type="checkbox"> '+x+'</label>').join('')+'</div></div><div style="display:flex;justify-content:space-around;align-items:flex-end;height:120px;margin-bottom:12px">'+bars+'</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">'+days+'</div></div>';
  } catch(e){ v.innerHTML = '<div class="box"><h3>🌤️ 3084 Wabern</h3><br><div class="ev">Offline: Bitte Internet prüfen.</div></div>'; }
};
