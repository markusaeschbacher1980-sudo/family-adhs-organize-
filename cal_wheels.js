window.makeW = function(id, max, def, pad=true, st=0){
  let s = '<select id="'+id+'" size="3" style="padding:3px 6px;border-radius:8px;border:1px solid #cbd5e1;font-weight:800">';
  for(let i=st; i<=max; i++){ const v=pad?String(i).padStart(2,'0'):String(i); s+='<option value="'+v+'"'+(Number(v)===Number(def)?' selected':'')+'>'+v+'</option>'; }
  return s + '</select>';
};

window.editEv = function(id=null, defD=1, defH=9){
  const it = id ? evs.find(x=>x.id===id) : {id:Date.now(), d:defD, s:String(defH).padStart(2,'0')+':00', e:String(Math.min(defH+1,20)).padStart(2,'0')+':00', t:'', b:'#ea8c1e'};
  sCol = it.b || '#ea8c1e';
  const p1 = it.s.split(':'), p2 = it.e.split(':');
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  const wDays = ['Mo','Di','Mi','Do','Fr','Sa','So'].map((n,i)=>'<label style="background:#fff;border:1px solid #cbd5e1;padding:4px 7px;border-radius:8px;font-size:11px;font-weight:700;cursor:pointer"><input type="checkbox" class="wdChk" value="'+i+'" '+(i===it.d?'checked':'')+'> '+n+'</label>').join('');
  const dots = fCols.map(c=>'<span onclick="sCol=\''+c+'\';document.querySelectorAll(\'.cd\').forEach(z=>z.style.borderColor=\'transparent\');this.style.borderColor=\'#000\'" class="cd" style="width:19px;height:19px;border-radius:50%;background:'+c+';display:inline-block;cursor:pointer;border:2px solid '+(c===sCol?'#000':'transparent')+'"></span>').join('');
  m.innerHTML = '<div class="box" style="max-width:400px"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><b>'+(id?'✎ Termin bearbeiten':'+ Neuer Termin')+'</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
    '<input id="et" value="'+it.t+'" placeholder="Titel..." style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:8px">' +
    '<div style="background:#faf3dd;padding:7px;border-radius:10px;margin-bottom:8px"><small><b>📅 Datum (Drehrad)</b></small><div style="margin-top:3px">'+makeW('wd',31,14+it.d,true,1)+'.'+makeW('wm',12,12,true,1)+'.'+makeW('wy',2028,2026,false,2025)+'</div></div>' +
    '<div style="background:#faf3dd;padding:7px;border-radius:10px;margin-bottom:8px"><small><b>⏱ Zeit-Drehräder (Von – Bis)</b></small><div style="display:flex;justify-content:space-around;margin-top:3px"><div>Von: '+makeW('wh1',23,p1[0])+':'+makeW('wm1',59,p1[1])+'</div><div>Bis: '+makeW('wh2',23,p2[0])+':'+makeW('wm2',59,p2[1])+'</div></div></div>' +
    '<div style="background:#faf3dd;padding:7px;border-radius:10px;margin-bottom:8px"><small><b>🔁 Tage wählen (einzeln / wiederkehrend):</b></small><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px">'+wDays+'</div></div>' +
    '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">'+dots+'</div>' +
    '<div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="saveWheelEv('+it.id+','+(id?1:0)+')">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button>'+(id?'<button class="btn" style="background:#e11d48" onclick="evs=evs.filter(x=>x.id!=='+it.id+');save();modal.style.display=\'none\';vCal()">🗑️</button>':'')+'</div></div>';
};

window.saveWheelEv = function(id, isEdit){
  const t=et.value.trim(); if(!t)return;
  const s=wh1.value+':'+wm1.value, e=wh2.value+':'+wm2.value, bg=sCol+'22';
  const selDays = Array.from(document.querySelectorAll('.wdChk:checked')).map(c=>Number(c.value));
  if(isEdit){ evs = evs.filter(x=>x.id!==id); }
  const daysToSave = selDays.length ? selDays : [((new Date(Number(wy.value),Number(wm.value)-1,Number(wd.value),12).getDay()+6)%7)];
  daysToSave.forEach((d,i)=>evs.push({id:Date.now()+i, d, s, e, t, c:bg, b:sCol}));
  save(); modal.style.display='none'; vCal();
};
