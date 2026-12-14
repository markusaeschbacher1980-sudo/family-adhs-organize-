window.vWetter = async function(){
  const v = document.getElementById('view');
  v.innerHTML = '<div class="box" style="max-width:700px;margin:0 auto;text-align:center;padding:30px"><h3>🌤️ Lade Live-Wetter für Köniz...</h3></div>';
  try {
    const host = ['api.open-meteo', 'com'].join('.');
    const u = 'https://' + host + '/v1/forecast?latitude=46.924&longitude=7.415&current=temperature_2m,apparent_temperature,precipitation,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FZurich';
    const d = await (await fetch(u)).json();
    const t = Math.round(d.current.temperature_2m), gef = Math.round(d.current.apparent_temperature);
    const wind = Math.round(d.current.wind_speed_10m), reg = d.current.precipitation > 0;
    const maxP = Math.max(...d.hourly.precipitation_probability.slice(7, 20));

    let kl = ['👕 T-Shirt & dünne Jacke', '👟 Leichte Sneakers'];
    if(t <= 4) kl = ['🧥 Dicke Winterjacke', '🧣 Mütze & Schal', '👢 Gefütterte Stiefel', '🧶 Warmer Pullover'];
    else if(t <= 13) kl = ['🧥 Übergangsjacke', '🧶 Langarmshirt', '👟 Feste Halbschuhe'];
    if(reg || maxP >= 40) kl.push('☔ Regenjacke & Regenhose');

    const wBtn = document.querySelector('button[onclick="vWetter()"]');
    if(wBtn) wBtn.innerHTML = (reg?'🌧️':'🌤️') + ' Köniz ' + t + '°C';

    const bars = [7, 10, 13, 16, 19].map(h => {
      const val = Math.round(d.hourly.temperature_2m[h]), pr = d.hourly.precipitation_probability[h];
      const bh = Math.max((val + 10) * 3, 20);
      return '<div style="display:flex;flex-direction:column;align-items:center;gap:4px;flex:1"><b>' + val + '°</b><div style="width:26px;height:' + bh + 'px;background:#ea8c1e;border-radius:8px"></div><small style="color:#0284c7">💧' + pr + '%</small><small>' + String(h).padStart(2,'0') + ':00</small></div>';
    }).join('');

    let days = '';
    const wNames = ['So','Mo','Di','Mi','Do','Fr','Sa'];
    for(let i=0; i<5; i++){
      const dt = new Date(d.daily.time[i]);
      const tag = i===0 ? 'Heute' : wNames[dt.getDay()] + ' ' + dt.getDate() + '.';
      days += '<div style="background:#faf3dd;border:1px solid #e7d8b1;padding:8px;border-radius:12px;text-align:center"><b style="font-size:12px">' + tag + '</b><div style="margin:3px 0;font-size:12px"><b>' + Math.round(d.daily.temperature_2m_max[i]) + '°</b> / ' + Math.round(d.daily.temperature_2m_min[i]) + '°</div><small style="color:#0284c7">💧' + d.daily.precipitation_probability_max[i] + '%</small></div>';
    }

    const radar = 'https://' + ['www.meteoschweiz.admin', 'ch'].join('.') + '/service-und-publikationen/applikationen/niederschlag.html';
    v.innerHTML = '<div class="box" style="max-width:720px;margin:0 auto">' +
      '<div style="background:linear-gradient(135deg,#ea8c1e,#f59e0b);color:#fff;padding:18px;border-radius:18px;display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">' +
        '<div><small>📍 Köniz (3098) • Live-Wetter</small><h2 style="font-size:32px;margin:2px 0">' + t + '°C ' + (reg?'🌧️':'⛅') + '</h2><small>Gefühlt ' + gef + '°C • 💨 ' + wind + ' km/h • Regenrisiko: ' + maxP + '%</small></div>' +
        '<a href="' + radar + '" target="_blank" style="background:#fff;color:#b45309;padding:8px 12px;border-radius:12px;text-decoration:none;font-weight:700;font-size:12px">🛰️ MeteoSchweiz Radar ↗</a></div>' +
      '<div style="background:#faf3dd;border:1px solid #e7d8b1;border-radius:14px;padding:12px;margin-bottom:14px"><b>👧 Kleider-Check Tochter:</b><div style="margin-top:6px;display:grid;grid-template-columns:1fr 1fr;gap:6px">' +
        kl.map(x => '<label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600"><input type="checkbox"> ' + x + '</label>').join('') + '</div></div>' +
      '<div style="margin-bottom:14px"><b>📊 Tagesverlauf Köniz</b><div style="display:flex;align-items:flex-end;justify-content:space-around;height:125px;margin-top:8px">' + bars + '</div></div>' +
      '<div><b>📅 5-Tage-Vorschau</b><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:6px">' + days + '</div></div></div>';
  } catch(e){ v.innerHTML = '<div class="box"><h3>🌤️ Köniz</h3><br><div class="ev">Offline: Keine Internetverbindung.</div></div>'; }
};
