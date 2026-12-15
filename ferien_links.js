let myLinks = JSON.parse(localStorage.getItem('fa_mylinks_v2')) || [
  {id:1, n:'🎪 Fäger Bern (Ferien & Freizeit)', u:['https:/','faeger.ch'].join('/')},
  {id:2, n:'🏫 Gemeinde Köniz / Wabern', u:['https:/','www.koeniz.ch'].join('/')}
];
let selOrt = localStorage.getItem('fa_ort_v1') || '3084 Wabern / Köniz';
function saveLinks2(){ localStorage.setItem('fa_mylinks_v2', JSON.stringify(myLinks)); }

const ferienDB = {
  '3084 Wabern / Köniz': [
    {t:'🎄 Weihnachtsferien (Köniz/Wabern)', dates:'19.12.2026 – 03.01.2027'},
    {t:'⛷️ Sportferien (Köniz/Wabern)', dates:'06.02.2027 – 14.02.2027'},
    {t:'🌷 Frühlingsferien (Köniz/Wabern)', dates:'10.04.2027 – 25.04.2027'},
    {t:'☀️ Sommerferien (Köniz/Wabern)', dates:'03.07.2027 – 08.08.2027'},
    {t:'🍂 Herbstferien (Köniz/Wabern)', dates:'25.09.2027 – 17.10.2027'}
  ],
  'Stadt Bern': [
    {t:'🎄 Weihnachtsferien (Stadt Bern)', dates:'19.12.2026 – 03.01.2027'},
    {t:'⛷️ Sportferien (Stadt Bern)', dates:'13.02.2027 – 21.02.2027'},
    {t:'🌷 Frühlingsferien (Stadt Bern)', dates:'10.04.2027 – 25.04.2027'},
    {t:'☀️ Sommerferien (Stadt Bern)', dates:'03.07.2027 – 08.08.2027'},
    {t:'🍂 Herbstferien (Stadt Bern)', dates:'25.09.2027 – 17.10.2027'}
  ],
  'Ostermundigen / Muri / Belp': [
    {t:'🎄 Weihnachtsferien (Region Bern)', dates:'19.12.2026 – 03.01.2027'},
    {t:'⛷️ Sportferien (Region Bern)', dates:'06.02.2027 – 14.02.2027'},
    {t:'🌷 Frühlingsferien (Region Bern)', dates:'10.04.2027 – 25.04.2027'},
    {t:'☀️ Sommerferien (Region Bern)', dates:'03.07.2027 – 08.08.2027'},
    {t:'🍂 Herbstferien (Region Bern)', dates:'25.09.2027 – 17.10.2027'}
  ]
};

setInterval(() => {
  const m = document.getElementById('augM') || document.querySelector('.nav');
  if(m && !document.getElementById('flBtn')){
    const b = document.createElement('button'); b.id = 'flBtn'; b.textContent = '🌴 Ferien & Links';
    b.onclick = () => { const d = document.getElementById('augD'); if(d) d.style.display='none'; vFerienLinks(); };
    m.appendChild(b);
  }
}, 800);

window.vFerienLinks = function(){
  const orte = Object.keys(ferienDB);
  let h = '<div class="box" style="max-width:700px;margin:0 auto">';
  h += '<div style="background:#dcfce7;border:1px solid #16a34a;padding:14px;border-radius:16px;margin-bottom:14px">';
  h += '<h3>🌴 Ortsgebundene Schulferien automatisch einfügen</h3><div style="display:flex;gap:8px;margin:8px 0;flex-wrap:wrap">';
  h += '<select onchange="selOrt=this.value;localStorage.setItem(\'fa_ort_v1\',selOrt);vFerienLinks()" style="flex:1;padding:8px;border-radius:10px;border:1px solid #16a34a;font-weight:700">' + orte.map(o=>'<option'+(o===selOrt?' selected':'')+'>'+o+'</option>').join('') + '</select>';
  h += '<button class="btn" style="background:#16a34a" onclick="autoInsertFerien()">⚡ Ferien in Kalender eintragen</button></div>';
  h += ferienDB[selOrt].map(f=>'<div style="font-size:12px;padding:4px 0;border-top:1px solid rgba(22,163,74,.15)"><b>'+f.t+':</b> '+f.dates+'</div>').join('') + '</div>';

  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>🔗 Eigene Links (Fäger & Seiten)</h3><button class="btn" onclick="openAddLink2()">+ Link hinzufügen</button></div>';
  myLinks.forEach((x, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;padding:11px;margin-bottom:8px;background:#f0f9ff;border-color:#0284c7">';
    h += '<a href="'+x.u+'" target="_blank" style="text-decoration:none;color:#0f172a;font-weight:800;font-size:13px;flex:1">'+x.n+' ↗<div style="font-size:11px;font-weight:400;color:#0284c7">'+x.u+'</div></a>';
    h += '<button class="btn" style="background:#e11d48;padding:5px 9px" onclick="myLinks.splice('+i+',1);saveLinks2();vFerienLinks()">🗑️ Wegnehmen</button></div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
};

window.autoInsertFerien = function(){
  const list = ferienDB[selOrt] || [];
  list.forEach((f, idx) => {
    evs.push({id:Date.now()+idx, d:idx%5, s:'08:00', e:'17:00', t:f.t+' ('+f.dates+')', c:'#dcfce7', b:'#16a34a'});
  });
  save(); alert('✅ ' + list.length + ' Schulferien-Blöcke für ' + selOrt + ' automatisch in den Kalender eingefügt!'); vCal();
};

window.openAddLink2 = function(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:400px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>🔗 Link manuell hinzufügen</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div><input id="l2N" placeholder="Name (z.B. Fäger, Sportverein)..." style="width:100%;padding:8px;margin-bottom:8px"><input id="l2U" placeholder="Adresse (z.B. faeger.ch)..." style="width:100%;padding:8px;margin-bottom:12px"><div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="if(l2N.value&&l2U.value){let u=l2U.value.trim();if(!u.startsWith(\'http\'))u=\'https://\'+u;myLinks.push({id:Date.now(),n:l2N.value.trim(),u});saveLinks2();modal.style.display=\'none\';vFerienLinks()}">✓ Hinzufügen</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button></div></div>';
};
