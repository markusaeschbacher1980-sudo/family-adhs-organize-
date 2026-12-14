let pList = JSON.parse(localStorage.getItem('fa_3h_putz')) || default3hPutz;
let adhsFocus = false, pFilter = 'Alle';
function saveP3(){ localStorage.setItem('fa_3h_putz', JSON.stringify(pList)); }

window.vPutz = function(fl = pFilter){
  pFilter = fl;
  const ok = pList.filter(x => x.ok).length, pct = Math.round((ok / pList.length) * 100);
  const blocks = ['Alle','1. Vorbereitung (20 Min.)','2. Beide Bäder (50 Min.)','3. Küche & Essbereich (40 Min.)','4. Wohn-/Schlaf-/Arbeitszimmer (30 Min.)','5. Böden & Abschluss (40 Min.)'];
  const nextItem = pList.find(x => !x.ok);

  let h = '<div class="box" style="max-width:740px;margin:0 auto">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px">';
  h += '<h3>✨ 3-Std-Putzplan (114 m²)</h3><div style="display:flex;gap:5px;flex-wrap:wrap">';
  h += '<button class="btn" style="background:'+(adhsFocus?'#16a34a':'#7c3aed')+'" onclick="adhsFocus=!adhsFocus;vPutz()">'+(adhsFocus?'📋 Alle zeigen':'🎯 ADHS-Fokus (1 Schritt)')+'</button>';
  h += '<button class="btn" onclick="openPutzCalModal()">📅 In Kalender</button>';
  h += '<button class="btn" style="background:#64748b" onclick="if(confirm(\'Alle 23 Häkchen zurücksetzen?\')){pList.forEach(x=>x.ok=false);saveP3();vPutz()}">🔄 Reset</button></div></div>';

  h += '<div style="background:#faf3dd;padding:10px;border-radius:12px;margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800"><span>✅ '+ok+' von '+pList.length+' erledigt</span><span>'+pct+'%</span></div><div style="background:#e7d8b1;height:9px;border-radius:5px;margin-top:5px"><div style="width:'+pct+'%;background:#16a34a;height:100%;border-radius:5px"></div></div></div>';

  if(adhsFocus){
    h += nextItem ? '<div style="background:#fef3c7;border:2px solid #ea8c1e;border-radius:16px;padding:18px;text-align:center"><small style="font-weight:800;color:#b45309">'+nextItem.r+'</small><h3 style="margin:10px 0">'+nextItem.t+'</h3><button class="btn" style="background:#16a34a;padding:10px 18px;font-size:14px" onclick="nextItem.ok=true;saveP3();vPutz()">✓ Erledigt – Nächster Schritt!</button></div>' : '<div class="ev">🎉 Alles erledigt!</div>';
  } else {
    h += '<div style="display:flex;gap:4px;margin-bottom:10px;flex-wrap:wrap">' + blocks.map(b => '<button class="btn" style="font-size:11px;padding:5px 9px;background:'+(fl===b?'#ea8c1e':'#cbd5e1')+'" onclick="vPutz(\''+b+'\')">'+b.split(' (')[0]+'</button>').join('') + '</div>';
    pList.map((p,i)=>({...p,i})).filter(x => fl==='Alle' || x.r===fl).forEach(p => {
      h += '<div class="ev" style="opacity:'+(p.ok?.55:1)+';padding:8px"><label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;flex:1"><input type="checkbox" style="margin-top:3px" '+(p.ok?'checked':'')+' onchange="pList['+p.i+'].ok=!pList['+p.i+'].ok;saveP3();vPutz()"><div><small style="color:#b45309;font-weight:800">'+p.r+'</small><div style="text-decoration:'+(p.ok?'line-through':'none')+'">'+p.t+'</div></div></label></div>';
    });
  }
  document.getElementById('view').innerHTML = h + '</div>';
};

window.openPutzCalModal = function(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:360px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>📅 3-Std-Putzplan einplanen</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div><div style="margin-bottom:8px"><small>Datum (Drehrad):</small><br>'+makeWheel('pzd',31,19,true,1)+'.'+makeWheel('pzm',12,12,true,1)+'.'+makeWheel('pzy',2028,2026,false,2025)+'</div><div style="margin-bottom:12px"><small>Startzeit (3 Stunden Block):</small><br>'+makeWheel('pzh',20,9)+':'+makeWheel('pzm2',59,0)+'</div><div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="addPutzToCal()">✓ Im Kalender eintragen</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button></div></div>';
};

window.addPutzToCal = function(){
  const dt = new Date(Number(pzy.value), Number(pzm.value)-1, Number(pzd.value), 12);
  const d = (dt.getDay() + 6) % 7;
  const h1 = Number(pzh.value), m1 = pzm2.value;
  const s = String(h1).padStart(2,'0')+':'+m1, e = String(Math.min(h1+3,23)).padStart(2,'0')+':'+m1;
  evs.push({id:Date.now(), d, s, e, t:'✨ 3-Std-Putzplan (114 m²)', c:'#fef3c7', b:'#d97706'});
  save(); modal.style.display='none'; vCal();
};
