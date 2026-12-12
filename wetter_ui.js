let wMode = 'dry';

window.vWetter = function(mode = wMode){
  wMode = mode;
  const cfg = {
    dry: {t: 3, feel: 0, ic: '⛅', txt: 'Teilweise bewölkt, trocken', wind: '9 km/h', hum: '74%', items: ['🧥 Gefütterte Winterjacke','🧣 Mütze & Schal','🧤 Warme Handschuhe','👢 Winterstiefel']},
    rain: {t: 4, feel: 1, ic: '🌧️', txt: 'Nieselregen & nasskalt', wind: '18 km/h', hum: '91%', items: ['🧥 Wasserdichte Winterjacke','☔ Regenhose einpacken','🧣 Mütze & Schal','👢 Wasserdichte Stiefel']},
    snow: {t: -1, feel: -5, ic: '❄️', txt: 'Leichter Schneefall in Köniz', wind: '12 km/h', hum: '88%', items: ['🧥 Skijacke / Schneeanzug','🧤 Wasserfeste Handschuhe','🧣 Warme Mütze & Schal','👢 Gefütterte Schneestiefel']}
  };
  const c = cfg[mode] || cfg.dry;
  const hrs = [
    {h:'07:00', v:c.t-2, p:mode==='dry'?10:70, ic:mode==='snow'?'❄️':'🌙'},
    {h:'10:00', v:c.t, p:mode==='dry'?15:80, ic:c.ic},
    {h:'13:00', v:c.t+2, p:mode==='dry'?10:60, ic:mode==='dry'?'☀️':c.ic},
    {h:'16:00', v:c.t, p:mode==='dry'?15:50, ic:c.ic},
    {h:'19:00', v:c.t-2, p:mode==='dry'?10:40, ic:'🌙'}
  ];
  const days = [
    {d:'Sa 12.12.', ic:c.ic, lo:c.t-3, hi:c.t+2, tip:'Wochenend-Ausflug planen'},
    {d:'So 13.12.', ic:'⛅', lo:-1, hi:4, tip:'Trocken, ideal für draussen'},
    {d:'Mo 14.12.', ic:'🌫️', lo:-2, hi:2, tip:'Hochnebel, warm anziehen'},
    {d:'Di 15.12.', ic:'☀️', lo:-1, hi:5, tip:'Sonnig & klar'}
  ];

  let h = '<div class="box" style="max-width:780px;margin:0 auto">';
  h += '<h3>🌤️ Wetter & Kleider-Zentrale Köniz</h3><br>';

  h += '<div style="background:linear-gradient(135deg,#d97706,#f59e0b);color:#fff;padding:20px;border-radius:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px">';
  h += '<div><small style="opacity:.95">📍 Köniz BE • Sa, 12. Dez 2026</small><h2 style="font-size:38px;margin:4px 0">' + c.t + '°C ' + c.ic + '</h2><div style="font-size:13px;font-weight:700">' + c.txt + '</div><div style="font-size:11px;margin-top:4px;opacity:.9">Gefühlt ' + c.feel + '°C • 💨 ' + c.wind + ' • 💧 ' + c.hum + ' • 🌅 08:11 – 16:40</div></div>';
  h += '<div style="display:flex;flex-direction:column;gap:6px"><div style="display:flex;gap:5px"><button class="btn" style="background:'+(mode==='dry'?'#fff':'rgba(255,255,255,.25)')+';color:'+(mode==='dry'?'#b45309':'#fff')+'" onclick="vWetter(\'dry\')">⛅ Trocken</button><button class="btn" style="background:'+(mode==='rain'?'#fff':'rgba(255,255,255,.25)')+';color:'+(mode==='rain'?'#b45309':'#fff')+'" onclick="vWetter(\'rain\')">🌧️ Regen</button><button class="btn" style="background:'+(mode==='snow'?'#fff':'rgba(255,255,255,.25)')+';color:'+(mode==='snow'?'#b45309':'#fff')+'" onclick="vWetter(\'snow\')">❄️ Schnee</button></div>';
  h += '<button class="btn" style="background:#fff;color:#b45309" onclick="openExt(\'www.meteoschweiz.admin.ch/service-und-publikationen/applikationen/niederschlag.html\')">🛰️ MeteoSchweiz Niederschlagsradar ↗</button></div></div>';

  h += '<div style="background:#faf3dd;border:1px solid #e7d8b1;border-radius:16px;padding:14px;margin-bottom:16px"><b>👧 Kleider-Checkliste für unsere Tochter (morgens abhaken)</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">';
  h += c.items.map(x => '<label style="background:#fff;border:1px solid #e7d8b1;padding:10px 12px;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:8px"><input type="checkbox" style="width:17px;height:17px"> ' + x + '</label>').join('');
  h += '</div></div>';

  h += '<b>📊 Tagesverlauf Köniz</b><div style="display:flex;align-items:flex-end;justify-content:space-around;height:135px;background:#faf3dd;padding:14px;border-radius:16px;margin:8px 0 16px">';
  h += hrs.map(x => '<div style="text-align:center;flex:1"><div style="font-size:16px">'+x.ic+'</div><b>'+x.v+'°</b><div style="width:28px;height:'+Math.max((x.v+8)*4,22)+'px;background:linear-gradient(180deg,#d97706,#facc15);border-radius:10px;margin:4px auto"></div><small style="color:#b45309;font-weight:700">💧'+x.p+'%</small><br><small style="color:#6b5c3e">'+x.h+'</small></div>').join('');
  h += '</div>';

  h += '<b>📅 4-Tage-Vorschau Köniz & Bern</b><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px">';
  h += days.map(d => '<div class="ev" style="display:block;text-align:center;padding:12px"><b>'+d.d+'</b><div style="font-size:24px;margin:6px 0">'+d.ic+'</div><div style="font-weight:800">'+d.lo+'° / '+d.hi+'°</div><small style="color:#6b5c3e;display:block;margin-top:4px">'+d.tip+'</small></div>').join('');
  h += '</div></div>';
  document.getElementById('view').innerHTML = h;
};
