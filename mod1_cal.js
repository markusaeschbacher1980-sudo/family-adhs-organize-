const fCols = ['#ea8c1e','#2e6f40','#15803d','#0d9488','#2563eb','#4338ca','#9333ea','#db2777','#e11d48','#d97706','#78350f','#475569'];
let sCol = '#e11d48', sortF = false;

window.vCal = function(){
  const tage = ['Mo 14.','Di 15.','Mi 16.','Do 17.','Fr 18.','Sa 19.','So 20.'];
  const list = [...evs];
  if(sortF) list.sort((a,b)=>(a.b||'').localeCompare(b.b||''));
  let h = '<div class="box"><div style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap"><button class="btn" onclick="editEv()">+ Termin</button><button class="btn" style="background:#e11d48" onclick="openPdfSync()">📄 Timetool PDF Sync</button><button class="btn" style="background:#7c3aed" onclick="sortF=!sortF;vCal()">🎨 Farbe</button></div>';
  h += '<div style="display:grid;grid-template-columns:48px repeat(7,1fr);min-width:600px"><div><b>MEZ</b></div>';
  tage.forEach((t,i) => h += '<div style="font-weight:700;padding:5px;text-align:center;'+(i===1?'background:#fef3c7;color:#b45309;border-radius:8px':'')+'">'+t+'</div>');
  h += '<div style="grid-column:1;display:flex;flex-direction:column">';
  for(let hr=7; hr<=19; hr++) h += '<div style="height:44px;border-top:1px solid #eee;padding:4px;font-size:11px">'+String(hr).padStart(2,'0')+':00</div>';
  h += '</div>';
  for(let d=0; d<7; d++){
    h += '<div style="position:relative;border-left:1px solid #eee;height:572px">';
    for(let hr=7; hr<=19; hr++) h += '<div style="height:44px;border-top:1px solid #eee;cursor:pointer" onclick="editEv(null,'+d+','+hr+')"></div>';
    list.filter(x => x.d===d).forEach(x => {
      const p1 = x.s.split(':'), p2 = x.e.split(':');
      const h1 = Number(p1[0]) + Number(p1[1])/60, h2 = Number(p2[0]) + Number(p2[1])/60;
      const top = Math.max((h1 - 7) * 44, 0), ht = Math.max((h2 - h1) * 44, 24);
      h += '<div onclick="editEv('+x.id+')" style="position:absolute;left:3px;right:3px;top:'+top+'px;height:'+ht+'px;background:'+(x.c||'#fef3c7')+';border-left:4px solid '+(x.b||'#ea8c1e')+';border-radius:8px;padding:4px 6px;font-size:11px;font-weight:700;cursor:pointer;overflow:hidden;box-shadow:0 2px 4px rgba(0,0,0,.06)">'+x.s+'–'+x.e+'<br>'+x.t+'</div>';
    });
    h += '</div>';
  }
  document.getElementById('view').innerHTML = h + '</div></div>';
};

window.editEv = function(id=null, defD=1, defH=9){
  const it = id ? evs.find(x=>x.id===id) : {id:Date.now(), d:defD, s:String(defH).padStart(2,'0')+':00', e:String(Math.min(defH+1,20)).padStart(2,'0')+':00', t:'', c:'#fee2e2', b:'#e11d48'};
  sCol = it.b || '#ea8c1e';
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  const days=['Mo 14.','Di 15.','Mi 16.','Do 17.','Fr 18.','Sa 19.','So 20.'].map((x,i)=>'<option value="'+i+'"'+(it.d===i?' selected':'')+'>'+x+'</option>').join('');
  const dots=fCols.map(c=>'<span onclick="sCol=\''+c+'\';document.querySelectorAll(\'.cd\').forEach(z=>z.style.borderColor=\'transparent\');this.style.borderColor=\'#000\'" class="cd" style="width:20px;height:20px;border-radius:50%;background:'+c+';display:inline-block;cursor:pointer;border:2px solid '+(c===sCol?'#000':'transparent')+'"></span>').join('');
  m.innerHTML='<div class="box" style="max-width:380px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>'+(id?'✎ Termin / Schicht bearbeiten':'+ Neuer Termin')+'</b><button onclick="modal.style.display=\'none\'" style="border:none;background:none;font-size:18px;cursor:pointer">✕</button></div><input id="et" value="'+it.t+'" placeholder="Titel..." style="width:100%;padding:8px;margin-bottom:8px"><select id="ed" style="width:100%;padding:8px;margin-bottom:8px">'+days+'</select><div style="display:flex;gap:6px;margin-bottom:8px"><input id="es" type="time" value="'+it.s+'" style="flex:1;padding:6px"><input id="ee" type="time" value="'+it.e+'" style="flex:1;padding:6px"></div><select id="er" style="width:100%;padding:7px;margin-bottom:8px"><option value="1">Einmalig</option><option value="5">🔁 Mo–Fr (Woche)</option></select><div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">'+dots+'</div><div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="saveModal('+it.id+')">✓ Speichern</button>'+(id?'<button class="btn" style="background:#e11d48" onclick="evs=evs.filter(x=>x.id!=='+it.id+');save();modal.style.display=\'none\';vCal()">🗑️</button>':'')+'</div></div>';
};

window.saveModal = function(id){
  const t=et.value.trim(); if(!t)return;
  const rep=Number(er.value), bg=sCol+'22';
  if(rep===5){ for(let i=0;i<5;i++) evs.push({id:Date.now()+i, d:i, s:es.value, e:ee.value, t, c:bg, b:sCol}); }
  else {
    const obj={id, d:Number(ed.value), s:es.value, e:ee.value, t, c:bg, b:sCol};
    const idx=evs.findIndex(x=>x.id===id); if(idx>=0)evs[idx]=obj; else evs.push(obj);
  }
  save(); modal.style.display='none'; vCal();
};
vCal();
