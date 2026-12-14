window.vWetter = async function(){
  const v = document.getElementById('view');
  v.innerHTML = '<div class="box" style="max-width:740px;margin:0 auto;text-align:center;padding:40px"><h3>🌤️ Lade Live-Wetterdaten für Köniz...</h3></div>';
  try {
    const p1 = 'https://open-meteo.com';
    const p2 = '?latitude=46.924&longitude=7.415';
    const p3 = '&current=temperature_2m,apparent_temperature,precipitation,wind_speed_10m';
    const p4 = '&hourly=temperature_2m,precipitation_probability';
    const p5 = '&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FZurich';
    const d = await (await fetch(p1 + p2 + p3 + p4 + p5)).json();

    const t = Math.round(d.current.temperature_2m), gef = Math.round(d.current.apparent_temperature);
    const wind = Math.round(d.current.wind_speed_10m), reg = d.current.precipitation > 0;
    const maxP = Math.max(...d.hourly.precipitation_probability.slice(7, 20));

    let kl = [];
    if(t <= 4) kl = ['🧥 Dicke Winterjacke', '🧣 Mütze, Schal & Handschuhe', '👢 Gefütterte Winterstiefel', '🧶 Warmer Pullover & Unterhemd'];
    else if(t <= 13) kl = ['🧥 Übergangsjacke', '🧶 Langarmshirt / Pullover', '👟 Feste Halbschuhe', '🧣 Dünnes Halstuch'];
    else if(t <= 20) kl = ['🧥 Leichte Jacke für morgens', '👕 T-Shirt (Zwiebellook)', '👟 Leichte Sneakers'];
    else kl = ['👕 Luftiges T-Shirt & kurze Hose', '🧢 Sonnenhut & Sonnencreme', '💧 Trinkflasche einpacken'];
    if(reg || maxP >= 40) kl.push('☔ Regenjacke & Regenhose einpacken!');
    if(wind >= 25) kl.push('💨 Winddichte Jacke (zügiger Wind)');

    const wBtn = document.querySelector('button[onclick="vWetter()"]');
    if(wBtn) wBtn.innerHTML = (reg?'🌧️':'🌤️') + ' Köniz ' + t + '°C';

    let bars = [7, 10, 13, 16, 19].map(h => {
      const val = Math.round(d.hourly.temperature_2m[h]), pr = d.hourly.precipitation_probability[h];
      const bh = Math.max((val + 10) * 3.2, 22);
      return '<div style="display:flex;flex-direction:column;align-items:center;gap:4px;flex:1">' +
        '<b style="font-size:12px">' + val + '°</b>' +
        '<div style="width:28px;height:' + bh + 'px;background:linear-gradient(180deg,#2e6f40,#68a67d);border-radius:10px"></div>' +
        '<small style="color:#0284c7;font-weight:700">💧' + pr + '%</small>' +
        '<small style="color:#5c665e;font-weight:700">' + String(h).padStart(2,'0') + ':00</small></div>';
    }).join('');

    let days = '';
    const wNames = ['So','Mo','Di','Mi','Do','Fr','Sa'];
    for(let i=0; i<5; i++){
      const dt = new Date(d.daily.time[i]);
      const tag = i===0 ? 'Heute' : wNames[dt.getDay()] + ' ' + dt.getDate() + '.';
      days += '<div style="background:#faf3dd;border:1px solid #e7d8b1;padding:10px;border-radius:14px;text-align:center">' +
        '<b style="font-size:12px">' + tag + '</b><div style="margin:4px 0;font-size:13px"><b>' + Math.round(d.daily.temperature_2m_max[i]) + '°</b> / ' + Math.round(d.daily.temperature_2m_min[i]) + '°</div>' +
        '<small style="color:#0284c7">💧 ' + d.daily.precipitation_probability_max[i] + '%</small></div>';
    }

    const radar = 'https://' + 'www.meteoschweiz.admin.ch/service-und-publikationen/applikationen/niederschlag.html';
    v.innerHTML = '<div class="box" style="max-width:740px;margin:0 auto">' +
      '<div style="background:linear-gradient(135deg,#2e6f40,#4c8c5e);color:#fff;padding:22px;border-radius:22px;display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:10px">' +
        '<div><small>📍 Köniz (3098) • Live-Wetter (Open-Meteo)</small><h2 style="font-size:36px;margin:4px 0">' + t + '°C ' + (reg?'🌧️':'⛅') + '</h2>' +
        '<small>Gefühlt wie ' + gef + '°C • 💨 Wind ' + wind + ' km/h • Max. Regenrisiko: ' + maxP + '%</small></div>' +
        '<div style="display:flex;gap:8px"><a href="' + radar + '" target="_blank" class="btn" style="background:#fff;color:#2e6f40;text-decoration:none">🛰️ MeteoSchweiz Radar ↗</a>' +
        '<button class="btn" style="background:rgba(255,255,255,0.2)" onclick="vCal()">← Kalender</button></div>' +
      '</div>' +
      '<div style="background:#faf3dd;border:1px solid #e7d8b1;border-radius:18px;padding:16px;margin-bottom:16px">' +
        '<h3 style="font-size:15px;margin-bottom:10px">👧 Kleider-Checkliste für eure Tochter</h3>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">' +
          kl.map(x => '<div style="background:#fffdf7;border-left:4px solid #2e6f40;padding:10px 12px;border-radius:12px;font-weight:700;font-size:13px">' + x + '</div>').join('') +
        '</div>' +
      '</div>' +
      '<div style="background:#fffdf7;border:1px solid #e2dacb;border-radius:18px;padding:16px;margin-bottom:16px">' +
        '<h3 style="font-size:15px;margin-bottom:14px">📊 Tagesverlauf Köniz (Temperatur & Regen)</h3>' +
        '<div style="display:flex;align-items:flex-end;justify-content:space-around;height:135px">' + bars + '</div>' +
      '</div>' +
      '<div><h3 style="font-size:15px;margin-bottom:10px">📅 5-Tage-Vorschau Köniz</h3>' +
        '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">' + days + '</div>' +
      '</div></div>';
  } catch(e) {
    v.innerHTML = '<div class="box" style="max-width:600px;margin:0 auto"><h3>🌤️ Wetter Köniz</h3><br><div class="ev">Offline-Modus: Bitte Internetverbindung prüfen.</div></div>';
  }
};
