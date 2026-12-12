let meds = JSON.parse(localStorage.getItem('o3_meds_v2')) || [
  {n:'ADHS-Medi (30 mg)', t:'07:30', v:24, max:30, note:'Nach dem Frühstück mit Wasser'},
  {n:'Magnesium (Abend)', t:'21:00', v:18, max:30, note:'Zur Entspannung vor dem Schlafen'}
];
function saveMeds(){ localStorage.setItem('o3_meds_v2', JSON.stringify(meds)); }

window.vMedis = function(){
  let h = '<div class="box" style="max-width:740px;margin:0 auto">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">';
  h += '<h3>💊 Medikamente & Smart-Scan</h3>';
  h += '<button class="btn" onclick="openMediModal()">+ Neues Medikament</button></div>';

  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">';
  h += '<input id="fpScan" type="file" accept="image/*" style="display:none" onchange="showScanPreview(this)">';
  h += '<input id="fpdfScan" type="file" accept=".pdf" style="display:none" onchange="evs.push({t:\'08:00–17:00 VELOPLUS+ Schicht\',d:0,h:8,c:\'#e2001a\'});save();alert(\'✓ Veloplus-Schicht in Kalender importiert!\');vCal()">';
  h += '<button class="btn" style="padding:14px;font-size:13px;background:#0284c7" onclick="fpScan.click()">📷 Dokument / Rezept scannen</button>';
  h += '<button class="btn" style="padding:14px;font-size:13px;background:#e2001a" onclick="fpdfScan.click()">📄 Veloplus PDF importieren</button></div>';
  h += '<div id="scanPreviewBox"></div>';

  h += '<b style="display:block;margin-bottom:8px;color:#6b5c3e">📋 Aktuelle Medikamente & Vorrat</b>';
  meds.forEach((m, i) => {
    const pct = Math.min(Math.round((m.v / (m.max || 30)) * 100), 100);
    const low = m.v <= 5;
    const barCol = low ? '#e11d48' : '#16a34a';
    h += '<div class="ev" style="display:block;padding:12px;margin-bottom:8px;border-color:' + barCol + '">';
    h += '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">';
    h += '<div><b style="font-size:14px">💊 ' + m.n + '</b> <span style="background:#fef3c7;color:#b45309;font-size:11px;font-weight:800;padding:2px 7px;border-radius:6px">⏰ ' + m.t + ' Uhr</span>' + (low ? ' <span style="background:#ffe4e6;color:#be123c;font-size:11px;font-weight:800;padding:2px 7px;border-radius:6px">⚠️ Nachbestellen!</span>' : '') + '</div>';
    h += '<div style="display:flex;gap:5px"><button class="btn" style="background:#16a34a" onclick="takeMedi(' + i + ')">✓ Genommen</button><button class="btn btn-g" onclick="refillMedi(' + i + ')" title="Packung nachfüllen">+30</button><button class="btn btn-g" onclick="ring(\'Medikament: ' + m.n + '\')">🔔</button><button class="btn-g" onclick="delMedi(' + i + ')">✕</button></div></div>';
    if(m.note) h += '<div style="font-size:12px;color:#6b5c3e;margin-top:4px">📝 ' + m.note + '</div>';
    h += '<div style="margin-top:8px"><div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;margin-bottom:3px"><span>Vorrat: ' + m.v + ' / ' + (m.max||30) + ' Stk.</span><span>' + pct + '%</span></div>';
    h += '<div style="background:#e7d8b1;height:8px;border-radius:4px;overflow:hidden"><div style="width:' + pct + '%;background:' + barCol + ';height:100%"></div></div></div></div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
};

function takeMedi(i){ if(meds[i].v > 0) meds[i].v--; saveMeds(); vMedis(); }
function refillMedi(i){ meds[i].v += 30; if(meds[i].v > meds[i].max) meds[i].max = meds[i].v; saveMeds(); vMedis(); }
function delMedi(i){ meds.splice(i, 1); saveMeds(); vMedis(); }

function showScanPreview(inp){
  if(!inp.files || !inp.files[0]) return;
  const url = URL.createObjectURL(inp.files[0]);
  document.getElementById('scanPreviewBox').innerHTML = '<div style="background:#faf3dd;border:2px solid #d97706;padding:14px;border-radius:14px;margin-bottom:14px;text-align:center">' +
    '<b style="display:block;margin-bottom:8px">📷 Scan erfasst – wohin übernehmen?</b>' +
    '<img src="' + url + '" style="max-height:160px;border-radius:10px;border:1px solid #e7d8b1;margin-bottom:10px"><br>' +
    '<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap">' +
    '<button class="btn" onclick="evs.push({t:\'10:00 👧 Stundenplan / Schule\',d:0,h:10,c:\'#0d9488\'});save();vCal()">📅 Als Schul-Termin</button>' +
    '<button class="btn" style="background:#16a34a" onclick="td.unshift(\'Gescanntes Dokument prüfen / erledigen\');localStorage.setItem(\'o3_td\',JSON.stringify(td));vTodo()">✅ Als To-do</button>' +
    '<button class="btn btn-g" onclick="document.getElementById(\'scanPreviewBox\').innerHTML=\'\'">✕ Schliessen</button></div></div>';
}

function openMediModal(){
  let m = document.getElementById('mdModal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'mdModal',style:'position:fixed;inset:0;background:rgba(40,30,10,.6);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:90;padding:14px'}));
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="width:100%;max-width:390px;border:2px solid #d97706">' +
    '<div style="display:flex;align-items:center;margin-bottom:12px"><button class="xbtn" onclick="mdModal.style.display=\'none\'">✕</button><h3>💊 Neues Medikament</h3></div>' +
    '<input id="mdName" placeholder="Name & Dosis (z.B. Ritalin 20mg)..." style="width:100%;padding:9px;border:1px solid #e7d8b1;border-radius:10px;margin-bottom:8px">' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px"><div><small>⏰ Uhrzeit</small><input id="mdTime" type="time" value="07:30" style="width:100%;padding:8px;border:1px solid #e7d8b1;border-radius:10px;margin-top:3px"></div><div><small>📦 Packungsgrösse</small><input id="mdQty" type="number" value="30" style="width:100%;padding:8px;border:1px solid #e7d8b1;border-radius:10px;margin-top:3px"></div></div>' +
    '<input id="mdNote" placeholder="📝 Hinweis (z.B. zum Essen nehmen)..." style="width:100%;padding:9px;border:1px solid #e7d8b1;border-radius:10px;margin-bottom:12px">' +
    '<button class="btn" style="width:100%;padding:11px" onclick="saveMediModal()">✓ Medikament speichern</button></div>';
}

function saveMediModal(){
  const n = document.getElementById('mdName').value.trim();
  if(!n) return;
  const q = Number(document.getElementById('mdQty').value) || 30;
  meds.unshift({n, t: document.getElementById('mdTime').value || '08:00', v: q, max: q, note: document.getElementById('mdNote').value.trim()});
  saveMeds();
  document.getElementById('mdModal').style.display = 'none';
  vMedis();
}
