let remList = JSON.parse(localStorage.getItem('fa_remlist_v1')) || [
  {id:1, t:'Turnzeug Tochter bereitstellen', d:2, time:'07:30', mode:'15', tone:'ring', ok:false},
  {id:2, t:'Klapp-Nachrichten prüfen', d:2, time:'17:00', mode:'allday', tone:'gong', ok:false}
];
let customToneData = localStorage.getItem('fa_tone_data') || '';
let customToneName = localStorage.getItem('fa_tone_name') || 'Kein eigener Ton gewählt';
function saveRemList(){ localStorage.setItem('fa_remlist_v1', JSON.stringify(remList)); }

window.playRingtone = function(t = 'ring'){
  if(t === 'custom' && customToneData){
    try { new Audio(customToneData).play(); return; } catch(e){}
  }
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const seq = t==='alarm' ? [880,660,880,660] : (t==='gong' ? [440,554,659] : [587,784,659,880]);
    seq.forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = t==='alarm' ? 'square' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.28, ctx.currentTime + i*0.24);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i*0.24 + 0.22);
      o.connect(g); g.connect(ctx.destination);
      o.start(ctx.currentTime + i*0.24); o.stop(ctx.currentTime + i*0.24 + 0.23);
    });
  } catch(e){}
};

window.loadPhoneTone = function(inp){
  if(!inp.files[0]) return;
  const f = inp.files[0];
  if(f.size > 1800000){ alert('Bitte eine kurze Ton-Datei unter 1.8 MB wählen.'); return; }
  const r = new FileReader();
  r.onload = () => {
    customToneData = r.result; customToneName = f.name;
    localStorage.setItem('fa_tone_data', customToneData);
    localStorage.setItem('fa_tone_name', customToneName);
    vErinnerung();
  };
  r.readAsDataURL(f);
};
window.vErinnerung = function(){
  const tage = ['Mo','Di','Mi','Do','Fr','Sa','So'];
  let h = '<div class="box" style="max-width:720px;margin:0 auto">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>⏰ Erinnerungen, To-dos & Wecker</h3><button class="btn" onclick="openRemModal()">+ Erinnerung / To-do</button></div>';
  h += '<div style="background:#f8fafc;border:1px solid #cbd5e1;padding:10px;border-radius:12px;margin-bottom:12px"><b>🎵 Smartphone-Klingelton verbinden:</b><div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;align-items:center"><label class="btn" style="background:#0284c7;cursor:pointer">📂 Ton vom Handy wählen<input type="file" accept="audio/*" style="display:none" onchange="loadPhoneTone(this)"></label><button class="btn" style="background:#16a34a" onclick="playRingtone(customToneData?\'custom\':\'ring\')">🔊 Test</button><small style="color:#475569">'+customToneName+'</small></div></div>';
  remList.forEach((x, i) => {
    const mTxt = x.mode==='allday' ? '☀️ Ganztägig (08:00 & '+x.time+')' : (x.mode==='0' ? '⏰ Pünktlich '+x.time : '⏰ '+x.mode+' Min. vor '+x.time);
    h += '<div class="ev" style="display:block;padding:10px;margin-bottom:8px;opacity:'+(x.ok?.55:1)+'"><div style="display:flex;justify-content:space-between;align-items:center"><label style="display:flex;gap:8px;align-items:center;cursor:pointer;flex:1"><input type="checkbox" '+(x.ok?'checked':'')+' onchange="remList['+i+'].ok=!remList['+i+'].ok;saveRemList();vErinnerung()"><b style="text-decoration:'+(x.ok?'line-through':'none')+'">'+x.t+'</b></label><div style="display:flex;gap:4px"><button class="btn" style="padding:3px 7px;background:#0284c7" onclick="openRemModal('+x.id+')">✎</button><button class="btn" style="padding:3px 7px;background:#e11d48" onclick="remList.splice('+i+',1);saveRemList();vErinnerung()">🗑️</button></div></div>';
    h += '<div style="font-size:11px;margin-top:5px;display:flex;justify-content:space-between;align-items:center"><span>📅 '+tage[x.d]+' • '+mTxt+'</span><button class="btn" style="padding:3px 8px;background:#2e6f40" onclick="evs.push({id:Date.now(),d:'+x.d+',s:\''+x.time+'\',e:\'18:00\',t:\'⏰ '+x.t+'\',c:\'#e0e7ff\',b:\'#4f46e5\'});save();vCal()">📅 In Kalender</button></div></div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
};

window.openRemModal = function(id = null){
  const it = id ? remList.find(x=>x.id===id) : {id:Date.now(), t:'', d:(new Date().getDay()+6)%7, time:'09:00', mode:'15', tone:customToneData?'custom':'ring', ok:false};
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:400px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>'+(id?'✎ Erinnerung / To-do bearbeiten':'⏰ Neue Erinnerung / To-do')+'</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div><input id="rmT" value="'+it.t+'" placeholder="Aufgabe / Erinnerung..." style="width:100%;padding:8px;margin-bottom:8px"><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><select id="rmD" style="padding:7px">'+['Mo','Di','Mi','Do','Fr','Sa','So'].map((n,i)=>'<option value="'+i+'"'+(i===it.d?' selected':'')+'>'+n+'</option>').join('')+'</select><input id="rmTm" type="time" value="'+it.time+'" style="padding:6px"></div><select id="rmMd" style="width:100%;padding:7px;margin-bottom:8px"><option value="0"'+(it.mode==='0'?' selected':'')+'>⏰ Pünktlich</option><option value="10"'+(it.mode==='10'?' selected':'')+'>⏰ 10 Min. vorher (zeitlich begrenzt)</option><option value="15"'+(it.mode==='15'?' selected':'')+'>⏰ 15 Min. ADHS-Puffer</option><option value="allday"'+(it.mode==='allday'?' selected':'')+'>☀️ Ganztägig (08:00 & Uhrzeit)</option></select><select id="rmTn" style="width:100%;padding:7px;margin-bottom:10px"><option value="ring"'+(it.tone==='ring'?' selected':'')+'>📱 Smartphone-Klingelton</option><option value="gong"'+(it.tone==='gong'?' selected':'')+'>🎵 Sanfter Gong</option><option value="alarm"'+(it.tone==='alarm'?' selected':'')+'>⏰ Klarer Wecker</option>'+(customToneData?'<option value="custom"'+(it.tone==='custom'?' selected':'')+'>📂 Eigener Handy-Ton ('+customToneName+')</option>':'')+'</select><div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="saveRemModal('+it.id+')">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button></div></div>';
};

window.saveRemModal = function(id){
  const t = rmT.value.trim(); if(!t) return;
  const obj = {id, t, d:Number(rmD.value), time:rmTm.value, mode:rmMd.value, tone:rmTn.value, ok:false};
  const idx = remList.findIndex(x=>x.id===id);
  if(idx >= 0) remList[idx] = obj; else remList.unshift(obj);
  saveRemList(); document.getElementById('modal').style.display='none'; vErinnerung();
};

setInterval(() => {
  const m = document.getElementById('augM');
  if(m && !document.getElementById('rmBtn')){ const b=document.createElement('button'); b.id='rmBtn'; b.textContent='⏰ Erinnerungen & Klingeltöne'; b.onclick=()=>{augD.style.display='none';vErinnerung();}; m.appendChild(b); }
  const now=new Date(), dIdx=(now.getDay()+6)%7, dStr=now.toISOString().split('T')[0], cMin=now.getHours()*60+now.getMinutes();
  const fired=JSON.parse(localStorage.getItem('fa_rm_fired')||'{}');
  remList.filter(x=>!x.ok && x.d===dIdx).forEach(x=>{
    const p=x.time.split(':'), sMin=Number(p[0])*60+Number(p[1]);
    const trs = x.mode==='allday' ? [480, sMin] : [sMin - Number(x.mode)];
    trs.forEach((tr, ti)=>{ const k=dStr+'_'+x.id+'_'+ti; if(cMin===tr && !fired[k]){ fired[k]=1; localStorage.setItem('fa_rm_fired',JSON.stringify(fired)); playRingtone(x.tone); if(typeof sendSmartPopup==='function')sendSmartPopup('⏰ Erinnerung ('+x.time+')',x.t); } });
  });
}, 1500);
