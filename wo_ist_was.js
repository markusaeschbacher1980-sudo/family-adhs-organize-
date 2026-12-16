let wiwList = JSON.parse(localStorage.getItem('fa_wiw_items_v1')) || [
  {id:1, item:'Reisepässe & IDs', place:'Büro – oberste Schublade links', cat:'📄 Dokumente'},
  {id:2, item:'Ersatzschlüssel Wohnung', place:'Eingang – Schlüsselkasten Haken 2', cat:'🔑 Schlüssel'},
  {id:3, item:'Ladekabel Garmin & iPad', place:'Wohnzimmer – Korb neben Sofa', cat:'🔌 Technik'}
];
function saveWiw(){ localStorage.setItem('fa_wiw_items_v1', JSON.stringify(wiwList)); }

window.vWoIstWas = function(q = ''){
  const res = wiwList.filter(x => (x.item + ' ' + x.place + ' ' + x.cat).toLowerCase().includes(q.toLowerCase()));
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>🧭 Wo ist was? (Ablage-Finder)</h3><button class="btn" onclick="openWiwModal()">+ Gegenstand</button></div>';
  h += '<input id="wiwSearch" oninput="vWoIstWas(this.value)" value="'+q+'" placeholder="🔍 Was suchst du? (z.B. Pass, Schlüssel, Kabel)..." style="width:100%;padding:10px;margin-bottom:12px;background:#f8fafc">';
  if(!res.length) h += '<div class="ev">Keine Einträge gefunden. Tippe oben auf <b>+ Gegenstand</b>!</div>';
  res.forEach(x => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px;background:#f0fdf4;border-color:#16a34a">';
    h += '<div style="flex:1"><small style="color:#15803d;font-weight:700">'+x.cat+'</small><div style="font-size:15px;font-weight:800;margin:2px 0">'+x.item+'</div><div style="font-size:13px;color:#0f172a">📍 <b>Ort:</b> '+x.place+'</div></div>';
    h += '<div style="display:flex;gap:4px"><button class="btn" style="padding:5px 8px;background:#0284c7" onclick="openWiwModal('+x.id+')">✎</button><button class="btn" style="padding:5px 8px;background:#e11d48" onclick="wiwList=wiwList.filter(i=>i.id!=='+x.id+');saveWiw();vWoIstWas(\''+q+'\')">🗑️</button></div></div>';
  });
  view.innerHTML = h + '</div>';
  const inp = document.getElementById('wiwSearch');
  if(inp && q){ inp.focus(); inp.setSelectionRange(q.length, q.length); }
};

window.openWiwModal = function(id = null){
  const it = id ? wiwList.find(x=>x.id===id) : {id:Date.now(), item:'', place:'', cat:'📦 Allgemein'};
  const cats = ['📄 Dokumente','🔑 Schlüssel','🔌 Technik','👕 Kleidung','🧸 Kinder','🧰 Werkzeug','📦 Allgemein'];
  const html = '<input id="wiwIt" value="'+it.item+'" placeholder="Was? (z.B. Impfausweis, Velopumpe)..." style="width:100%;padding:10px;margin-bottom:8px">' +
    '<input id="wiwPl" value="'+it.place+'" placeholder="Wo genau hingetan? (z.B. Keller Regal 2)..." style="width:100%;padding:10px;margin-bottom:8px">' +
    '<select id="wiwCt" style="width:100%;padding:9px;margin-bottom:12px">'+cats.map(c=>'<option'+(c===it.cat?' selected':'')+'>'+c+'</option>').join('')+'</select>' +
    '<button class="btn" style="width:100%;background:#16a34a" onclick="saveWiwItem('+it.id+')">✓ Ablageort merken</button>';
  if(typeof showCardModal === 'function') showCardModal(id ? '✎ Ablageort ändern' : '🧭 Wo habe ich was hingelegt?', html);
};

window.saveWiwItem = function(id){
  const item = wiwIt.value.trim(), place = wiwPl.value.trim();
  if(!item || !place) return;
  const obj = {id, item, place, cat:wiwCt.value};
  const idx = wiwList.findIndex(x=>x.id===id);
  if(idx >= 0) wiwList[idx] = obj; else wiwList.unshift(obj);
  saveWiw(); modal.style.display = 'none'; vWoIstWas();
};

setInterval(() => {
  const p = document.getElementById('pnl');
  if(p && !document.getElementById('wiwMenuBtn')){
    const b = document.createElement('button'); b.id = 'wiwMenuBtn'; b.textContent = '🧭 Wo ist was? (Finder)';
    b.onclick = () => { drw.style.display = 'none'; vWoIstWas(); };
    p.insertBefore(b, p.children[1]);
  }
}, 800);
