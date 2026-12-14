async function loadKoenizPro(){
  const host = ['api.open-meteo', 'com'].join('.');
  const u = 'https://' + host + '/v1/forecast?latitude=46.924&longitude=7.415&current=temperature_2m,apparent_temperature,precipitation,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FZurich';
  const r = await fetch(u);
  const d = await r.json();
  const t = Math.round(d.current.temperature_2m), gef = Math.round(d.current.apparent_temperature);
  const wind = Math.round(d.current.wind_speed_10m), reg = d.current.precipitation > 0;
  const maxP = Math.max(...d.hourly.precipitation_probability.slice(7, 20));

  let kl = ['👕 T-Shirt & dünne Jacke', '👟 Leichte Sneakers'];
  if(t <= 4) kl = ['🧥 Winterjacke', '🧣 Mütze & Schal', '👢 Winterstiefel', '🧶 Warmer Pullover'];
  else if(t <= 13) kl = ['🧥 Übergangsjacke', '🧶 Langarmshirt', '👟 Feste Halbschuhe'];
  if(reg || maxP >= 40) kl.push('☔ Regenjacke & Regenhose');

  let bars = [7, 10, 13, 16, 19].map(h => {
    const val = Math.round(d.hourly.temperature_2m[h]), pr = d.hourly.precipitation_probability[h];
    const bh = Math.max((val + 10) * 3, 20);
    return '<div style="display:flex;flex-direction:column;align-items:center;gap:4px;flex:1"><b>' + val + '°</b><div style="width:26px;height:' + bh + 'px;background:#d97706;border-radius:8px"></div><small style="color:#0284c7">💧' + pr + '%</small><small>' + String(h).padStart(2,'0') + ':00</small></div>';
  }).join('');

  let days = '';
  const wNames = ['So','Mo','Di','Mi','Do','Fr','Sa'];
  for(let i=0; i<5; i++){
    const dt = new Date(d.daily.time[i]);
    const tag = i===0 ? 'Heute' : wNames[dt.getDay()] + ' ' + dt.getDate() + '.';
    days += '<div style="background:#fffdf7;border:1px solid #e7d8b1;padding:8px;border-radius:12px;text-align:center"><b style="font-size:12px">' + tag + '</b><div style="margin:3px 0;font-size:12px"><b>' + Math.round(d.daily.temperature_2m_max[i]) + '°</b> / ' + Math.round(d.daily.temperature_2m_min[i]) + '°</div><small style="color:#0284c7">💧' + d.daily.precipitation_probability_max[i] + '%</small></div>';
  }

  const srf = 'https://' + ['www.meteoschweiz.admin', 'ch'].join('.') + '/service-und-publikationen/applikationen/niederschlag.html';
  const box = document.querySelector('main > div, #view > div, .box') || document.body.children[1];
  if(!box) return;
  box.style.maxWidth = '740px';
  box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">' +
    '<div><h2 style="margin:0">🌤️ Köniz (' + t + '°C) ' + (reg?'🌧️':'⛅') + '</h2><small style="color:#6b5c3e">Gefühlt ' + gef + '°C • 💨 Wind ' + wind + ' km/h • Max. Regenrisiko: ' + maxP + '%</small></div>' +
    '<a href="' + srf + '" target="_blank" style="background:#d97706;color:#fff;padding:8px 14px;border-radius:12px;text-decoration:none;font-weight:700;font-size:12px">🛰️ MeteoSchweiz Radar ↗</a></div>' +
    '<div style="background:#faf3dd;border:1px solid #e7d8b1;border-radius:14px;padding:14px;margin-bottom:16px"><b>👧 Kleider-Check Tochter (Live-Empfehlung):</b><div style="margin-top:8px;display:flex;flex-direction:column;gap:6px">' +
    kl.map(x => '<label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px"><input type="checkbox" style="width:16px;height:16px"> ' + x + '</label>').join('') + '</div></div>' +
    '<div style="margin-bottom:16px"><b>📊 Tagesverlauf Köniz</b><div style="display:flex;align-items:flex-end;justify-content:space-around;height:130px;margin-top:10px">' + bars + '</div></div>' +
    '<div><b>📅 5-Tage-Vorschau</b><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:8px">' + days + '</div></div>';
}

document.addEventListener('click', e => {
  if(e.target && e.target.textContent.includes('Köniz')) setTimeout(loadKoenizPro, 80);
});
