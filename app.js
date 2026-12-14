let evs = JSON.parse(localStorage.getItem('fa_evs_v1')) || [
  {id:1, d:1, h:9, s:'09:00', e:'18:00', t:'VELOPLUS+ Clinic Normal', c:'#fee2e2', b:'#e11d48'},
  {id:2, d:2, h:8, s:'08:00', e:'17:00', t:'🌴 Ferien', c:'#dcfce7', b:'#16a34a'},
  {id:3, d:3, h:8, s:'08:00', e:'17:00', t:'🌴 Ferien', c:'#dcfce7', b:'#16a34a'},
  {id:4, d:4, h:9, s:'09:00', e:'13:00', t:'VELOPLUS+ Clinic Vormittag', c:'#fee2e2', b:'#e11d48'}
];
function save(){ localStorage.setItem('fa_evs_v1', JSON.stringify(evs)); }

function vCal(){
  const tage = ['Mo 14.','Di 15.','Mi 16.','Do 17.','Fr 18.','Sa 19.','So 20.'];
  let h = '<div class="box"><div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn" onclick="editEv()">+ Termin</button><button class="btn" style="background:#e11d48" onclick="openPdfSync()">📄 Timetool PDF Sync</button></div>';
  h += '<div style="display:grid;grid-template-columns:48px repeat(7,1fr);min-width:600px"><div><b>MEZ</b></div>';
  tage.forEach((t,i) => h += '<div style="font-weight:700;padding:5px;text-align:center;'+(i===1?'background:#fef3c7;color:#b45309;border-radius:8px':'')+'">'+t+'</div>');
  for(let hr=7; hr<=19; hr++){
    h += '<div style="border-top:1px solid #eee;padding:4px;font-size:11px">'+String(hr).padStart(2,'0')+':00</div>';
    for(let d=0; d<7; d++){
      const hits = evs.filter(x => x.d===d && x.h===hr);
      h += '<div style="border-top:1px solid #eee;border-left:1px solid #eee;height:44px;padding:2px;cursor:pointer" onclick="if(event.target===this)editEv(null,'+d+','+hr+')">' +
        hits.map(x => '<div class="ev" onclick="editEv('+x.id+')" style="background:'+(x.c||'#fef3c7')+';border-color:'+(x.b||'#ea8c1e')+'">'+x.s+'–'+x.e+' '+x.t+'</div>').join('') + '</div>';
    }
  }
  document.getElementById('view').innerHTML = h + '</div>';
}
function editEv(id=null, defD=1, defH=9){
  const it = id ? evs.find(x=>x.id===id) : {id:Date.now(), d:defD, h:defH, s:String(defH).padStart(2,'0')+':00', e:String(defH+1).padStart(2,'0')+':00', t:'', c:'#fef3c7', b:'#ea8c1e'};
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  const days=['Mo 14.','Di 15.','Mi 16.','Do 17.','Fr 18.','Sa 19.','So 20.'].map((x,i)=>'<option value="'+i+'"'+(it.d===i?' selected':'')+'>'+x+'</option>').join('');
  m.innerHTML='<div class="box" style="max-width:360px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>'+(id?'✎ Termin bearbeiten':'+ Neuer Termin')+'</b><button onclick="modal.style.display=\'none\'" style="border:none;background:none;font-size:18px;cursor:pointer">✕</button></div><input id="et" value="'+it.t+'" placeholder="Titel..." style="width:100%;padding:8px;margin-bottom:8px"><select id="ed" style="width:100%;padding:8px;margin-bottom:8px">'+days+'</select><div style="display:flex;gap:6px;margin-bottom:10px"><input id="es" type="time" value="'+it.s+'" style="flex:1;padding:6px"><input id="ee" type="time" value="'+it.e+'" style="flex:1;padding:6px"></div><div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="saveModal('+it.id+')">✓ Speichern</button>'+(id?'<button class="btn" style="background:#e11d48" onclick="evs=evs.filter(x=>x.id!=='+it.id+');save();modal.style.display=\'none\';vCal()">🗑️</button>':'')+'</div></div>';
}
function saveModal(id){
  const t=et.value.trim(); if(!t)return;
  const obj={id, d:Number(ed.value), h:Number(es.value.split(':')[0]), s:es.value, e:ee.value, t, c:t.includes('VELOPLUS')?'#fee2e2':'#fef3c7', b:t.includes('VELOPLUS')?'#e11d48':'#ea8c1e'};
  const idx=evs.findIndex(x=>x.id===id); if(idx>=0)evs[idx]=obj; else evs.push(obj);
  save(); modal.style.display='none'; vCal();
}
function openPdfSync(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:380px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b style="color:#e11d48">📄 Timetool PDF Sync (Markus)</b><button onclick="modal.style.display=\'none\'" style="border:none;background:none;font-size:18px;cursor:pointer">✕</button></div><p style="font-size:12px;margin-bottom:10px">Wähle dein Veloplus-Timetool-PDF aus:</p><input type="file" accept=".pdf" onchange="alert(\'PDF erkannt!\');modal.style.display=\'none\';vCal()"></div>';
}
function vPutz(){ document.getElementById('view').innerHTML='<div class="box"><h3>✨ ADHS-Putzplan</h3><br><div class="ev">🍳 Küche: 5-Min-Sprint</div><div class="ev">🛋️ Wohnzimmer: 5 Dinge wegräumen</div></div>'; }
function vTodo(){ document.getElementById('view').innerHTML='<div class="box"><h3>✅ To-dos & Einkauf</h3><br><div class="ev">Turnzeug Tochter bereitstellen</div><div class="ev">🛒 Milch, Brot & Äpfel</div></div>'; }
function vMedis(){ document.getElementById('view').innerHTML='<div class="box"><h3>💊 Medis & Scan</h3><br><div class="ev">ADHS-Medi 30mg (Vorrat: 24 Stk.)</div></div>'; }
function vWissen(){ document.getElementById('view').innerHTML='<div class="box"><h3>📚 ADHS & Eltern-Ratgeber</h3><br><div class="ev">🧠 Aufschieberitis: 5-Minuten-Timer stellen.</div></div>'; }
function vWetter(){ document.getElementById('view').innerHTML='<div class="box"><h3>🌤️ Köniz (Di, 15. Dez)</h3><br><div class="ev">👧 Tochter: Winterjacke, Mütze & Schal</div></div>'; }
window.onload = vCal;
