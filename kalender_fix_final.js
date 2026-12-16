let selTone = localStorage.getItem('fa_tone_ok') || 'marimba';
let actx = null;
function unlockSound(){ try { if(!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if(actx.state === 'suspended') actx.resume(); } catch(e){} }
document.addEventListener('touchstart', unlockSound, {passive:true});
document.addEventListener('click', unlockSound, {passive:true});

window.playRingtone = function(type = selTone){
  unlockSound(); if(!actx) return;
  const tones = { marimba:[523,659,784,1046], iphone:[587,784,659,880], gong:[440,554,659], alarm:[880,660,880,660] };
  (tones[type] || tones.marimba).forEach((f, i) => {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type === 'alarm' ? 'square' : 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0.32, actx.currentTime + i * 0.2);
    g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + i * 0.2 + 0.18);
    o.connect(g); g.connect(actx.destination); o.start(actx.currentTime + i * 0.2); o.stop(actx.currentTime + i * 0.2 + 0.19);
  });
};

let kOff = 0;
window.vCal = function(){
  const now = new Date(), mon = new Date(now);
  mon.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const allDays = ['Mo','Di','Mi','Do','Fr','Sa','So'].map((l, i) => {
    const d = new Date(mon); d.setDate(mon.getDate() + i);
    return {l, n:String(d.getDate()), i, isT: d.toDateString() === now.toDateString()};
  });
  const mob = window.innerWidth <= 820;
  const vis = mob ? allDays.slice(kOff, kOff + 3) : allDays;
  const cols = [['#dbeafe','#2563eb'],['#dcfce7','#16a34a'],['#e0e7ff','#4f46e5'],['#fef3c7','#d97706']];

  let h = '<div style="max-width:960px;margin:0 auto;background:#fff">';
  if(mob) h += '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 12px"><button class="btn" style="padding:4px 12px;background:#f1f5f9;color:#0f172a" onclick="kOff=Math.max(0,kOff-1);vCal()">◀</button><small style="font-weight:700;color:#475569">Woche • Heute: '+now.getDate()+'.12.</small><button class="btn" style="padding:4px 12px;background:#f1f5f9;color:#0f172a" onclick="kOff=Math.min(4,kOff+1);vCal()">▶</button></div>';
  h += '<div style="display:grid;grid-template-columns:48px repeat('+vis.length+',1fr);border-bottom:1px solid #e2e8f0;padding:6px 0"><div style="font-size:10px;color:#94a3b8;text-align:center;padding-top:10px">24H</div>';
  vis.forEach(d => { h += '<div style="text-align:center"><div style="font-size:11px;font-weight:600;color:'+(d.isT?'#4f46e5':'#64748b')+'">'+d.l+'</div><div style="width:28px;height:28px;line-height:28px;margin:2px auto 0;border-radius:50%;font-size:13px;font-weight:800;background:'+(d.isT?'#4f46e5':'transparent')+';color:'+(d.isT?'#fff':'#0f172a')+'">'+d.n+'</div></div>'; });
  h += '</div><div style="display:grid;grid-template-columns:48px repeat('+vis.length+',1fr);height:1104px;overflow-y:auto"><div>';
  for(let hr=0;hr<=23;hr++) h += '<div style="height:46px;padding:2px 6px 0 0;font-size:10px;color:#94a3b8;text-align:right">'+String(hr).padStart(2,'0')+':00</div>';
  h += '</div>';
  vis.forEach(d => {
    h += '<div style="position:relative;border-left:1px solid #f1f5f9;height:1104px">';
    for(let hr=0;hr<=23;hr++) h += '<div style="height:46px;border-top:1px solid #f1f5f9;cursor:pointer" onclick="editEv(null,'+d.i+','+hr+')"></div>';
    evs.filter(x => x.d === d.i).forEach((x, idx) => {
      const p1=x.s.split(':'), p2=x.e.split(':'), h1=Number(p1[0])+Number(p1[1])/60, h2=Number(p2[0])+Number(p2[1])/60;
      const [bg, bd] = cols[idx % cols.length];
      h += '<div onclick="editEv('+x.id+')" style="position:absolute;left:3px;right:3px;top:'+(h1*46)+'px;height:'+Math.max((h2-h1)*46,30)+'px;background:'+bg+';border-left:3.5px solid '+bd+';color:#0f172a;border-radius:7px;padding:4px 6px;font-size:11px;font-weight:700;cursor:pointer;overflow:hidden">'+x.t+'<div style="font-size:10px;font-weight:500;color:#475569">'+x.s+'–'+x.e+'</div></div>';
    });
    h += '</div>';
  });
  document.getElementById('view').innerHTML = h + '</div></div>';
};

window.editEv = function(id=null, defD=2, defH=9){
  const it = id ? evs.find(x=>x.id===id) : {id:Date.now(), d:defD, s:String(defH).padStart(2,'0')+':00', e:String(Math.min(defH+1,23)).padStart(2,'0')+':00', t:'', tone:selTone};
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:400px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>'+(id?'✎ Termin bearbeiten':'+ Neuer Termin')+'</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div><input id="eT" value="'+it.t+'" placeholder="Termin-Titel..." style="width:100%;padding:9px;margin-bottom:8px"><select id="eD" style="width:100%;padding:8px;margin-bottom:8px">'+['Mo','Di','Mi','Do','Fr','Sa','So'].map((n,i)=>'<option value="'+i+'"'+(i===it.d?' selected':'')+'>'+n+'</option>').join('')+'</select><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><input id="eS" type="time" value="'+it.s+'" style="padding:7px"><input id="eE" type="time" value="'+it.e+'" style="padding:7px"></div><div style="display:flex;gap:6px;margin-bottom:10px"><select id="eTn" onchange="selTone=this.value;localStorage.setItem(\'fa_tone_ok\',selTone);playRingtone(selTone)" style="flex:1;padding:7px"><option value="marimba"'+(selTone==='marimba'?' selected':'')+'>🎶 Marimba-Melodie</option><option value="iphone"'+(selTone==='iphone'?' selected':'')+'>📱 iPhone-Dreiklang</option><option value="gong"'+(selTone==='gong'?' selected':'')+'>🎵 Sanfter Gong</option><option value="alarm"'+(selTone==='alarm'?' selected':'')+'>⏰ Klarer Wecker</option></select><button class="btn" style="background:#16a34a" onclick="playRingtone(eTn.value)">🔊</button></div><div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="if(eT.value.trim()){const o={id:'+it.id+',d:Number(eD.value),s:eS.value,e:eE.value,t:eT.value.trim()};const i=evs.findIndex(x=>x.id==='+it.id+');if(i>=0)evs[i]=o;else evs.push(o);save();modal.style.display=\'none\';vCal()}">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button>'+(id?'<button class="btn" style="background:#e11d48" onclick="evs=evs.filter(x=>x.id!=='+it.id+');save();modal.style.display=\'none\';vCal()">🗑️</button>':'')+'</div></div>';
};
vCal();
