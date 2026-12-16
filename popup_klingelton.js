let ringLoop = null;
window.stopAlarmSound = function(){
  if(ringLoop){ clearInterval(ringLoop); ringLoop = null; }
  const b = document.getElementById('popBanner');
  if(b) b.style.display = 'none';
};

window.sendSmartPopup = function(title, body, toneOverride = null){
  stopAlarmSound();
  const savedTone = toneOverride || (localStorage.getItem('fa_tone_data') ? 'custom' : (JSON.parse(localStorage.getItem('fa_al_v1')||'{}').tone || 'ring'));
  const playOnce = () => {
    if(typeof playRingtone === 'function') playRingtone(savedTone);
    else if(typeof ringTone === 'function') ringTone(savedTone);
  };
  playOnce();
  ringLoop = setInterval(playOnce, 4000);
  setTimeout(stopAlarmSound, 30000);

  if('Notification' in window && Notification.permission === 'granted'){
    try { new Notification(title, {body}); } catch(e){}
  }
  let p = document.getElementById('popBanner') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'popBanner',style:'position:fixed;top:14px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;border:2px solid #4f46e5;padding:14px 16px;border-radius:18px;z-index:9999;box-shadow:0 12px 30px rgba(0,0,0,.4);display:flex;flex-direction:column;gap:8px;width:92vw;max-width:400px'}));
  p.style.display = 'flex';
  p.innerHTML = '<div><b style="color:#a5b4fc;font-size:14px">🔔 '+title+'</b><div style="font-size:13px;margin-top:2px">'+body+'</div></div>' +
    '<div style="display:flex;gap:8px"><button onclick="stopAlarmSound();setTimeout(()=>sendSmartPopup(\'Schlummer-Wecker\',\''+body.replace(/'/g,'')+'\'),300000)" style="flex:1;background:#334155;color:#fff;border:none;padding:8px;border-radius:10px;font-weight:700;cursor:pointer">💤 +5 Min.</button>' +
    '<button onclick="stopAlarmSound()" style="flex:1;background:#e11d48;color:#fff;border:none;padding:8px;border-radius:10px;font-weight:700;cursor:pointer">⏹ Stopp</button></div>';
};

setInterval(() => {
  const box = document.querySelector('#modal .box');
  if(box && box.innerHTML.includes('Wecker, Klingelton') && !document.getElementById('phoneToneBtn')){
    const d = document.createElement('div'); d.id = 'phoneToneBtn';
    d.style.cssText = 'background:#f0f9ff;border:1px solid #0284c7;padding:9px;border-radius:10px;margin-bottom:8px';
    d.innerHTML = '<b style="font-size:12px">📱 Eigenen Klingelton vom Smartphone verbinden:</b><div style="display:flex;gap:6px;margin-top:5px"><label class="btn" style="background:#0284c7;flex:1;text-align:center;cursor:pointer">📂 Ton vom Handy wählen<input type="file" accept="audio/*" style="display:none" onchange="if(typeof loadPhoneTone===\'function\')loadPhoneTone(this)"></label><button class="btn" style="background:#16a34a" onclick="sendSmartPopup(\'Wecker-Test\',\'Dein verbundener Klingelton & Pop-up laufen!\')">🔊 Test</button></div>';
    box.insertBefore(d, box.lastElementChild);
  }
}, 500);
