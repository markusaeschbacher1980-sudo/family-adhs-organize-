let mPro = JSON.parse(localStorage.getItem('fa_mpro_v1')) || [
  {id:1, who:'👨 Ich', n:'ADHS-Medi (30mg)', dose:'1 Kapsel morgens zum Frühstück', perDay:1, v:24, t1:'07:30', t2:'', last:'Heute 07:32'},
  {id:2, who:'👧 Tochter', n:'Vitamin D3 Tropfen', dose:'5 Tropfen morgens', perDay:1, v:18, t1:'07:45', t2:'', last:'Noch offen'}
];
function saveMPro(){ localStorage.setItem('fa_mpro_v1', JSON.stringify(mPro)); }

window.vMedis = function(){
  let h = '<div class="box" style="max-width:700px;margin:0 auto">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><h3>💊 Medis, Einnahmezeiten & Countdown</h3><button class="btn" onclick="openMediModal()">+ Neues Medi</button></div>';
  h += '<input id="fp" type="file" accept="image/*" style="display:none" onchange="alert(\'📷 Rezept / Beipackzettel erfasst!\')"><button class="btn" style="background:#2e6f40;width:100%;padding:10px;margin-bottom:12px" onclick="fp.click()">📷 Rezept / Medikamentenplan scannen</button>';

  mPro.forEach((m, i) => {
    const days = Math.floor(m.v / (m.perDay || 1));
    const low = days <= 5;
    const times = m.t1 + (m.t2 ? ' & ' + m.t2 : '');
    h += '<div class="ev" style="display:block;padding:12px;margin-bottom:8px;'+(low?'background:#fee2e2;border-color:#e11d48':'')+'">';
    h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><div><span style="background:#ea8c1e;color:#fff;padding:2px 7px;border-radius:8px;font-size:11px;margin-right:6px">'+m.who+'</span><b style="font-size:14px">💊 '+m.n+'</b></div><button class="btn" style="background:#64748b;padding:4px 8px" onclick="openMediModal('+m.id+')">✎</button></div>';
    h += '<div style="font-size:12px;margin-bottom:6px">📋 <b>Einnahme:</b> '+m.dose+' • ⏰ <b>Uhrzeit:</b> '+times+'</div>';
    h += '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid rgba(0,0,0,.08)">';
    h += '<small>📦 Vorrat: <b>'+m.v+' Stk.</b> • ⏳ Reicht <b>'+days+' Tage</b> '+(low?'⚠️ <b>Nachbestellen!</b>':'')+' • ✅ Zuletzt: <b>'+m.last+'</b></small>';
    h += '<div style="display:flex;gap:5px"><button class="btn" style="background:#16a34a" onclick="takeMediPro('+i+')">✓ Jetzt eingenommen</button><button class="btn" style="background:#0284c7" onclick="alert(\'⏰ Erinnerung: \'+m.who+\' – \'+m.n+\' (\'+m.dose+\')\')">🔔</button></div></div></div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
};

window.takeMediPro = function(i){
  if(mPro[i].v > 0) mPro[i].v--;
  const now = new Date().toLocaleTimeString('de-CH', {hour:'2-digit', minute:'2-digit'});
  mPro[i].last = 'Heute ' + now;
  saveMPro(); vMedis();
};

window.openMediModal = function(id = null){
  const it = id ? mPro.find(x => x.id === id) : {id:Date.now(), who:'👨 Ich', n:'', dose:'1 Tablette morgens zum Essen', perDay:1, v:30, t1:'07:30', t2:'', last:'Neu'};
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="max-width:400px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>'+(id?'✎ Medikament bearbeiten':'💊 Neues Medikament')+'</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
    '<select id="mwWho" style="width:100%;padding:8px;margin-bottom:8px"><option'+(it.who==='👨 Ich'?' selected':'')+'>👨 Ich</option><option'+(it.who==='👩 Frau'?' selected':'')+'>👩 Frau</option><option'+(it.who==='👧 Tochter'?' selected':'')+'>👧 Tochter</option></select>' +
    '<input id="mwName" value="'+it.n+'" placeholder="Medikament & Stärke (z.B. Elvanse 30mg)" style="width:100%;padding:8px;margin-bottom:8px">' +
    '<input id="mwDose" value="'+it.dose+'" placeholder="Wann & wie? (z.B. 1 Stk. morgens zum Essen)" style="width:100%;padding:8px;margin-bottom:8px">' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><div><small>⏰ 1. Einnahme</small><input id="mwT1" type="time" value="'+it.t1+'" style="width:100%;padding:6px"></div><div><small>⏰ 2. Einnahme (optional)</small><input id="mwT2" type="time" value="'+it.t2+'" style="width:100%;padding:6px"></div></div>' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px"><div><small>📦 Vorrat (Stück)</small><input id="mwV" type="number" value="'+it.v+'" style="width:100%;padding:6px"></div><div><small>🔢 Stück pro Tag</small><input id="mwPd" type="number" min="1" value="'+it.perDay+'" style="width:100%;padding:6px"></div></div>' +
    '<div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="saveMediModal('+it.id+')">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button>'+(id?'<button class="btn" style="background:#e11d48" onclick="mPro=mPro.filter(x=>x.id!=='+it.id+');saveMPro();modal.style.display=\'none\';vMedis()">🗑️</button>':'')+'</div></div>';
};

window.saveMediModal = function(id){
  const n = mwName.value.trim(); if(!n) return;
  const obj = {id, who:mwWho.value, n, dose:mwDose.value.trim()||'Nach Plan', perDay:Number(mwPd.value)||1, v:Number(mwV.value)||0, t1:mwT1.value||'08:00', t2:mwT2.value||'', last:'Aktualisiert'};
  const idx = mPro.findIndex(x => x.id === id);
  if(idx >= 0) mPro[idx] = obj; else mPro.push(obj);
  saveMPro(); modal.style.display = 'none'; vMedis();
};
