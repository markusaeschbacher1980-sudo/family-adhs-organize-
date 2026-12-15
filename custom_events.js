let uiCfg = JSON.parse(localStorage.getItem('fa_ui_v1')) || {col:'#ea8c1e', pad:'6px 10px', sz:'12px', order:[]};
let moveMode = false;

function applyUi(){
  const nav = document.querySelector('.nav');
  if(!nav) return;
  nav.style.background = uiCfg.col;
  document.querySelectorAll('.btn').forEach(b => { if(!b.style.background || b.style.background.includes('234, 140, 30')) b.style.background = uiCfg.col; });
  if(!document.getElementById('evBtn')){
    const eb = document.createElement('button'); eb.id = 'evBtn'; eb.textContent = '🎉 Events'; eb.onclick = () => vEvents();
    const lb = document.createElement('button'); lb.id = 'lyBtn'; lb.textContent = '🎨 Layout'; lb.onclick = () => openLayoutModal();
    nav.appendChild(eb); nav.appendChild(lb);
  }
  const btns = Array.from(nav.querySelectorAll('button'));
  if(uiCfg.order.length){
    uiCfg.order.forEach(txt => { const f = btns.find(b => b.textContent === txt); if(f) nav.appendChild(f); });
  }
  nav.querySelectorAll('button').forEach((b, idx) => {
    b.style.padding = uiCfg.pad; b.style.fontSize = uiCfg.sz;
    b.style.border = moveMode ? '2px dashed #fff' : 'none';
    if(moveMode){
      b.onclick = e => {
        e.preventDefault();
        const all = Array.from(nav.querySelectorAll('button'));
        const next = all[(idx + 1) % all.length];
        nav.insertBefore(next, b);
        uiCfg.order = Array.from(nav.querySelectorAll('button')).map(x => x.textContent);
        localStorage.setItem('fa_ui_v1', JSON.stringify(uiCfg));
      };
    }
  });
}

window.openLayoutModal = function(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display = 'flex';
  const themes = [{n:'🟠 Bern-Orange',c:'#ea8c1e'},{n:'🌲 Waldgrün',c:'#2e6f40'},{n:'🌊 Ozeanblau',c:'#0284c7'},{n:'🍇 Beere',c:'#9333ea'},{n:'🌑 Dunkel',c:'#1e293b'}];
  m.innerHTML = '<div class="box" style="max-width:380px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>🎨 Oberfläche & Buttons anpassen</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
    '<small><b>Farbschema wählen:</b></small><div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 12px">' + themes.map(t=>'<button class="btn" style="background:'+t.c+'" onclick="uiCfg.col=\''+t.c+'\';localStorage.setItem(\'fa_ui_v1\',JSON.stringify(uiCfg));applyUi()">'+t.n+'</button>').join('') + '</div>' +
    '<small><b>Button-Grösse:</b></small><div style="display:flex;gap:6px;margin:6px 0 12px"><button class="btn" onclick="uiCfg.pad=\'5px 8px\';uiCfg.sz=\'11px\';localStorage.setItem(\'fa_ui_v1\',JSON.stringify(uiCfg));applyUi()">Klein</button><button class="btn" onclick="uiCfg.pad=\'6px 10px\';uiCfg.sz=\'12px\';localStorage.setItem(\'fa_ui_v1\',JSON.stringify(uiCfg));applyUi()">Normal</button><button class="btn" onclick="uiCfg.pad=\'9px 14px\';uiCfg.sz=\'14px\';localStorage.setItem(\'fa_ui_v1\',JSON.stringify(uiCfg));applyUi()">Gross (iPhone)</button></div>' +
    '<button class="btn" style="width:100%;background:'+(moveMode?'#16a34a':'#d97706')+';margin-bottom:8px" onclick="moveMode=!moveMode;modal.style.display=\'none\';applyUi();if(!moveMode)location.reload()">'+(moveMode?'✓ Verschieben beenden & speichern':'🔀 Buttons auf Leiste verschieben')+'</button>' +
    '<button class="btn" style="width:100%;background:#94a3b8" onclick="localStorage.removeItem(\'fa_ui_v1\');location.reload()">↺ Standard wiederherstellen</button></div>';
};
let famEvs = JSON.parse(localStorage.getItem('fa_famev_v1')) || [
  {id:1, t:'🎂 Geburtstag Gotti', date:'2026-12-20', time:'14:00', ort:'Bern', pack:'Fotokalender, Karte, Blumen'},
  {id:2, t:'🌲 Waldweihnacht Schule', date:'2026-12-18', time:'17:30', ort:'Gurten / Wabern', pack:'Warme Schuhe, Laterne, Thermoskanne'}
];
function saveFamEvs(){ localStorage.setItem('fa_famev_v1', JSON.stringify(famEvs)); }

