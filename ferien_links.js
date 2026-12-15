let myLinks = JSON.parse(localStorage.getItem('fa_mylinks_v2')) || [
  {id:1, n:'🎪 Fäger Bern (Ferien & Freizeit)', u:'https://faeger.ch'},
  {id:2, n:'🏫 Gemeinde Köniz / Wabern', u:'https://koeniz.ch'}
];
let selOrt = localStorage.getItem('fa_ort_v1') || '3084 Wabern / Köniz';
function saveLinks2(){ localStorage.setItem('fa_mylinks_v2', JSON.stringify(myLinks)); }

const ferienDB = {
  '3084 Wabern / Köniz': [{t:'🎄 Weihnachtsferien',d:'19.12.2026 – 03.01.2027'},{t:'⛷️ Sportferien',d:'06.02.2027 – 14.02.2027'},{t:'🌷 Frühlingsferien',d:'10.04.2027 – 25.04.2027'},{t:'☀️ Sommerferien',d:'03.07.2027 – 08.08.2027'},{t:'🍂 Herbstferien',d:'25.09.2027 – 17.10.2027'}],
  'Stadt Bern': [{t:'🎄 Weihnachtsferien (Bern)',d:'19.12.2026 – 03.01.2027'},{t:'⛷️ Sportferien (Bern)',d:'13.02.2027 – 21.02.2027'},{t:'🌷 Frühlingsferien (Bern)',d:'10.04.2027 – 25.04.2027'},{t:'☀️ Sommerferien (Bern)',d:'03.07.2027 – 08.08.2027'},{t:'🍂 Herbstferien (Bern)',d:'25.09.2027 – 17.10.2027'}]
};

window.vFerienLinks = function(){
  let h = '<div class="box" style="max-width:700px;margin:0 auto"><div style="background:#dcfce7;border:1px solid #16a34a;padding:12px;border-radius:14px;margin-bottom:12px"><h3>🌴 Ortsgebundene Schulferien</h3><div style="display:flex;gap:6px;margin:8px 0"><select onchange="selOrt=this.value;localStorage.setItem(\'fa_ort_v1\',selOrt);vFerienLinks()" style="flex:1;padding:7px">' + Object.keys(ferienDB).map(o=>'<option'+(o===selOrt?' selected':'')+'>'+o+'</option>').join('') + '</select><button class="btn" style="background:#16a34a" onclick="autoInsertFerien()">⚡ In Kalender</button></div>' + ferienDB[selOrt].map(f=>'<div style="font-size:12px;padding:3px 0"><b>'+f.t+':</b> '+f.d+'</div>').join('') + '</div>';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3>🔗 Eigene Links (Fäger & Seiten)</h3><button class="btn" onclick="let n=prompt(\'Name (z.B. Fäger):\'),u=prompt(\'Link (z.B. faeger.ch):\');if(n&&u){if(!u.startsWith(\'http\'))u=\'https://\'+u;myLinks.push({id:Date.now(),n,u});saveLinks2();vFerienLinks()}">+ Link</button></div>';
  myLinks.forEach((x,i)=>h+='<div class="ev" style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:#f0f9ff;border-color:#0284c7"><a href="'+x.u+'" target="_blank" style="text-decoration:none;color:#0f172a;font-weight:700">'+x.n+' ↗<br><small style="color:#0284c7">'+x.u+'</small></a><button class="btn" style="background:#e11d48;padding:4px 8px" onclick="myLinks.splice('+i+',1);saveLinks2();vFerienLinks()">🗑️ Weg</button></div>');
  document.getElementById('view').innerHTML = h + '</div>';
};
window.autoInsertFerien = function(){
  const list = ferienDB[selOrt] || [];
  list.forEach((f, idx) => evs.push({id:Date.now()+idx, d:idx%5, s:'08:00', e:'17:00', t:f.t+' ('+f.d+')', c:'#dcfce7', b:'#16a34a'}));
  save(); alert('✅ ' + list.length + ' Schulferien für ' + selOrt + ' im Kalender eingetragen!'); vCal();
};

setInterval(() => {
  const m = document.getElementById('augM') || document.querySelector('.nav');
  if(m && !document.getElementById('flBtn')){
    const b = document.createElement('button'); b.id = 'flBtn'; b.textContent = '🌴 Ferien & Links';
    b.onclick = () => { const d = document.getElementById('augD'); if(d) d.style.display='none'; vFerienLinks(); };
    m.appendChild(b);
  }
}, 800);

if(typeof vidData !== 'undefined'){
  vidData.push({ico:'🌴', t:'9. Ortsgebundene Ferien & Eigene Links (Fäger)', k:'Unter Ferien und Links wählst du deinen Wohnort wie 3084 Wabern oder Köniz und fügst alle Schulferien automatisch in den Kalender ein. Ausserdem kannst du den Fäger und eigene Webseiten jederzeit manuell hinzufügen oder wieder wegnehmen.'});
}
