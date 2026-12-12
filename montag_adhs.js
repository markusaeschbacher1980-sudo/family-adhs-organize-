const montagBlocks = [
  {t:'08:30 🔁 ✨ Putz 1: Vorbereitung & Musik (20m)', d:0, h:8, c:'#d97706'},
  {t:'09:00 🔁 🚿 Putz 2: Bad 1 & Bad 2 (50m + 5m Pause)', d:0, h:9, c:'#d97706'},
  {t:'10:00 🔁 🍳 Putz 3: Küche & Essbereich (40m)', d:0, h:10, c:'#d97706'},
  {t:'11:00 🔁 🛋️ Putz 4 & 5: Zimmer & Böden 114m²', d:0, h:11, c:'#d97706'}
];

if(!localStorage.getItem('o3_mo_putz')){
  evs = evs.filter(e => !e.t.includes('Putz '));
  montagBlocks.forEach(b => evs.push(b));
  localStorage.setItem('o3_e', JSON.stringify(evs));
  localStorage.setItem('o3_mo_putz', '1');
}

function lightMondayMode(){
  p114.forEach((b, bi) => b.steps.forEach((s, si) => {
    const essential = (bi===0) || (bi===2 && si===0);
    s.ok = !essential;
  }));
  save114();
  fMode = true;
  vPutz();
  startT(15, '⚡ ADHS-Light-Montag (nur das Wichtigste)');
}

const origVPutzMo = window.vPutz;
window.vPutz = function(){
  origVPutzMo();
  const box = document.querySelector('#view .box');
  if(box){
    box.insertAdjacentHTML('afterbegin', '<div style="background:#fef3c7;border:1px solid #f59e0b;padding:10px 12px;border-radius:12px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px"><span style="font-size:12px"><b>📅 Jeden Montagmorgen (08:30 Uhr)</b> im Kalender geplant • 🎧 Tipp: Lieblingsmusik/Podcast anmachen!</span><button class="btn" style="background:#ea580c" onclick="lightMondayMode()">⚡ Wenig Energie? (15-Min-Light)</button></div>');
  }
};

const origVCalMo = window.vCal;
window.vCal = function(){
  origVCalMo();
  document.querySelectorAll('.ev').forEach(el => {
    if(el.textContent.includes('Putz ')){
      el.onclick = () => vPutz();
      el.title = 'Klicken: Direkt in den ADHS-Fokus-Putzplan springen';
    }
  });
};
vCal();