window.vEvents = function(){
  let h = '<div class="box" style="max-width:700px;margin:0 auto"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><h3>🎉 Familien-Eventplaner</h3><button class="btn" onclick="openEventModal()">+ Neues Event</button></div>';
  famEvs.forEach((ev, i) => {
    const diff = Math.ceil((new Date(ev.date + 'T12:00:00') - new Date()) / 86400000);
    const badge = diff === 0 ? '🔥 Heute!' : (diff > 0 ? '⏳ In ' + diff + ' Tagen' : '✓ Vorbei');
    h += '<div class="ev" style="display:block;padding:12px;margin-bottom:8px;background:#fdf2f8;border-color:#db2777">';
    h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><b style="font-size:14px">'+ev.t+'</b><span style="background:#db2777;color:#fff;padding:2px 8px;border-radius:10px;font-size:11px">'+badge+'</span></div>';
    h += '<div style="font-size:12px;margin-bottom:6px">📅 <b>'+ev.date+'</b> um <b>'+ev.time+' Uhr</b> • 📍 '+ev.ort+'<br>🎒 <b>Mitnehmen / Checkliste:</b> '+ev.pack+'</div>';
    h += '<div style="display:flex;gap:6px"><button class="btn" style="background:#2e6f40" onclick="addEventToCal('+i+')">📅 In Kalender</button><button class="btn" style="background:#64748b" onclick="openEventModal('+ev.id+')">✎</button><button class="btn" style="background:#e11d48" onclick="famEvs.splice('+i+',1);saveFamEvs();vEvents()">🗑️</button></div></div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
};

window.addEventToCal = function(i){
  const ev = famEvs[i];
  const d = (new Date(ev.date + 'T12:00:00').getDay() + 6) % 7;
  const h1 = Number(ev.time.split(':')[0]);
  evs.push({id:Date.now(), d, s:ev.time, e:String(Math.min(h1+2,23)).padStart(2,'0')+':00', t:ev.t+' ('+ev.ort+')', c:'#fce7f3', b:'#db2777'});
  save(); vCal();
};

window.openEventModal = function(id = null){
  const it = id ? famEvs.find(x => x.id === id) : {id:Date.now(), t:'', date:'2026-12-20', time:'14:00', ort:'', pack:''};
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="max-width:400px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>'+(id?'✎ Event bearbeiten':'🎉 Neues Familien-Event')+'</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
    '<input id="evT" value="'+it.t+'" placeholder="Event-Titel (z.B. Ausflug, Geburtstag)..." style="width:100%;padding:8px;margin-bottom:8px">' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><input id="evD" type="date" value="'+it.date+'" style="padding:7px"><input id="evTm" type="time" value="'+it.time+'" style="padding:7px"></div>' +
    '<input id="evO" value="'+it.ort+'" placeholder="Ort / Treffpunkt..." style="width:100%;padding:8px;margin-bottom:8px">' +
    '<input id="evP" value="'+it.pack+'" placeholder="Packliste / Mitbringen..." style="width:100%;padding:8px;margin-bottom:12px">' +
    '<div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="saveEventModal('+it.id+')">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button></div></div>';
};

window.saveEventModal = function(id){
  const t = evT.value.trim(); if(!t) return;
  const obj = {id, t, date:evD.value, time:evTm.value, ort:evO.value.trim()||'Offen', pack:evP.value.trim()||'Keine'};
  const idx = famEvs.findIndex(x => x.id === id);
  if(idx >= 0) famEvs[idx] = obj; else famEvs.push(obj);
  saveFamEvs(); modal.style.display = 'none'; vEvents();
};

setTimeout(applyUi, 200);
