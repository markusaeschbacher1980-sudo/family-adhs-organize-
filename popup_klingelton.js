let ringLoop = null, audioCtx = null;
document.addEventListener('touchstart', () => {
  if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if(audioCtx.state === 'suspended') audioCtx.resume();
}, {passive:true});

window.stopAlarmSound = function(){
  if(ringLoop){ clearInterval(ringLoop); ringLoop = null; }
  const b = document.getElementById('popBanner'); if(b) b.style.display = 'none';
};

window.sendSmartPopup = function(title, body){
  stopAlarmSound();
  const playOnce = () => {
    const custom = localStorage.getItem('fa_tone_data');
    if(custom){ try { new Audio(custom).play(); return; } catch(e){} }
    try {
      const ctx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      [587, 784, 659, 880].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = f; g.gain.setValueAtTime(0.3, ctx.currentTime + i*0.22);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i*0.22 + 0.2);
        o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + i*0.22); o.stop(ctx.currentTime + i*0.22 + 0.21);
      });
    } catch(e){}
  };
  playOnce();
  ringLoop = setInterval(playOnce, 3500);
  if('Notification' in window && Notification.permission === 'granted') try { new Notification(title, {body}); } catch(e){}
  let p = document.getElementById('popBanner') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'popBanner',style:'position:fixed;top:14px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;border:2px solid #4f46e5;padding:14px;border-radius:16px;z-index:9999;box-shadow:0 12px 30px rgba(0,0,0,.4);display:flex;flex-direction:column;gap:8px;width:92vw;max-width:390px'}));
  p.style.display = 'flex';
  p.innerHTML = '<div><b style="color:#a5b4fc">🔔 '+title+'</b><div style="font-size:13px">'+body+'</div></div><div style="display:flex;gap:8px"><button onclick="stopAlarmSound();setTimeout(()=>sendSmartPopup(\'Schlummern\',\''+body.replace(/'/g,'')+'\'),300000)" style="flex:1;background:#334155;color:#fff;border:none;padding:8px;border-radius:10px;font-weight:700">💤 +5 Min.</button><button onclick="stopAlarmSound()" style="flex:1;background:#e11d48;color:#fff;border:none;padding:8px;border-radius:10px;font-weight:700">⏹ Stopp</button></div>';
};
