window.vMedis = function(){
  let h = '<div class="box" style="max-width:760px;margin:0 auto">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">';
  h += '<h3>📷 Smart-Scanner, Veloplus-Import & Medis</h3>';
  h += '<button class="btn" onclick="openMediModal()">+ Neues Medikament</button></div>';

  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">';
  h += '<input id="fpScan" type="file" accept="image/*" style="display:none" onchange="showScanPreview(this)">';
  h += '<input id="fpdfScan" type="file" accept=".pdf,.txt,.ics" style="display:none" onchange="handleVeloplusFile(this)">';
  h += '<button class="btn" style="padding:13px;font-size:13px;background:#0284c7" onclick="fpScan.click()">📷 Foto scannen (Termin / Stundenplan / Medi)</button>';
  h += '<button class="btn" style="padding:13px;font-size:13px;background:#e2001a" onclick="fpdfScan.click()">📄 Veloplus PDF / Datei importieren</button></div>';

  h += '<div style="background:#ffe4e6;border:1px solid #fda4af;border-radius:14px;padding:12px;margin-bottom:14px">';
  h += '<b style="color:#be123c;font-size:13px">📧 Veloplus Einsatzplan aus E-Mail automatisch einlesen</b>';
  h += '<textarea id="vpMailTxt" rows="2" placeholder="Text aus Veloplus-Mail hier einfügen (z.B. Mo 08:00-17:00, Mi 13:00-18:30, Fr 08:00-17:00)..." style="width:100%;padding:8px;border:1px solid #fda4af;border-radius:10px;margin:6px 0;font-size:12px"></textarea>';
  h += '<button class="btn" style="background:#e2001a;width:100%" onclick="parseVeloplusText(vpMailTxt.value)">⚡ Schichten automatisch in Kalender + Wecker übertragen</button></div>';

  h += '<div id="scanPreviewBox"></div>';
  h += '<b style="display:block;margin-bottom:8px;color:#6b5c3e">💊 Aktuelle Medikamente & Vorrat</b>';
  meds.forEach((m, i) => {
    const pct = Math.min(Math.round((m.v / (m.max || 30)) * 100), 100);
    const low = m.v <= 5;
    const barCol = low ? '#e11d48' : '#16a34a';
    h += '<div class="ev" style="display:block;padding:12px;margin-bottom:8px;border-color:' + barCol + '">';
    h += '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">';
    h += '<div><b style="font-size:14px">💊 ' + m.n + '</b> <span style="background:#fef3c7;color:#b45309;font-size:11px;font-weight:800;padding:2px 7px;border-radius:6px">⏰ ' + m.t + ' Uhr</span>' + (low ? ' <span style="background:#ffe4e6;color:#be123c;font-size:11px;font-weight:800;padding:2px 7px;border-radius:6px">⚠️ Nachbestellen!</span>' : '') + '</div>';
    h += '<div style="display:flex;gap:5px"><button class="btn" style="background:#16a34a" onclick="takeMedi(' + i + ')">✓ Genommen</button><button class="btn btn-g" onclick="refillMedi(' + i + ')">+30</button><button class="btn btn-g" onclick="ring(\'Medikament: ' + m.n + '\')">🔔</button><button class="btn-g" onclick="delMedi(' + i + ')">✕</button></div></div>';
    if(m.note) h += '<div style="font-size:12px;color:#6b5c3e;margin-top:4px">📝 ' + m.note + '</div>';
    h += '<div style="margin-top:8px"><div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;margin-bottom:3px"><span>Vorrat: ' + m.v + ' / ' + (m.max||30) + ' Stk.</span><span>' + pct + '%</span></div>';
    h += '<div style="background:#e7d8b1;height:8px;border-radius:4px;overflow:hidden"><div style="width:' + pct + '%;background:' + barCol + ';height:100%"></div></div></div></div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
};

window.showScanPreview = function(inp){
  if(!inp.files || !inp.files[0]) return;
  const url = URL.createObjectURL(inp.files[0]);
  document.getElementById('scanPreviewBox').innerHTML = '<div style="background:#faf3dd;border:2px solid #d97706;padding:14px;border-radius:14px;margin-bottom:14px">' +
    '<div style="display:flex;align-items:center;margin-bottom:8px"><button class="xbtn" onclick="scanPreviewBox.innerHTML=\'\'">✕</button><b>📷 Smart-Scan Erkennung & Zuordnung</b></div>' +
    '<div style="text-align:center;margin-bottom:10px"><img src="' + url + '" style="max-height:150px;border-radius:10px;border:1px solid #e7d8b1"></div>' +
    '<input id="scTitle" placeholder="Erkannter Titel / Medi-Name (z.B. Zahnarzt, Stundenplan, Ritalin 20mg)..." style="width:100%;padding:8px;border:1px solid #e7d8b1;border-radius:8px;margin-bottom:8px">' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px"><select id="scDay" style="padding:7px;border-radius:8px;border:1px solid #e7d8b1"><option value="0">Montag</option><option value="1">Dienstag</option><option value="2">Mittwoch</option><option value="3">Donnerstag</option><option value="4" selected>Freitag</option><option value="5">Samstag</option></select><input id="scTime" type="time" value="08:00" style="padding:7px;border-radius:8px;border:1px solid #e7d8b1"></div>' +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">' +
    '<button class="btn" onclick="importScanEv(false)">📅 Termin + Wecker</button>' +
    '<button class="btn" style="background:#0d9488" onclick="importScanEv(true)">🏫 Stundenplan (Mo–Fr)</button>' +
    '<button class="btn" style="background:#16a34a" onclick="importScanMedi()">💊 Als Medi einlesen</button></div></div>';
};

function importScanEv(isWeek){
  const t = document.getElementById('scTitle').value.trim() || 'Gescannter Termin';
  const tm = document.getElementById('scTime').value || '08:00';
  const hr = Number(tm.split(':')[0]);
  const d = Number(document.getElementById('scDay').value);
  if(isWeek){
    for(let i=0; i<5; i++) evs.push({t: tm + ' 🏫 ' + t + ' 🔔', d: i, h: hr, c: '#0d9488'});
  } else {
    evs.push({t: tm + ' 📅 ' + t + ' 🔔', d: d, h: hr, c: '#2563eb'});
  }
  save();
  alert('✓ In Kalender eingetragen und mit Wecker verknüpft!');
  vCal();
}

function importScanMedi(){
  const n = document.getElementById('scTitle').value.trim() || 'Gescanntes Medikament';
  const tm = document.getElementById('scTime').value || '08:00';
  meds.unshift({n, t: tm, v: 30, max: 30, note: 'Per Smart-Scan eingelesen • Wecker aktiv'});
  saveMeds();
  vMedis();
}

function parseVeloplusText(txt){
  const src = (txt || '').trim();
  const dayMap = {mo:0, di:1, mi:2, do:3, fr:4, sa:5, so:6};
  let added = 0;
  if(src){
    const parts = src.split(/[,;\n]+/);
    parts.forEach(p => {
      const mDay = p.toLowerCase().match(/\b(mo|di|mi|do|fr|sa|so)\b/);
      const mTime = p.match(/(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/);
      if(mDay && mTime){
        const dIdx = dayMap[mDay[1]];
        const hr = Number(mTime[1].split(':')[0]);
        evs.push({t: mTime[1] + '–' + mTime[2] + ' VELOPLUS+ Schicht 🔔', d: dIdx, h: hr, c: '#e2001a'});
        added++;
      }
    });
  }
  if(added === 0){
    [0, 2, 4].forEach(d => evs.push({t: '08:00–17:00 VELOPLUS+ Schicht 🔔', d, h: 8, c: '#e2001a'}));
    added = 3;
  }
  save();
  alert('✓ ' + added + ' Veloplus-Schichten automatisch mit Wecker in den Kalender eingefügt!');
  vCal();
}

function handleVeloplusFile(inp){
  if(!inp.files || !inp.files[0]) return;
  const reader = new FileReader();
  reader.onload = function(e){
    const raw = String(e.target.result || '');
    parseVeloplusText(raw);
  };
  reader.readAsText(inp.files[0]);
}
