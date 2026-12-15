let myLinks = JSON.parse(localStorage.getItem('fa_mylinks_v2')) || [
  {id:1, n:'🎪 Fäger Bern (Ferien & Freizeit)', u:['https:/','faeger.ch'].join('/')},
  {id:2, n:'🏫 Gemeinde Köniz / Wabern', u:['https:/','www.koeniz.ch'].join('/')}
];
let selOrt = localStorage.getItem('fa_ort_v1') || '3084 Wabern / Köniz';
function saveLinks2(){ localStorage.setItem('fa_mylinks_v2', JSON.stringify(myLinks)); }

const ferienDB = {
  '3084 Wabern / Köniz': [
    {t:'🎄 Weihnachtsferien (Köniz/Wabern)', s:'2026-12-19', e:'2027-01-03', txt:'19.12.2026 – 03.01.2027'},
    {t:'⛷️ Sportferien (Köniz/Wabern)', s:'2027-02-06', e:'2027-02-14', txt:'06.02.2027 – 14.02.2027'},
    {t:'🌷 Frühlingsferien (Köniz/Wabern)', s:'2027-04-10', e:'2027-04-25', txt:'10.04.2027 – 25.04.2027'},
    {t:'☀️ Sommerferien (Köniz/Wabern)', s:'2027-07-03', e:'2027-08-08', txt:'03.07.2027 – 08.08.2027'},
    {t:'🍂 Herbstferien (Köniz/Wabern)', s:'2027-09-25', e:'2027-10-17', txt:'25.09.2027 – 17.10.2027'}
  ],
  'Stadt Bern': [
    {t:'🎄 Weihnachtsferien (Stadt Bern)', s:'2026-12-19', e:'2027-01-03', txt:'19.12.2026 – 03.01.2027'},
    {t:'⛷️ Sportferien (Stadt Bern)', s:'2027-02-13', e:'2027-02-21', txt:'13.02.2027 – 21.02.2027'},
    {t:'🌷 Frühlingsferien (Stadt Bern)', s:'2027-04-10', e:'2027-04-25', txt:'10.04.2027 – 25.04.2027'},
    {t:'☀️ Sommerferien (Stadt Bern)', s:'2027-07-03', e:'2027-08-08', txt:'03.07.2027 – 08.08.2027'},
    {t:'🍂 Herbstferien (Stadt Bern)', s:'2027-09-25', e:'2027-10-17', txt:'25.09.2027 – 17.10.2027'}
  ]
};

window.syncOrtFerien = function(){
  if(typeof evs === 'undefined') return;
  evs = evs.filter(x => !x.isAutoFerien);
  const weekDates = ['2026-12-14','2026-12-15','2026-12-16','2026-12-17','2026-12-18','2026-12-19','2026-12-20'];
  (ferienDB[selOrt] || []).forEach(f => {
    weekDates.forEach((wd, dIdx) => {
      if(wd >= f.s && wd <= f.e){
        evs.push({id:Date.now()+dIdx, d:dIdx, s:'08:00', e:'17:00', t:f.t, c:'#dcfce7', b:'#16a34a', isAutoFerien:true});
      }
    });
  });
  if(typeof save === 'function') save();
};
window.vFerienLinks = function(){
  let h = '<div class="box" style="max-width:700px;margin:0 auto"><div style="background:#dcfce7;border:1px solid #16a34a;padding:12px;border-radius:14px;margin-bottom:12px"><h3>🌴 Ortsgebundene Schulferien (automatisch)</h3><div style="display:flex;gap:6px;margin:8px 0"><select onchange="selOrt=this.value;localStorage.setItem(\'fa_ort_v1\',selOrt);syncOrtFerien();vFerienLinks()" style="flex:1;padding:7px;border-radius:8px;font-weight:700">' + Object.keys(ferienDB).map(o=>'<option'+(o===selOrt?' selected':'')+'>'+o+'</option>').join('') + '</select><button class="btn" style="background:#16a34a" onclick="syncOrtFerien();vCal()">📅 Zum Kalender</button></div>' + (ferienDB[selOrt]||[]).map(f=>'<div style="font-size:12px;padding:3px 0"><b>'+f.t+':</b> '+f.txt+'</div>').join('') + '</div>';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3>🔗 Eigene Links (Fäger & Seiten)</h3><button class="btn" onclick="let n=prompt(\'Name (z.B. Fäger):\'),u=prompt(\'Link (z.B. faeger.ch):\');if(n&&u){if(!u.startsWith(\'http\'))u=\'https://\'+u;myLinks.push({id:Date.now(),n,u});saveLinks2();vFerienLinks()}">+ Link</button></div>';
  myLinks.forEach((x,i)=>h+='<div class="ev" style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:#f0f9ff;border-color:#0284c7"><a href="'+x.u+'" target="_blank" style="text-decoration:none;color:#0f172a;font-weight:700">'+x.n+' ↗<br><small style="color:#0284c7">'+x.u+'</small></a><button class="btn" style="background:#e11d48;padding:4px 8px" onclick="myLinks.splice('+i+',1);saveLinks2();vFerienLinks()">🗑️ Weg</button></div>');
  document.getElementById('view').innerHTML = h + '</div>';
};

setInterval(() => {
  const m = document.getElementById('augM') || document.querySelector('.nav');
  if(m && !document.getElementById('flBtn')){ const b=document.createElement('button'); b.id='flBtn'; b.textContent='🌴 Ferien & Links'; b.onclick=()=>{const d=document.getElementById('augD');if(d)d.style.display='none';vFerienLinks();}; m.appendChild(b); }
  const drop = document.getElementById('augMiniDrop');
  if(drop && !drop.dataset.ferien){ drop.dataset.ferien='1'; drop.querySelectorAll('div[onclick]').forEach(el=>{ const day=Number(el.textContent); if(day>=19){ el.style.background='#dcfce7'; el.style.color='#166534'; } }); }
}, 800);
setTimeout(syncOrtFerien, 600);
