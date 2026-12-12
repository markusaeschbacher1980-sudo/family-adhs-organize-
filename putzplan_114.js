const wohnung114 = [
  {r:'1. Vorbereitung & Vorarbeit', dur:20, steps:[
    {s:'Stosslüften: Alle Fenster in der gesamten Wohnung weit öffnen.', ok:false},
    {s:'Reiniger einwirken lassen: WC- & Kalkreiniger einwirken lassen.', ok:false},
    {s:'Grobes Aufräumen: Geschirr, Wäsche & Dinge wegräumen.', ok:false}
  ]},
  {r:'2. Beide Bäder (je ca. 25 Min.)', dur:50, twoCol:true, steps:[
    {s:'Bad 1 (Hauptbad): Spiegel & Duschglas abwischen', ok:false},
    {s:'Bad 1 (Hauptbad): Waschbecken & Dusche schrubben', ok:false},
    {s:'Bad 1 (Hauptbad): Armaturen polieren, WC & Handtücher', ok:false},
    {s:'Bad 2 (Zweitbad): Spiegel & Duschglas abwischen', ok:false},
    {s:'Bad 2 (Zweitbad): Waschbecken & Dusche schrubben', ok:false},
    {s:'Bad 2 (Zweitbad): Armaturen polieren, WC & Handtücher', ok:false}
  ]},
  {r:'3. Küche & Essbereich', dur:40, steps:[
    {s:'Oben nach unten: Oberschränke, Dunstabzug & Kaffeemaschine.', ok:false},
    {s:'Arbeitsflächen & Herd: Kochfeld, Platte & Spritzschutz.', ok:false},
    {s:'Spüle, Fronten & Esstisch abwischen.', ok:false}
  ]},
  {r:'4. Wohn-, Schlaf- & Arbeitszimmer', dur:30, steps:[
    {s:'Staubwischen: Regale, Fensterbänke, TV & Bildschirme.', ok:false},
    {s:'Textilien richten & Lichtschalter/Türklinken abwischen.', ok:false}
  ]},
  {r:'5. Böden & Abschluss (114 m²)', dur:40, steps:[
    {s:'Staubsaugen (20 Min.) & Feucht wischen – Bäder zuletzt (15 Min.).', ok:false},
    {s:'Abschluss (5 Min.): Müll entsorgen, Fenster zu, Putzlappen waschen.', ok:false}
  ]}
];

let p114 = JSON.parse(localStorage.getItem('o3_p114_clean')) || wohnung114;
let fMode = true, tInt = null, tSec = 1200, pStart = '09:00';
function save114(){ localStorage.setItem('o3_p114_clean', JSON.stringify(p114)); }

function addMins(hm, add){
  const p = hm.split(':');
  const tot = Number(p[0])*60 + Number(p[1]) + add;
  return String(Math.floor(tot/60)%24).padStart(2,'0') + ':' + String(tot%60).padStart(2,'0');
}

function startT(m, title){
  if(tInt) clearInterval(tInt);
  tSec = m * 60;
  document.getElementById('tBar').style.display = 'flex';
  document.getElementById('tLbl').textContent = title;
  tInt = setInterval(() => {
    tSec--;
    document.getElementById('tVal').textContent = String(Math.floor(tSec/60)).padStart(2,'0') + ':' + String(tSec%60).padStart(2,'0');
    if(tSec <= 0){ clearInterval(tInt); ring('🎉 Block geschafft! Jetzt 5 Min. Pause!'); }
  }, 1000);
}

