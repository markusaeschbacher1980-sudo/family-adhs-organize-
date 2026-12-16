let selSound = localStorage.getItem('fa_sel_snd') || 'iphone';
let customAudioUrl = '';
const sharedPlayer = new Audio();

window.unlockIosAudio = function(){
  if(!window.myActx) window.myActx = new (window.AudioContext || window.webkitAudioContext)();
  if(window.myActx.state === 'suspended') window.myActx.resume();
};

window.playRingtone = function(type = selSound){
  unlockIosAudio();
  if(type === 'custom' && customAudioUrl){
    sharedPlayer.src = customAudioUrl;
    sharedPlayer.play().catch(()=>alert('Bitte zuerst auf "Ton testen" tippen, damit das iPhone den Ton freigibt.'));
    return;
  }
  const patterns = {
    iphone:,
    marimba:,
    sanft:,
    alarm: [880, 880, 880, 880]
  };
  const notes = patterns[type] || patterns.iphone;
  notes.forEach((f, i) => {
    const o = window.myActx.createOscillator(), g = window.myActx.createGain();
    o.type = type === 'alarm' ? 'square' : 'triangle';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.35, window.myActx.currentTime + i * 0.22);
    g.gain.exponentialRampToValueAtTime(0.001, window.myActx.currentTime + i * 0.22 + 0.2);
    o.connect(g); g.connect(window.myActx.destination);
    o.start(window.myActx.currentTime + i * 0.22);
    o.stop(window.myActx.currentTime + i * 0.22 + 0.21);
  });
};

window.loadPhoneTone = function(inp){
  if(!inp.files || !inp.files[0]) return;
  unlockIosAudio();
  customAudioUrl = URL.createObjectURL(inp.files[0]);
  selSound = 'custom';
  localStorage.setItem('fa_sel_snd', 'custom');
  sharedPlayer.src = customAudioUrl;
  sharedPlayer.play();
  alert('✅ Handy-Ton "' + inp.files[0].name + '" verbunden & entsperrt!');
};

setInterval(() => {
  const m = document.getElementById('augM');
  if(m && !document.getElementById('sndBtn')){
    const b = document.createElement('button'); b.id = 'sndBtn'; b.textContent = '🎵 Klingelton & Handy-Ton';
    b.onclick = () => {
      const d = document.getElementById('augD'); if(d) d.style.display='none';
      let mod = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
      mod.style.display='flex';
      mod.innerHTML='<div class="box" style="max-width:400px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>🎵 Klingelton & Smartphone-Ton</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
        '<select onchange="selSound=this.value;localStorage.setItem(\'fa_sel_snd\',selSound);playRingtone(selSound)" style="width:100%;padding:9px;margin-bottom:10px"><option value="iphone"'+(selSound==='iphone'?' selected':'')+'>📱 iPhone-Melodie (Standard)</option><option value="marimba"'+(selSound==='marimba'?' selected':'')+'>🎶 Marimba-Klang</option><option value="sanft"'+(selSound==='sanft'?' selected':'')+'>🎵 Sanfter Gong</option><option value="alarm"'+(selSound==='alarm'?' selected':'')+'>⏰ Lauter Wecker</option>'+(customAudioUrl?'<option value="custom" selected>📂 Eigener Handy-Ton aktiv</option>':'')+'</select>' +
        '<label class="btn" style="display:block;text-align:center;background:#0284c7;margin-bottom:8px;cursor:pointer">📂 Eigene Datei vom iPhone wählen (Dateien / Sprachmemo)<input type="file" accept=".mp3,.m4a,.wav,audio/*" style="display:none" onchange="loadPhoneTone(this)"></label>' +
        '<button class="btn" style="width:100%;background:#16a34a;margin-bottom:6px" onclick="playRingtone(selSound)">🔊 Klingelton jetzt testen & entsperren</button>' +
        '<button class="btn" style="width:100%;background:#94a3b8" onclick="modal.style.display=\'none\'">Fertig</button></div>';
    };
    m.appendChild(b);
  }
}, 800);
