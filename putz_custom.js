let putzList = JSON.parse(localStorage.getItem('fa_pt_c1')) || [
  {r:'1. Vorbereitung (20m)', t:'Stoßlüften & Reiniger einwirken lassen', ok:false},
  {r:'2. Beide Bäder (50m)', t:'Spiegel, Dusche, Waschbecken, WC & Handtücher', ok:false},
  {r:'3. Küche (40m)', t:'Schränke, Herd, Arbeitsfläche, Spüle & Esstisch', ok:false},
  {r:'4. Wohn-/Schlafzimmer (30m)', t:'Staubwischen, Betten/Kissen & Türklinken', ok:false},
  {r:'5. Böden & Abschluss (40m)', t:'Staubsaugen, feucht wischen & Müll rausbringen', ok:false}
];
function savePutzC(){ localStorage.setItem('fa_pt_c1', JSON.stringify(putzList)); }
let ptEdit = false, adhsF = false, ptSec = 900, ptRun = null;

function addPutzStep(){
  const r = prompt('Raum & Zeit (z.B. Kinderzimmer 20m):');
  const t = prompt('Aufgabe:');
  if(r && t){ putzList.push({r, t, ok:false}); savePutzC(); vPutz(); }
}

function editPutzStep(i){
  const r = prompt('Raum & Zeit:', putzList[i].r);
  const t = prompt('Aufgabe:', putzList[i].t);
  if(r && t){ putzList[i].r = r; putzList[i].t = t; savePutzC(); vPutz(); }
}
window.vPutz = function(){
  const ok = putzList.filter(x=>x.ok).length, pct = putzList.length ? Math.round(ok/putzList.length*100) : 0;
  let h = '<div class="box" style="max-width:700px;margin:0 auto">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px">';
  h += '<h3>✨ Individueller Putzplan</h3><div style="display:flex;gap:5px;flex-wrap:wrap">';
  h += '<button class="btn" style="background:#7c3aed" onclick="adhsF=!adhsF;vPutz()">'+(adhsF?'📋 Alle':'🎯 ADHS-Fokus')+'</button>';
  h += '<button class="btn" style="background:'+(ptEdit?'#16a34a':'#0284c7')+'" onclick="ptEdit=!ptEdit;vPutz()">'+(ptEdit?'✓ Fertig':'✎ Gestalten')+'</button>';
  h += '<button class="btn" onclick="addPutzStep()">+ Schritt</button>';
  h += '<button class="btn" style="background:#64748b" onclick="putzList.forEach(x=>x.ok=false);savePutzC();vPutz()">🔄</button></div></div>';
  h += '<div style="background:#f8fafc;padding:8px;border-radius:10px;margin-bottom:10px"><b>✅ '+ok+'/'+putzList.length+' ('+pct+'%)</b></div>';
  putzList.forEach((p, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;gap:6px">';
    h += '<label style="display:flex;gap:8px;cursor:pointer;flex:1"><input type="checkbox" '+(p.ok?'checked':'')+' onchange="putzList['+i+'].ok=!putzList['+i+'].ok;savePutzC();vPutz()"><span><b>'+p.r+':</b> '+p.t+'</span></label>';
    if(ptEdit) h += '<div style="display:flex;gap:4px"><button class="btn" style="padding:3px 7px;background:#0284c7" onclick="editPutzStep('+i+')">✎</button><button class="btn" style="padding:3px 7px;background:#e11d48" onclick="putzList.splice('+i+',1);savePutzC();vPutz()">🗑️</button></div>';
    h += '</div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
};
