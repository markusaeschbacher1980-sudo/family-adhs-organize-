let wTone = localStorage.getItem('fa_wtone') || 'marimba';
let wCtx = null, wLoop = null;

function unlockW(){
  try {
    if(!wCtx) wCtx = new (window.AudioContext || window.webkitAudioContext)();
    if(wCtx.state === 'suspended') wCtx.resume();
  } catch(e){}
}
document.addEventListener('touchstart', unlockW, {passive:true});
document.addEventListener('click', unlockW, {passive:true});

window.playW = function(t = wTone){
  unlockW();
  if(!wCtx) return;
  const tones = { marimba:[523,659,784,1046], iphone:[587,784,659,880], gong:[440,554,659], alarm:[880,660,880,660] };
  (tones[t] || tones.marimba).forEach((f, i) => {
    const o = wCtx.createOscillator(), g = wCtx.createGain();
    o.type = t === 'alarm' ? 'square' : 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0.32, wCtx.currentTime + i * 0.2);
    g.gain.exponentialRampToValueAtTime(0.001, wCtx.currentTime + i * 0.2 + 0.18);
    o.connect(g); g.connect(wCtx.destination);
    o.start(wCtx.currentTime + i * 0.2); o.stop(wCtx.currentTime + i * 0.2 + 0.19);
  });
};

window.triggerWPopup = function(title, text){
  if(wLoop) clearInterval(wLoop);
  playW();
  wLoop = setInterval(() => playW(), 3500);
  let p = document.getElementById('wPop') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'wPop',style:'position:fixed;top:14px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;border:2px solid #4f46e5;padding:14px;border-radius:16px;z-index:9999;box-shadow:0 12px 30px rgba(0,0,0,.4);width:92vw;max-width:390px'}));
  p.style.display = 'block';
  p.innerHTML = '<b style="color:#a5b4fc">🔔 '+title+'</b><div style="font-size:13px;margin:4px 0 10px">'+text+'</div><button onclick="clearInterval(wLoop);wLoop=null;wPop.style.display=\'none\'" style="width:100%;background:#e11d48;color:#fff;border:none;padding:9px;border-radius:10px;font-weight:700;cursor:pointer">⏹ Wecker stoppen</button>';
};

window.openWeckerBox = function(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="max-width:390px;width:100%"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>🔔 Wecker & Klingelton</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px">✕</button></div>' +
    '<select id="wSel" onchange="wTone=this.value;localStorage.setItem(\'fa_wtone\',wTone);playW(wTone)" style="width:100%;padding:9px;margin-bottom:10px"><option value="marimba"'+(wTone==='marimba'?' selected':'')+'>🎶 Marimba-Melodie</option><option value="iphone"'+(wTone==='iphone'?' selected':'')+'>📱 iPhone-Dreiklang</option><option value="gong"'+(wTone==='gong'?' selected':'')+'>🎵 Sanfter Gong</option><option value="alarm"'+(wTone==='alarm'?' selected':'')+'>⏰ Klarer Wecker</option></select>' +
    '<button class="btn" style="width:100%;background:#16a34a;margin-bottom:8px" onclick="triggerWPopup(\'Wecker-Test\',\'Dein Klingelton & Pop-up funktionieren!\')">🔊 Klingelton & Pop-up testen</button>' +
    '<button class="btn" style="width:100%;background:#94a3b8" onclick="modal.style.display=\'none\'">Fertig</button></div>';
};

setInterval(() => {
  const p = document.getElementById('pnl');
  if(p && !document.getElementById('wkBtn')){
    const b = document.createElement('button'); b.id = 'wkBtn'; b.textContent = '🔔 Wecker & Klingelton';
    b.onclick = () => { drw.style.display = 'none'; openWeckerBox(); };
    p.appendChild(b);
  }
  const now = new Date(), dIdx = (now.getDay()+6)%7, dStr = now.toISOString().split('T')[0], cMin = now.getHours()*60 + now.getMinutes();
  const fired = JSON.parse(localStorage.getItem('fa_wfired') || '{}');
  if(typeof remList !== 'undefined'){
    remList.filter(x => !x.ok && x.d === dIdx).forEach(x => {
      const sp = x.time.split(':'), sMin = Number(sp[0])*60 + Number(sp[1]);
      const trs = x.mode === 'allday' ? [480, sMin] : [sMin - 15, sMin];
      trs.forEach((tr, i) => {
        const k = dStr + '_' + x.id + '_' + i;
        if(cMin === tr && !fired[k]){ fired[k] = 1; localStorage.setItem('fa_wfired', JSON.stringify(fired)); triggerWPopup('Erinnerung ('+x.time+')', x.t); }
      });
    });
  }
}, 2000);
