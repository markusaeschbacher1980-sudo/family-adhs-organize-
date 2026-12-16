let wiwItems = JSON.parse(localStorage.getItem('fa_wiw_v2')) || [
  {id:1, it:'Reisepässe & IDs', pl:'Büro – oberste Schublade links', cat:'📄 Dokumente'},
  {id:2, it:'Ersatzschlüssel Wohnung', pl:'Eingang – Schlüsselkasten Haken 2', cat:'🔑 Schlüssel'},
  {id:3, it:'Ladekabel Garmin & iPad', pl:'Wohnzimmer – Korb neben Sofa', cat:'🔌 Technik'}
];
function saveWiw2(){ localStorage.setItem('fa_wiw_v2', JSON.stringify(wiwItems)); }

window.vWoIstWas = function(q = ''){
  const res = wiwItems.filter(x => (x.it + ' ' + x.pl + ' ' + x.cat).toLowerCase().includes(q.toLowerCase()));
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>🧭 Wo ist was? (Ablage-Finder)</h3><button class="btn" onclick="openWiwCard()">+ Gegenstand</button></div>';
  h += '<input id="wiwQ" oninput="vWoIstWas(this.value)" value="'+q+'" placeholder="🔍 Was suchst du? (z.B. Pass, Schlüssel, Kabel)..." style="width:100%;padding:10px;margin-bottom:12px;background:#f8fafc">';
  res.forEach(x => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:#f0fdf4;border-color:#16a34a"><div><small style="color:#15803d;font-weight:700">'+x.cat+'</small><div style="font-size:15px;font-weight:800">'+x.it+'</div><div style="font-size:13px">📍 <b>Ort:</b> '+x.pl+'</div></div><div style="display:flex;gap:4px"><button class="btn" style="padding:5px 8px;background:#0284c7" onclick="openWiwCard('+x.id+')">✎</button><button class="btn" style="padding:5px 8px;background:#e11d48" onclick="wiwItems=wiwItems.filter(i=>i.id!=='+x.id+');saveWiw2();vWoIstWas(\''+q+'\')">🗑️</button></div></div>';
  });
  view.innerHTML = h + '</div>';
  const inp = document.getElementById('wiwQ'); if(inp && q){ inp.focus(); inp.setSelectionRange(q.length, q.length); }
};

window.openWiwCard = function(id = null){
  const x = id ? wiwItems.find(i=>i.id===id) : {id:Date.now(), it:'', pl:'', cat:'📦 Allgemein'};
  const cats = ['📄 Dokumente','🔑 Schlüssel','🔌 Technik','👕 Kleidung','🧸 Kinder','🧰 Werkzeug','📦 Allgemein'];
  showCardModal(id ? '✎ Ablageort ändern' : '🧭 Wo habe ich was hingelegt?', '<input id="wI" value="'+x.it+'" placeholder="Gegenstand (z.B. Impfausweis)..." style="width:100%;padding:10px;margin-bottom:8px"><input id="wP" value="'+x.pl+'" placeholder="Wo hingelegt? (z.B. Keller Regal B)..." style="width:100%;padding:10px;margin-bottom:8px"><select id="wC" style="width:100%;padding:9px;margin-bottom:12px">'+cats.map(c=>'<option'+(c===x.cat?' selected':'')+'>'+c+'</option>').join('')+'</select><button class="btn" style="width:100%;background:#16a34a" onclick="if(wI.value&&wP.value){const o={id:'+x.id+',it:wI.value.trim(),pl:wP.value.trim(),cat:wC.value};const idx=wiwItems.findIndex(k=>k.id==='+x.id+');if(idx>=0)wiwItems[idx]=o;else wiwItems.unshift(o);saveWiw2();modal.style.display=\'none\';vWoIstWas()}">✓ Speichern</button>');
};
window.startGpsNow = function(){
  localStorage.setItem('fa_gps_asked', 'yes');
  if(!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(pos => {
    wOrte.unshift({name:'📍 Mein GPS-Standort', lat:pos.coords.latitude, lon:pos.coords.longitude});
    wIdx = 0; localStorage.setItem('fa_worte_v1', JSON.stringify(wOrte));
    if(document.getElementById('view').innerHTML.includes('Live-Wetter')) vWetter();
  }, () => { openManualWOrt(); });
};

setTimeout(() => {
  if(!localStorage.getItem('fa_gps_asked')){
    showCardModal('📍 Ortungsdienst für Wetter verwenden?',
      '<p style="font-size:13px;color:#475569;margin-bottom:14px">Darf die App deinen aktuellen Standort über den <b>GPS-Ortungsdienst</b> abrufen, um das Wetter für deinen Aufenthaltsort anzuzeigen?</p>' +
      '<div style="display:flex;gap:8px"><button class="btn" style="flex:1;background:#16a34a" onclick="modal.style.display=\'none\';startGpsNow()">✅ Ja, GPS erlauben</button>' +
      '<button class="btn" style="flex:1;background:#0284c7" onclick="localStorage.setItem(\'fa_gps_asked\',\'no\');modal.style.display=\'none\';openManualWOrt()">✍️ Ort eingeben</button></div>');
  }
}, 900);

void(() => {
  const p = document.getElementById('pnl');
  if(p && !document.getElementById('btnWiwFix')){
    const b = document.createElement('button'); b.id = 'btnWiwFix'; b.textContent = '🧭 Wo ist was? (Ablage-Finder)';
    b.onclick = () => { drw.style.display = 'none'; vWoIstWas(); };
    p.insertBefore(b, p.children[1]);
  }
}, 700);
window.startGpsNow = function(){
  localStorage.setItem('fa_gps_asked', 'yes');
  if(!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(pos => {
    wOrte.unshift({name:'📍 Mein GPS-Standort', lat:pos.coords.latitude, lon:pos.coords.longitude});
    wIdx = 0; localStorage.setItem('fa_worte_v1', JSON.stringify(wOrte));
    if(document.getElementById('view').innerHTML.includes('Live-Wetter')) vWetter();
  }, () => { openManualWOrt(); });
};

setTimeout(() => {
  if(!localStorage.getItem('fa_gps_asked')){
    showCardModal('📍 Ortungsdienst für Wetter verwenden?',
      '<p style="font-size:13px;color:#475569;margin-bottom:14px">Darf die App deinen aktuellen Standort über den <b>GPS-Ortungsdienst</b> abrufen, um das Wetter für deinen Aufenthaltsort anzuzeigen?</p>' +
      '<div style="display:flex;gap:8px"><button class="btn" style="flex:1;background:#16a34a" onclick="modal.style.display=\'none\';startGpsNow()">✅ Ja, GPS erlauben</button>' +
      '<button class="btn" style="flex:1;background:#0284c7" onclick="localStorage.setItem(\'fa_gps_asked\',\'no\');modal.style.display=\'none\';openManualWOrt()">✍️ Ort eingeben</button></div>');
  }
}, 900);

void(() => {
  const p = document.getElementById('pnl');
  if(p && !document.getElementById('btnWiwFix')){
    const b = document.createElement('button'); b.id = 'btnWiwFix'; b.textContent = '🧭 Wo ist was? (Ablage-Finder)';
    b.onclick = () => { drw.style.display = 'none'; vWoIstWas(); };
    p.insertBefore(b, p.children[1]);
  }
}, 700);
