let uiCfg = JSON.parse(localStorage.getItem('fa_ui_v2')) || {col:'#ea8c1e', pad:'6px 10px', sz:'12px', order:[]};
let moveMode = false;

function initExtra(){
  const nav = document.querySelector('.nav');
  if(!nav) return;
  nav.style.background = uiCfg.col;
  if(!document.getElementById('scBtn')){
    [['scBtn','📸 Scan',openScanCal],['evBtn','🎉 Events',vEvents],['lyBtn','🎨 Layout',openLayoutModal]].forEach(([id,txt,fn])=>{
      const b = document.createElement('button'); b.id = id; b.textContent = txt; b.onclick = fn; nav.appendChild(b);
    });
  }
  const btns = Array.from(nav.querySelectorAll('button'));
  if(uiCfg.order.length) uiCfg.order.forEach(t => { const f = btns.find(b => b.textContent === t); if(f) nav.appendChild(f); });
  nav.querySelectorAll('button').forEach((b, idx) => {
    b.style.padding = uiCfg.pad; b.style.fontSize = uiCfg.sz;
    b.style.border = moveMode ? '2px dashed #fff' : 'none';
    if(moveMode) b.onclick = e => {
      e.preventDefault();
      const all = Array.from(nav.querySelectorAll('button'));
      nav.insertBefore(all[(idx + 1) % all.length], b);
      uiCfg.order = Array.from(nav.querySelectorAll('button')).map(x => x.textContent);
      localStorage.setItem('fa_ui_v2', JSON.stringify(uiCfg));
    };
  });
}

function openScanCal(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="max-width:430px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>📸 Schulplan / Termin-Zettel scannen</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
    '<input type="file" accept="image/*" capture="environment" onchange="if(this.files[0]){scImg.src=URL.createObjectURL(this.files[0]);scImg.style.display=\'block\'}" style="margin-bottom:8px;font-size:12px">' +
    '<img id="scImg" style="display:none;max-height:170px;width:100%;object-fit:contain;border-radius:10px;border:1px solid #cbd5e1;margin-bottom:8px">' +
    '<input id="scT" placeholder="Titel vom Zettel (z.B. Elternabend, Waldmorgen)..." style="width:100%;padding:8px;margin-bottom:8px">' +
    '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:10px"><select id="scD" style="padding:7px"><option value="0">Mo 14.</option><option value="1" selected>Di 15.</option><option value="2">Mi 16.</option><option value="3">Do 17.</option><option value="4">Fr 18.</option><option value="5">Sa 19.</option><option value="6">So 20.</option></select><input id="scS" type="time" value="08:30" style="padding:6px"><input id="scE" type="time" value="11:30" style="padding:6px"></div>' +
    '<div style="display:flex;gap:6px"><button class="btn" style="flex:1;background:#2e6f40" onclick="if(scT.value){evs.push({id:Date.now(),d:Number(scD.value),s:scS.value,e:scE.value,t:\'🏫 \'+scT.value,c:\'#dcfce7\',b:\'#16a34a\'});save();modal.style.display=\'none\';vCal()}">✓ In Kalender übernehmen</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button></div></div>';
}

function openLayoutModal(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display = 'flex';
  const cols = [['🟠 Orange','#ea8c1e'],['🌲 Grün','#2e6f40'],['🌊 Blau','#0284c7'],['🍇 Beere','#9333ea'],['🌑 Dunkel','#1e293b']];
  m.innerHTML = '<div class="box" style="max-width:380px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>🎨 Oberfläche & Buttons</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
    '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">' + cols.map(([n,c])=>'<button class="btn" style="background:'+c+'" onclick="uiCfg.col=\''+c+'\';localStorage.setItem(\'fa_ui_v2\',JSON.stringify(uiCfg));initExtra()">'+n+'</button>').join('') + '</div>' +
    '<div style="display:flex;gap:5px;margin-bottom:10px"><button class="btn" onclick="uiCfg.pad=\'5px 8px\';uiCfg.sz=\'11px\';localStorage.setItem(\'fa_ui_v2\',JSON.stringify(uiCfg));initExtra()">Klein</button><button class="btn" onclick="uiCfg.pad=\'6px 10px\';uiCfg.sz=\'12px\';localStorage.setItem(\'fa_ui_v2\',JSON.stringify(uiCfg));initExtra()">Normal</button><button class="btn" onclick="uiCfg.pad=\'9px 14px\';uiCfg.sz=\'14px\';localStorage.setItem(\'fa_ui_v2\',JSON.stringify(uiCfg));initExtra()">Gross</button></div>' +
    '<button class="btn" style="width:100%;background:'+(moveMode?'#16a34a':'#d97706')+';margin-bottom:6px" onclick="moveMode=!moveMode;modal.style.display=\'none\';initExtra();if(!moveMode)location.reload()">'+(moveMode?'✓ Fertig & speichern':'🔀 Buttons verschieben')+'</button>' +
    '<button class="btn" style="width:100%;background:#94a3b8" onclick="localStorage.removeItem(\'fa_ui_v2\');location.reload()">↺ Standard</button></div>';
}

let famEvs = JSON.parse(localStorage.getItem('fa_famev_v2')) || [{id:1,t:'🎂 Geburtstag Gotti',date:'2026-12-20',time:'14:00',ort:'Bern',pack:'Fotokalender'},{id:2,t:'🌲 Waldweihnacht Schule',date:'2026-12-18',time:'17:30',ort:'Wabern',pack:'Laterne, warme Schuhe'}];
function vEvents(){
  let h = '<div class="box" style="max-width:700px;margin:0 auto"><div style="display:flex;justify-content:space-between;margin-bottom:12px"><h3>🎉 Familien-Eventplaner</h3><button class="btn" onclick="let t=prompt(\'Event:\'),d=prompt(\'Datum (YYYY-MM-DD):\',\'2026-12-20\'),tm=prompt(\'Zeit:\',\'14:00\'),o=prompt(\'Ort:\',\'Wabern\'),p=prompt(\'Mitnehmen:\',\'\');if(t&&d){famEvs.push({id:Date.now(),t,date:d,time:tm,ort:o,pack:p});localStorage.setItem(\'fa_famev_v2\',JSON.stringify(famEvs));vEvents()}">+ Event</button></div>';
  famEvs.forEach((ev,i)=>{
    const diff = Math.ceil((new Date(ev.date+'T12:00:00') - new Date()) / 86400000);
    h += '<div class="ev" style="display:block;padding:12px;margin-bottom:8px;background:#fdf2f8;border-color:#db2777"><div style="display:flex;justify-content:space-between"><b>'+ev.t+'</b><span style="background:#db2777;color:#fff;padding:2px 8px;border-radius:8px;font-size:11px">'+(diff>=0?'In '+diff+' Tagen':'Vorbei')+'</span></div><div style="font-size:12px;margin:4px 0">📅 '+ev.date+' • ⏰ '+ev.time+' • 📍 '+ev.ort+'<br>🎒 '+ev.pack+'</div><button class="btn" style="background:#2e6f40" onclick="evs.push({id:Date.now(),d:(new Date(\''+ev.date+'T12:00:00\').getDay()+6)%7,s:\''+ev.time+'\',e:\'18:00\',t:\''+ev.t+'\',c:\'#fce7f3\',b:\'#db2777\'});save();vCal()">📅 In Kalender</button> <button class="btn" style="background:#e11d48" onclick="famEvs.splice('+i+',1);localStorage.setItem(\'fa_famev_v2\',JSON.stringify(famEvs));vEvents()">🗑️</button></div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
}

setInterval(initExtra, 800);