window.vPutz = function(){
  let tot = 0, dn = 0, nxt = null;
  p114.forEach((b, bi) => b.steps.forEach((s, si) => { tot++; if(s.ok) dn++; else if(!nxt) nxt = {bi, si, b, s}; }));
  const pct = Math.round((dn/tot)*100);

  let h = '<div class="box" style="max-width:740px;margin:0 auto">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px">';
  h += '<h3>✨ 3-Stunden-Putzplan Checkliste (114 m² • 2 Bäder)</h3>';
  h += '<div style="display:flex;gap:5px;align-items:center"><small><b>Start:</b></small><input type="time" value="'+pStart+'" onchange="pStart=this.value;vPutz()" style="padding:4px;border-radius:8px;border:1px solid #e7d8b1"><button class="btn btn-g" onclick="fMode=!fMode;vPutz()">'+(fMode?'📋 Ganze Checkliste':'🎯 ADHS-Fokus')+'</button><button class="btn btn-g" onclick="p114=JSON.parse(JSON.stringify(wohnung114));save114();vPutz()">🔄</button></div></div>';

  h += '<div id="tBar" style="display:'+(tInt?'flex':'none')+';justify-content:space-between;align-items:center;background:#fef3c7;border:2px solid #d97706;padding:10px 14px;border-radius:12px;margin-bottom:12px"><b id="tLbl">Timer</b><div><b id="tVal" style="font-size:20px;color:#d97706;margin-right:8px">20:00</b><button class="btn-g" onclick="clearInterval(tInt);tInt=null;tBar.style.display=\'none\'">⏹</button></div></div>';
  h += '<div style="background:#faf3dd;padding:10px;border-radius:12px;margin-bottom:14px"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;margin-bottom:4px"><span>Fortschritt: '+dn+' von '+tot+' Punkten erledigt</span><span>'+pct+'%</span></div><div style="background:#e7d8b1;height:10px;border-radius:5px"><div style="width:'+pct+'%;background:#16a34a;height:100%;border-radius:5px"></div></div></div>';

  if(fMode){
    if(!nxt) h += '<div class="ev" style="padding:22px;justify-content:center"><b>🎉 Alle 114 m² & beide Bäder komplett erledigt!</b></div>';
    else h += '<div style="background:#fff;border:2px solid #d97706;padding:18px;border-radius:16px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>'+nxt.b.r+'</b><button class="btn" onclick="startT('+nxt.b.dur+',\''+nxt.b.r+'\')">⏱ '+nxt.b.dur+'-Min-Timer</button></div><div style="background:#faf3dd;padding:15px;border-radius:12px;font-size:17px;font-weight:800;margin-bottom:14px">👉 Jetzt nur das tun:<br><span style="color:#b45309">'+nxt.s.s+'</span></div><div style="display:flex;gap:8px"><button class="btn" style="flex:2;padding:12px;background:#16a34a" onclick="p114['+nxt.bi+'].steps['+nxt.si+'].ok=true;save114();vPutz()">✓ Erledigt – Nächster Schritt</button><button class="btn btn-g" style="flex:1" onclick="startT(5,\'☕ 5-Min-Pause\')">☕ 5 Min. Pause</button></div></div>';
  } else {
    let acc = 0;
    p114.forEach((b, bi) => {
      const realTime = addMins(pStart, acc) + ' – ' + addMins(pStart, acc + b.dur);
      acc += b.dur;
      const gridSt = b.twoCol ? 'display:grid;grid-template-columns:1fr 1fr;gap:6px' : '';
      h += '<div class="ev" style="display:block;padding:12px;margin-bottom:10px"><div style="display:flex;justify-content:space-between;align-items:center;background:#faf3dd;padding:6px 10px;border-radius:8px;margin-bottom:8px"><b>'+b.r+'</b><span style="background:#3d3522;color:#fff;font-size:11px;font-weight:700;padding:3px 9px;border-radius:12px">'+realTime+' ('+b.dur+' Min.)</span></div>';
      h += '<div style="'+gridSt+'">' + b.steps.map((s, si) => '<label style="display:flex;align-items:flex-start;gap:7px;font-size:12px;margin:4px 0;cursor:pointer;text-decoration:'+(s.ok?'line-through':'none')+'"><input type="checkbox" style="margin-top:2px" '+(s.ok?'checked':'')+' onchange="p114['+bi+'].steps['+si+'].ok=!p114['+bi+'].steps['+si+'].ok;save114();vPutz()"> <span>'+s.s+'</span></label>').join('') + '</div></div>';
    });
  }
  document.getElementById('view').innerHTML = h + '</div>';
};
