let tones = JSON.parse(localStorage.getItem('o3_tones')) || [
  {id:'chime', name:'🔔 Sanfter Kristall-Gong (ADHS-freundlich)', freq:[523,659,784]},
  {id:'pulse', name:'⏰ Klassischer Digital-Wecker', freq:[880,880,880]},
  {id:'marimba', name:'🎵 Warme Marimba-Melodie', freq:[440,554,659,880]},
  {id:'alert', name:'🚨 Dringender Fokus-Alarm', freq:[980,740,980,740]}
];
let selTone = localStorage.getItem('o3_selTone') || 'chime';
let customAudioUrl = null;
let myAlarms = JSON.parse(localStorage.getItem('o3_alarms')) || [
  {t:'07:30', lbl:'💊 ADHS-Medi einnehmen', rep:'Täglich', tone:'chime', on:true},
  {t:'08:30', lbl:'✨ Montagmorgen Putz-Sprint', rep:'Montag', tone:'marimba', on:true},
  {t:'15:45', lbl:'👧 Tochter abholen (15m Puffer)', rep:'Mo–Fr', tone:'alert', on:true}
];
function saveAlarms(){ localStorage.setItem('o3_alarms', JSON.stringify(myAlarms)); localStorage.setItem('o3_selTone', selTone); }

function playTone(id = selTone){
  if(id === 'custom' && customAudioUrl){
    new Audio(customAudioUrl).play().catch(()=>{});
    return;
  }
  const t = tones.find(x => x.id === id) || tones[0];
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    t.freq.forEach((f, idx) => {
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = id === 'alert' ? 'sawtooth' : 'sine';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.2, ctx.currentTime + idx * 0.22);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.22 + 0.35);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.22);
      osc.stop(ctx.currentTime + idx * 0.22 + 0.36);
    });
  } catch(e){}
}

const origRingW = window.ring;
window.ring = function(txt){
  origRingW(txt);
  playTone(selTone);
};

function exportIphoneAlarm(a){
  const hm = a.t.replace(':','') + '00';
  const ics = [
    'BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT',
    'SUMMARY:⏰ ' + a.lbl,
    'DTSTART:20261212T' + hm,
    'DTEND:20261212T' + hm,
    'BEGIN:VALARM','TRIGGER:-PT0M','ACTION:AUDIO','DESCRIPTION:' + a.lbl,'END:VALARM',
    'END:VEVENT','END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], {type:'text/calendar'});
  const u = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = u; link.download = 'wecker_' + a.t.replace(':','-') + '.ics';
  link.click();
}

window.vWecker = function(){
  let h = '<div class="box" style="max-width:740px;margin:0 auto">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">';
  h += '<h3>⏰ Smartphone-Wecker & Klingeltöne</h3>';
  h += '<button class="btn" onclick="openAlarmModal()">+ Neuer Wecker</button></div>';

  h += '<div style="background:#faf3dd;border:1px solid #e7d8b1;border-radius:14px;padding:12px;margin-bottom:14px">';
  h += '<b>🎵 Klingelton wählen oder eigene Audio-Datei vom Smartphone laden:</b>';
  h += '<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">';
  h += '<select id="toneSel" onchange="selTone=this.value;saveAlarms();playTone(selTone)" style="flex:1;padding:8px;border-radius:10px;border:1px solid #e7d8b1;background:#fff;font-weight:700">';
  tones.forEach(t => h += '<option value="'+t.id+'" '+(t.id===selTone?'selected':'')+'>'+t.name+'</option>');
  if(customAudioUrl) h += '<option value="custom" '+(selTone==='custom'?'selected':'')+'>📱 Eigener Smartphone-Klingelton</option>';
  h += '</select>';
  h += '<button class="btn" onclick="playTone(selTone)">▶️ Testen</button>';
  h += '<input id="audFile" type="file" accept="audio/*" style="display:none" onchange="if(this.files[0]){customAudioUrl=URL.createObjectURL(this.files[0]);selTone=\'custom\';saveAlarms();playTone(\'custom\');vWecker()}">';
  h += '<button class="btn btn-g" onclick="audFile.click()">📱 Eigener Ton (MP3/M4A)</button></div></div>';

  h += '<b style="display:block;margin-bottom:8px;color:#6b5c3e">📋 Aktive Wecker & iPhone-Übergabe</b>';
  myAlarms.forEach((a, i) => {
    h += '<div class="ev" style="padding:12px;opacity:'+(a.on?'1':'.55')+'">';
    h += '<label style="display:flex;align-items:center;gap:10px;cursor:pointer"><input type="checkbox" style="width:18px;height:18px" '+(a.on?'checked':'')+' onchange="myAlarms['+i+'].on=!myAlarms['+i+'].on;saveAlarms();vWecker()"><div><b style="font-size:16px">⏰ '+a.t+'</b> • <b>'+a.lbl+'</b><div style="font-size:11px;color:#6b5c3e">🔁 '+a.rep+'</div></div></label>';
    h += '<div style="display:flex;gap:5px"><button class="btn" style="background:#0284c7" onclick="exportIphoneAlarm(myAlarms['+i+'])" title="Direkt an iPhone Kalender/Wecker senden">📲 An iPhone</button><button class="btn btn-g" onclick="ring(\''+a.lbl+'\')">🔔</button><button class="btn-g" onclick="myAlarms.splice('+i+',1);saveAlarms();vWecker()">✕</button></div></div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
};

function openAlarmModal(){
  let m = document.getElementById('alModal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'alModal',style:'position:fixed;inset:0;background:rgba(40,30,10,.6);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:90;padding:14px'}));
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="width:100%;max-width:380px;border:2px solid #d97706">' +
    '<div style="display:flex;align-items:center;margin-bottom:12px"><button class="xbtn" onclick="alModal.style.display=\'none\'">✕</button><h3>⏰ Neuen Wecker stellen</h3></div>' +
    '<input id="alTime" type="time" value="08:00" style="width:100%;padding:10px;font-size:18px;font-weight:800;border:1px solid #e7d8b1;border-radius:10px;margin-bottom:8px">' +
    '<input id="alLbl" placeholder="Bezeichnung (z.B. Losgehen, Medi, Schule)..." style="width:100%;padding:9px;border:1px solid #e7d8b1;border-radius:10px;margin-bottom:8px">' +
    '<select id="alRep" style="width:100%;padding:8px;border:1px solid #e7d8b1;border-radius:10px;margin-bottom:12px"><option>Einmalig</option><option selected>Täglich</option><option>Mo–Fr (Arbeitstage)</option><option>Wöchentlich</option></select>' +
    '<button class="btn" style="width:100%;padding:11px" onclick="if(alLbl.value){myAlarms.unshift({t:alTime.value,lbl:alLbl.value,rep:alRep.value,tone:selTone,on:true});saveAlarms();alModal.style.display=\'none\';vWecker()}">✓ Wecker speichern</button></div>';
}

document.querySelector('.nav button').insertAdjacentHTML('afterend', '<button onclick="vWecker()">⏰ Wecker</button>');
