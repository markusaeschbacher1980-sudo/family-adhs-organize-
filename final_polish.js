let ferienList = JSON.parse(localStorage.getItem('fa_ferien_edit_v1')) || [
  {id:1, t:'🎄 Weihnachtsferien', d:'19.12.2026 – 03.01.2027'},
  {id:2, t:'⛷️ Sportferien', d:'13.02.2027 – 21.02.2027'},
  {id:3, t:'🌷 Frühlingsferien', d:'10.04.2027 – 25.04.2027'},
  {id:4, t:'☀️ Sommerferien', d:'03.07.2027 – 08.08.2027'},
  {id:5, t:'🍂 Herbstferien', d:'25.09.2027 – 17.10.2027'}
];
function saveFerienL(){ localStorage.setItem('fa_ferien_edit_v1', JSON.stringify(ferienList)); }

window.vFerien = function(){
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px"><h3>🌴 Schulferien (Bearbeitbar & Scan)</h3><div style="display:flex;gap:5px"><button class="btn" onclick="openFerienModal()">+ Ferien</button><label class="btn" style="background:#0284c7;cursor:pointer">📸 Plan scannen<input type="file" accept="image/*" style="display:none" onchange="scanFerienImg(this)"></label></div></div>';
  ferienList.forEach((f, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;background:#f0fdf4;border-color:#16a34a"><div><b>'+f.t+'</b><br><small>'+f.d+'</small></div><div style="display:flex;gap:4px"><button class="btn" style="padding:4px 8px;background:#0284c7" onclick="openFerienModal('+f.id+')">✎</button><button class="btn" style="padding:4px 8px;background:#e11d48" onclick="ferienList.splice('+i+',1);saveFerienL();vFerien()">🗑️</button></div></div>';
  });
  h += '<br><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3>🔗 Eigene Links (Fäger & Seiten)</h3><button class="btn" onclick="showCardModal(\'🔗 Link hinzufügen\',\'<input id=lkN placeholder=\\\'Name (z.B. Fäger)...\\\' style=\\\'width:100%;padding:10px;margin-bottom:8px\\\'><input id=lkU placeholder=\\\'URL (z.B. faeger.ch)...\\\' style=\\\'width:100%;padding:10px;margin-bottom:12px\\\'><button class=btn style=\\\'width:100%\\\' onclick=\\\'if(lkN.value&&lkU.value){let u=lkU.value.trim();if(!u.startsWith(\\\\\\\'http\\\\\\\'))u=\\\\\\\'https://\\\\\\\'+u;myLinks.push({n:lkN.value.trim(),u});localStorage.setItem(\\\\\\\'fa_mylinks_v2\\\\\\\',JSON.stringify(myLinks));modal.style.display=\\\\\\\'none\\\\\\\';vFerien()}\\\'>✓ Speichern</button>\')">+ Link</button></div>';
  myLinks.forEach((x, i) => { h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center"><a href="'+x.u+'" target="_blank" style="text-decoration:none;color:#0f172a;font-weight:700">'+x.n+' ↗</a><button class="btn" style="padding:4px 8px;background:#e11d48" onclick="myLinks.splice('+i+',1);localStorage.setItem(\'fa_mylinks_v2\',JSON.stringify(myLinks));vFerien()">🗑️</button></div>'; });
  view.innerHTML = h + '</div>';
};

window.openFerienModal = function(id = null){
  const f = id ? ferienList.find(x=>x.id===id) : {id:Date.now(), t:'', d:''};
  showCardModal(id ? '✎ Ferienzeit bearbeiten' : '🌴 Neue Ferien eintragen', '<input id="fT" value="'+f.t+'" placeholder="Name (z.B. Sportferien)..." style="width:100%;padding:10px;margin-bottom:8px"><input id="fD" value="'+f.d+'" placeholder="Datum (z.B. 13.02.2027 – 21.02.2027)..." style="width:100%;padding:10px;margin-bottom:12px"><button class="btn" style="width:100%;background:#16a34a" onclick="if(fT.value&&fD.value){const o={id:'+f.id+',t:fT.value.trim(),d:fD.value.trim()};const idx=ferienList.findIndex(x=>x.id==='+f.id+');if(idx>=0)ferienList[idx]=o;else ferienList.push(o);saveFerienL();modal.style.display=\'none\';vFerien()}">✓ Speichern</button>');
};

window.scanFerienImg = function(inp){
  if(!inp.files || !inp.files[0]) return;
  openFerienModal();
  setTimeout(()=>{ if(document.getElementById('fT')) fT.value = '📸 Gescannte Ferien (' + inp.files[0].name.slice(0,12) + ')'; }, 100);
};
let famEvents = JSON.parse(localStorage.getItem('fa_famev_v1')) || [
  {id:1, t:'🎂 Familien-Brunch', date:'20.12.2026', time:'10:30', rem:'15', note:'Gipfeli & Zopf mitbringen'}
];
function saveFamEv(){ localStorage.setItem('fa_famev_v1', JSON.stringify(famEvents)); }

window.vEvents = function(){
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>🎉 Familien-Events</h3><button class="btn" onclick="openFamEvWheel()">+ Event</button></div>';
  famEvents.forEach((x, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;background:#fdf4ff;border-color:#c026d3"><div><b>'+x.t+'</b><br><small>📅 '+x.date+' • ⏰ '+x.time+' Uhr'+(x.note?' • 📝 '+x.note:'')+'</small></div><div style="display:flex;gap:4px"><button class="btn" style="padding:4px 8px;background:#0284c7" onclick="openFamEvWheel('+x.id+')">✎</button><button class="btn" style="padding:4px 8px;background:#e11d48" onclick="famEvents.splice('+i+',1);saveFamEv();vEvents()">🗑️</button></div></div>';
  });
  view.innerHTML = h + '</div>';
};

function mkWheel(id, min, max, def, pad=true){
  let s = '<select id="'+id+'" size="3" style="padding:4px 7px;border-radius:10px;border:1px solid #cbd5e1;font-weight:800;text-align:center">';
  for(let i=min; i<=max; i++){ const v=pad?String(i).padStart(2,'0'):String(i); s+='<option value="'+v+'"'+(Number(v)===Number(def)?' selected':'')+'>'+v+'</option>'; }
  return s + '</select>';
}

window.openFamEvWheel = function(id = null){
  const it = id ? famEvents.find(x=>x.id===id) : {id:Date.now(), t:'', date:'16.12.2026', time:'14:00', rem:'15', note:''};
  const [dd, mm] = it.date.split('.'), [hh, mi] = it.time.split(':');
  const html = '<input id="feT" value="'+it.t+'" placeholder="Event-Titel (z.B. Geburtstag, Ausflug)..." style="width:100%;padding:9px;margin-bottom:8px">' +
    '<div style="display:flex;justify-content:space-around;background:#f8fafc;padding:8px;border-radius:12px;margin-bottom:8px"><div><small style="display:block;text-align:center;font-weight:700">Datum (Tag/Monat)</small>'+mkWheel('feD',1,31,dd)+'.'+mkWheel('feM',1,12,mm)+'</div><div><small style="display:block;text-align:center;font-weight:700">Uhrzeit</small>'+mkWheel('feH',0,23,hh)+':'+mkWheel('feMi',0,55,mi)+'</div></div>' +
    '<select id="feR" style="width:100%;padding:8px;margin-bottom:8px"><option value="none">🔕 Keine Wecker-Erinnerung</option><option value="0">⏰ Pünktlich klingeln</option><option value="15" selected>⏰ 15 Min. vorher Wecker</option><option value="allday">☀️ Ganztägige Erinnerung</option></select>' +
    '<input id="feN" value="'+(it.note||'')+'" placeholder="📝 Bemerkungen..." style="width:100%;padding:9px;margin-bottom:10px">' +
    '<button class="btn" style="width:100%" onclick="if(feT.value.trim()){const o={id:'+it.id+',t:feT.value.trim(),date:feD.value+\'.\'+feM.value+\'.2026\',time:feH.value+\':\'+feMi.value,rem:feR.value,note:feN.value.trim()};const idx=famEvents.findIndex(x=>x.id==='+it.id+');if(idx>=0)famEvents[idx]=o;else famEvents.unshift(o);saveFamEv();modal.style.display=\'none\';vEvents()}">✓ Event speichern</button>';
  showCardModal(id ? '✎ Event bearbeiten' : '🎉 Neues Event (Wahlräder)', html);
};

const origEditEv = window.editEv;
window.editEv = function(id=null, defD=getWeek().todayIdx, defH=9){
  if(typeof origEditEv === 'function') origEditEv(id, defD, defH);
  const box = document.querySelector('#modal .box');
  if(!box || document.getElementById('evWheelDate')) return;
  const now = new Date();
  const dWrap = document.createElement('div'); dWrap.id = 'evWheelDate';
  dWrap.style.cssText = 'display:flex;justify-content:space-between;align-items:center;background:#eef2ff;padding:8px 12px;border-radius:12px;margin-bottom:8px';
  dWrap.innerHTML = '<small style="font-weight:700">📅 Datum-Wahlrad:</small><div>'+mkWheel('evWD',1,31,now.getDate())+'.'+mkWheel('evWM',1,12,now.getMonth()+1)+'</div><select id="evWRem" style="padding:6px"><option value="15">⏰ 15m Wecker</option><option value="0">⏰ Pünktlich</option><option value="allday">☀️ Ganztag</option></select>';
  box.insertBefore(dWrap, box.children[2]);
};

setInterval(() => {
  const p = document.getElementById('pnl');
  if(!p) return;
  const wiwBtns = Array.from(p.querySelectorAll('button')).filter(b => b.textContent.includes('Wo ist was'));
  wiwBtns.slice(1).forEach(b => b.remove());
  if(!document.getElementById('evMenuBtn')){
    const eb = document.createElement('button'); eb.id = 'evMenuBtn'; eb.textContent = '🎉 Familien-Events';
    eb.onclick = () => { drw.style.display = 'none'; vEvents(); };
    p.insertBefore(eb, p.children[2]);
  }
}, 700);
