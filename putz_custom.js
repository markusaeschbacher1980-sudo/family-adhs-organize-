let putzList = JSON.parse(localStorage.getItem('fa_pt_custom_v1')) || [
  {r:'1. Vorbereitung (20m)', t:'Stoßlüften & Reiniger einwirken lassen', ok:false},
  {r:'2. Beide Bäder (50m)', t:'Spiegel, Dusche, Waschbecken, WC & Handtücher', ok:false},
  {r:'3. Küche (40m)', t:'Schränke, Herd, Arbeitsfläche, Spüle & Esstisch', ok:false},
  {r:'4. Wohn-/Schlafzimmer (30m)', t:'Staubwischen, Betten/Kissen & Türklinken', ok:false},
  {r:'5. Böden & Abschluss (40m)', t:'Staubsaugen, feucht wischen & Müll rausbringen', ok:false}
];
function savePutzC(){ localStorage.setItem('fa_pt_custom_v1', JSON.stringify(putzList)); }
let ptEditMode = false, adhsF = false, ptSec = 900, ptRun = null;

window.vPutz = function(){
  const ok = putzList.filter(x=>x.ok).length, pct = putzList.length ? Math.round(ok/putzList.length*100) : 0;
  const nxt = putzList.find(x=>!x.ok);
  const mm = String(Math.floor(ptSec/60)).padStart(2,'0'), ss = String(ptSec%60).padStart(2,'0');

  let h = '<div class="box" style="max-width:700px;margin:0 auto">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px"><h3>✨ Individueller Putzplan</h3><div style="display:flex;gap:5px;flex-wrap:wrap">';
  h += '<button class="btn" style="background:#7c3aed" onclick="adhsF=!adhsF;vPutz()">'+(adhsF?'📋 Alle':'🎯 ADHS-Fokus')+'</button>';
  h += '<button class="btn" style="background:'+(ptEditMode?'#16a34a':'#0284c7')+'" onclick="ptEditMode=!ptEditMode;vPutz()">'+(ptEditMode?'✓ Fertig':'✎ Gestalten')+'</button>';
  h += '<button class="btn" onclick="openAddPutzModal()">+ Schritt</button>';
  h += '<button class="btn" style="background:#64748b" onclick="putzList.forEach(x=>x.ok=false);savePutzC();vPutz()">🔄</button></div></div>';

  h += '<div style="background:#fef3c7;border:1px solid #d97706;padding:9px 12px;border-radius:12px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px"><b>⏱ Fokus-Timer: <span id="ptDisp" style="color:#b45309">'+mm+':'+ss+'</span></b><div style="display:flex;gap:4px">' + [5,15,20,30].map(m=>'<button class="btn" style="padding:3px 7px;background:#64748b" onclick="clearInterval(ptRun);ptRun=null;ptSec='+m+'*60;vPutz()">'+m+'m</button>').join('') + '<button class="btn" style="background:'+(ptRun?'#e11d48':'#16a34a')+'" onclick="togglePtT()">'+(ptRun?'⏸':'▶')+'</button></div></div>';

  h += '<div style="background:#f8fafc;padding:8px 10px;border-radius:10px;margin-bottom:10px;border:1px solid #e2e8f0"><b>✅ '+ok+'/'+putzList.length+' erledigt ('+pct+'%)</b><div style="background:#e2e8f0;height:8px;border-radius:4px;margin-top:4px"><div style="width:'+pct+'%;background:#16a34a;height:100%;border-radius:4px"></div></div></div>';

  if(adhsF && !ptEditMode){
    h += nxt ? '<div style="background:#fef3c7;border:2px solid #ea8c1e;padding:18px;border-radius:14px;text-align:center"><small>'+nxt.r+'</small><h3 style="margin:8px 0">'+nxt.t+'</h3><button class="btn" style="background:#16a34a" onclick="nxt.ok=true;savePutzC();vPutz()">✓ Schritt geschafft!</button></div>' : '<div class="ev">🎉 Alles erledigt!</div>';
  } else {
    putzList.forEach((p, i) => {
      h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;gap:8px;opacity:'+(p.ok&&!ptEditMode?.55:1)+'">';
      h += '<label style="display:flex;gap:8px;align-items:center;cursor:pointer;flex:1"><input type="checkbox" '+(p.ok?'checked':'')+' onchange="putzList['+i+'].ok=!putzList['+i+'].ok;savePutzC();vPutz()"><span><b>'+p.r+':</b> '+p.t+'</span></label>';
      if(ptEditMode){
        h += '<div style="display:flex;gap:4px">';
        if(i>0) h += '<button class="btn" style="padding:3px 6px;background:#64748b" onclick="const tmp=putzList['+i+'];putzList['+i+']=putzList['+(i-1)+'];putzList['+(i-1)+']=tmp;savePutzC();vPutz()">⬆️</button>';
        h += '<button class="btn" style="padding:3px 7px;background:#0284c7" onclick="openAddPutzModal('+i+')">✎</button>';
        h += '<button class="btn" style="padding:3px 7px;background:#e11d48" onclick="putzList.splice('+i+',1);savePutzC();vPutz()">🗑️</button></div>';
      }
      h += '</div>';
    });
  }
  document.getElementById('view').innerHTML = h + '</div>';
};

window.togglePtT = function(){
  if(ptRun){ clearInterval(ptRun); ptRun=null; vPutz(); return; }
  ptRun = setInterval(()=>{
    if(ptSec>0){ ptSec--; const el=document.getElementById('ptDisp'); if(el) el.textContent=String(Math.floor(ptSec/60)).padStart(2,'0')+':'+String(ptSec%60).padStart(2,'0'); }
    else { clearInterval(ptRun); ptRun=null; if(typeof sendSmartPopup==='function') sendSmartPopup('⏱ Fokus-Timer abgelaufen!','Super gemacht – kurze Pause!'); vPutz(); }
  }, 1000);
  vPutz();
};

window.openAddPutzModal = function(idx = null){
  const it = idx !== null ? putzList[idx] : {r:'Neuer Raum (15m)', t:''};
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:400px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>'+(idx!==null?'✎ Putz-Schritt bearbeiten':'✨ Neuen Putz-Schritt anlegen')+'</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div><input id="pzR" value="'+it.r+'" placeholder="Raum & Zeit (z.B. Kinderzimmer 20m)..." style="width:100%;padding:8px;margin-bottom:8px"><input id="pzT" value="'+it.t+'" placeholder="Was genau tun?..." style="width:100%;padding:8px;margin-bottom:12px"><div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="if(pzR.value&&pzT.value){if('+idx+'!==null)putzList['+idx+']={r:pzR.value,t:pzT.value,ok:putzList['+idx+'].ok};else putzList.push({r:pzR.value,t:pzT.value,ok:false});savePutzC();modal.style.display=\'none\';vPutz()}">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button></div></div>';
};
