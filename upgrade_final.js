let lockLayout = JSON.parse(localStorage.getItem('fa_lock_v1')) || false;
let childAdhs = JSON.parse(localStorage.getItem('fa_cadhs_v1')) || true;

const origLayout = window.openLayoutModal;
window.openLayoutModal = function(){
  if(typeof origLayout === 'function') origLayout();
  const box = document.querySelector('#modal .box');
  if(!box || document.getElementById('lkBtn')) return;
  const b = document.createElement('button'); b.id = 'lkBtn'; b.className = 'btn';
  b.style.cssText = 'width:100%;margin-top:6px;background:' + (lockLayout ? '#e11d48' : '#16a34a');
  b.textContent = lockLayout ? '🔓 Layout entsperren (Bearbeitung erlauben)' : '🔒 Layout an Ort & Stelle fixieren';
  b.onclick = () => {
    lockLayout = !lockLayout;
    if(lockLayout) moveMode = false;
    localStorage.setItem('fa_lock_v1', JSON.stringify(lockLayout));
    document.getElementById('modal').style.display = 'none';
    if(typeof initExtra === 'function') initExtra();
  };
  box.appendChild(b);
};

setInterval(() => {
  if(lockLayout && typeof moveMode !== 'undefined' && moveMode){ moveMode = false; }
  const b = document.getElementById('lyBtn');
  if(b) b.textContent = lockLayout ? '🔒 Fixiert' : '🎨 Layout';
}, 700);
let ptSec = 900, ptRun = null, ptOn = false;
const origPutz = window.vPutz;
window.vPutz = function(fl){
  if(typeof origPutz === 'function') origPutz(fl);
  const box = document.querySelector('#view .box');
  if(!box || document.getElementById('ptTimerBox')) return;
  const d = document.createElement('div'); d.id = 'ptTimerBox';
  d.style.cssText = 'background:#fef3c7;border:1px solid #d97706;padding:10px;border-radius:12px;margin-bottom:10px';
  const mm = String(Math.floor(ptSec/60)).padStart(2,'0'), ss = String(ptSec%60).padStart(2,'0');
  d.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px"><b>⏱ ADHS Fokus-Timer: <span id="ptDisp" style="font-size:16px;color:#b45309">'+mm+':'+ss+'</span></b><div style="display:flex;gap:4px">' +
    [5,15,20,30].map(m=>'<button class="btn" style="padding:4px 7px;background:#64748b" onclick="clearInterval(ptRun);ptRun=null;ptSec='+m+'*60;vPutz()">'+m+'m</button>').join('') +
    '<button class="btn" style="background:'+(ptRun?'#e11d48':'#16a34a')+'" onclick="togglePtTimer()">'+(ptRun?'⏸':'▶ Start')+'</button></div></div>';
  box.insertBefore(d, box.children[1]);
};

window.togglePtTimer = function(){
  if(ptRun){ clearInterval(ptRun); ptRun=null; vPutz(); return; }
  ptRun = setInterval(()=>{
    if(ptSec>0){ ptSec--; const el=document.getElementById('ptDisp'); if(el) el.textContent=String(Math.floor(ptSec/60)).padStart(2,'0')+':'+String(ptSec%60).padStart(2,'0'); }
    else { clearInterval(ptRun); ptRun=null; if(typeof sendSmartPopup==='function') sendSmartPopup('⏱ Fokus-Zeit abgelaufen!','Super gemacht – kurze Pause gönnen!'); vPutz(); }
  }, 1000);
  vPutz();
};

const origEdit = window.editEv;
window.editEv = function(id, defD, defH){
  if(typeof origEdit === 'function') origEdit(id, defD, defH);
  const box = document.querySelector('#modal .box');
  if(!box || document.getElementById('evAlRow')) return;
  const r = document.createElement('div'); r.id = 'evAlRow';
  r.style.cssText = 'background:#fef3c7;padding:7px;border-radius:8px;margin-bottom:8px;font-size:12px;font-weight:700';
  r.innerHTML = '<label style="cursor:pointer"><input type="checkbox" checked onchange="if(typeof alCfg!==\'undefined\'){alCfg.on=this.checked;saveAl()}"> 🔔 Wecker & Smartphone Pop-up für diesen Termin aktivieren</label>';
  box.insertBefore(r, box.lastElementChild);
};

