let alCfg = JSON.parse(localStorage.getItem('fa_al_v1')) || {on:true, pre:10, tone:'gong', fired:{}};
function saveAl(){ localStorage.setItem('fa_al_v1', JSON.stringify(alCfg)); }

function ringTone(type = alCfg.tone){
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    (type==='alarm'?[880,880,880]:(type==='doppel'?[523,659]:[440,554,659])).forEach((f, i) => {
      const o=ctx.createOscillator(), g=ctx.createGain();
      o.type=type==='alarm'?'square':'sine'; o.frequency.value=f;
      g.gain.setValueAtTime(0.25, ctx.currentTime+i*0.28); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+i*0.28+0.25);
      o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime+i*0.28); o.stop(ctx.currentTime+i*0.28+0.26);
    });
  } catch(e){}
}

function sendSmartPopup(title, body){
  ringTone();
  if('Notification' in window && Notification.permission === 'granted') new Notification(title, {body});
  let p = document.getElementById('popBanner') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'popBanner',style:'position:fixed;top:14px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;border:2px solid #ea8c1e;padding:12px 16px;border-radius:16px;z-index:9999;box-shadow:0 12px 28px rgba(0,0,0,.35);display:flex;align-items:center;gap:10px;max-width:92vw'}));
  p.style.display = 'flex';
  p.innerHTML = '<div><b style="color:#fbbf24">🔔 '+title+'</b><div style="font-size:12px">'+body+'</div></div><button onclick="popBanner.style.display=\'none\'" style="border:none;background:#ea8c1e;color:#fff;padding:5px 10px;border-radius:10px;font-weight:700;cursor:pointer">OK ✕</button>';
}
function openAlarmModal(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex'; const perm=('Notification' in window)?Notification.permission:'unsupported';
  m.innerHTML='<div class="box" style="max-width:400px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>🔔 Wecker, Klingelton & Pop-up</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div><button class="btn" style="width:100%;background:'+(perm==='granted'?'#16a34a':'#0284c7')+';padding:10px;margin-bottom:10px" onclick="if(\'Notification\' in window)Notification.requestPermission().then(()=>openAlarmModal())">'+(perm==='granted'?'✅ Smartphone Pop-ups aktiv':'📲 Smartphone Pop-ups erlauben')+'</button><div style="background:#faf3dd;padding:10px;border-radius:12px;margin-bottom:10px"><label style="font-weight:700;font-size:12px"><input type="checkbox" '+(alCfg.on?'checked':'')+' onchange="alCfg.on=this.checked;saveAl()"> Termine, Events & To-dos überwachen</label><select onchange="alCfg.pre=Number(this.value);saveAl()" style="width:100%;padding:6px;margin-top:6px"><option value="0"'+(alCfg.pre===0?' selected':'')+'>Pünktlich (0 Min.)</option><option value="10"'+(alCfg.pre===10?' selected':'')+'>10 Min. vorher</option><option value="15"'+(alCfg.pre===15?' selected':'')+'>15 Min. Losgeh-Puffer</option></select><div style="display:flex;gap:6px;margin-top:6px"><select id="alTone" onchange="alCfg.tone=this.value;saveAl()" style="flex:1;padding:6px"><option value="gong"'+(alCfg.tone==='gong'?' selected':'')+'>🎵 Sanfter Gong</option><option value="doppel"'+(alCfg.tone==='doppel'?' selected':'')+'>🔔 Doppel-Signal</option><option value="alarm"'+(alCfg.tone==='alarm'?' selected':'')+'>⏰ Klarer Wecker</option></select><button class="btn" onclick="ringTone(alTone.value)">🔊 Test</button></div></div><button class="btn" style="width:100%;background:#ea8c1e;margin-bottom:6px" onclick="sendSmartPopup(\'Test-Erinnerung\',\'Wecker & Pop-up auf dem Smartphone aktiv!\')">⚡ Pop-up & Alarm testen</button><button class="btn" style="width:100%;background:#94a3b8" onclick="modal.style.display=\'none\'">Schliessen</button></div>';
}

setInterval(() => {
  const nav = document.querySelector('.nav');
  if(nav && !document.getElementById('alBtn')){ const b=document.createElement('button'); b.id='alBtn'; b.textContent='🔔 Wecker'; b.onclick=openAlarmModal; nav.appendChild(b); }
  if(!alCfg.on) return;
  const now=new Date(), dIdx=(now.getDay()+6)%7, dStr=now.toISOString().split('T')[0], cMin=now.getHours()*60+now.getMinutes();
  const chk=(k,t,lbl)=>{ if(!t||alCfg.fired[dStr+k])return; const p=t.split(':'); if(cMin===Number(p[0])*60+Number(p[1])-alCfg.pre){ alCfg.fired[dStr+k]=1; saveAl(); sendSmartPopup('Erinnerung ('+t+' Uhr)',lbl); } };
  if(typeof evs!=='undefined') evs.filter(x=>x.d===dIdx).forEach(x=>chk('ev'+x.id,x.s,'📅 Termin: '+x.t));
  if(typeof famEvs!=='undefined') famEvs.filter(x=>x.date===dStr).forEach(x=>chk('fe'+x.id,x.time,'🎉 Event: '+x.t));
  if(typeof td!=='undefined') td.forEach((txt,i)=>{ const m=txt.match(/(\d{1,2}:\d{2})/); if(m)chk('td'+i,m[1],'✅ To-do: '+txt); });
}, 2000);