window.vWissen = function(q=''){
  const mUrl='https://'+['migusto','migros','ch'].join('.')+'/de/rezepte.html?q=', cUrl='https://'+['fooby','ch'].join('.')+'/de/suche.html?query=', bUrl='https://'+['www','bettybossi','ch'].join('.')+'/de/Rezepte/Suche?q=';
  const adultTips = gCfg.adhs
    ? [{k:'👨/👩 Erwachsene mit ADHS – Start',v:'Protein innerhalb von 45 Min. nach dem Aufstehen & nur 1 Hauptaufgabe pro Block.'},{k:'⏱️ Erwachsene – Time Blindness',v:'Immer 15 Min. Losgeh-Puffer einplanen und den Fokus-Timer nutzen.'}]
    : [{k:'👨/👩 Erwachsene ohne ADHS – Balance',v:'Feste Feierabend-Rituale, ausreichend Wasser und 15 Min. Bewegung nach dem Essen.'},{k:'🧘 Stress-Abbau',v:'Abends 30 Min. vor dem Schlafen Bildschirmzeit reduzieren.'}];
  const childTips = childAdhs
    ? [{k:'👧 Kind mit ADHS – Gefühlssturm',v:'In der Wut nicht diskutieren, wenig Worte nutzen, Reize dimmen & zuerst beruhigen.'},{k:'🎒 Kind mit ADHS – Übergänge',v:'5 Min. vorher ankündigen und immer nur eine klare Anweisung aufs Mal geben.'}]
    : [{k:'👧 Kind ohne ADHS – Alltag',v:'Feste Abendroutine (Pyjama, Zähne, Geschichte) und sichtbarer Timer bei Medienzeit.'},{k:'📚 Hausaufgaben',v:'Nach der Schule 30 Min. Pause, danach konzentriert in kurzen Etappen lernen.'}];
  const res = [...adultTips, ...childTips].filter(x=>(x.k+x.v).toLowerCase().includes(q.toLowerCase()));
  let h = '<div class="box" style="max-width:700px;margin:0 auto"><h3>📚 Ratgeber (Erwachsene & Kinder)</h3><br>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">';
  h += '<div style="background:'+(gCfg.adhs?'#fef3c7':'#dcfce7')+';padding:10px;border-radius:12px;border:1px solid #cbd5e1"><label style="font-size:12px;font-weight:800;cursor:pointer"><input type="checkbox" '+(gCfg.adhs?'checked':'')+' onchange="gCfg.adhs=this.checked;saveGCfg();vWissen()"> 🧑 Erwachsener: '+(gCfg.adhs?'Mit ADHS':'Ohne ADHS')+'</label></div>';
  h += '<div style="background:'+(childAdhs?'#fef3c7':'#dcfce7')+';padding:10px;border-radius:12px;border:1px solid #cbd5e1"><label style="font-size:12px;font-weight:800;cursor:pointer"><input type="checkbox" '+(childAdhs?'checked':'')+' onchange="childAdhs=this.checked;localStorage.setItem(\'fa_cadhs_v1\',JSON.stringify(childAdhs));vWissen()"> 👧 Kind: '+(childAdhs?'Mit ADHS':'Ohne ADHS')+'</label></div></div>';
  h += '<div style="background:#faf3dd;padding:10px;border-radius:12px;margin-bottom:10px"><b>⌚ Garmin:</b> 😴 '+gCfg.sleep+'h • ⚡ '+gCfg.stress+'/100 • 🔋 '+gCfg.bb+'% <button class="btn" style="padding:2px 7px" onclick="gCfg.sleep=Number(prompt(\'Schlaf:\',gCfg.sleep))||gCfg.sleep;gCfg.stress=Number(prompt(\'Stress:\',gCfg.stress))||gCfg.stress;gCfg.bb=Number(prompt(\'Body Battery:\',gCfg.bb))||gCfg.bb;saveGCfg();vWissen()">✎</button><div style="font-size:12px;margin-top:5px;color:#2e6f40"><b>🍽️ Essens-Tipp:</b> '+(gCfg.adhs?'Proteinreich (Eier, Quark, Nüsse) für stabiles Dopamin!':'Ausgewogene Mahlzeit mit Gemüse, Vollkorn & Omega-3.')+'</div></div>';
  h += '<input oninput="vWissen(this.value)" value="'+q+'" placeholder="🔍 Für Erwachsene & Kinder suchen..." style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:8px">';
  h += res.map(x=>'<div class="ev"><b>'+x.k+':</b> '+x.v+'</div>').join('');
  h += '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><input id="rzQ" placeholder="Rezept suchen..." style="flex:1;padding:6px;border:1px solid #cbd5e1;border-radius:8px"><button class="btn" style="background:#ff6600" onclick="window.open(\''+mUrl+'\'+encodeURIComponent(rzQ.value||\'schnell\'),\'_blank\')">🟠 Migusto</button><button class="btn" style="background:#e11d48" onclick="window.open(\''+cUrl+'\'+encodeURIComponent(rzQ.value||\'schnell\'),\'_blank\')">🔴 FOOBY</button><button class="btn" style="background:#d97706" onclick="window.open(\''+bUrl+'\'+encodeURIComponent(rzQ.value||\'schnell\'),\'_blank\')">🟡 Betty Bossi</button></div></div>';
  document.getElementById('view').innerHTML = h;
};
