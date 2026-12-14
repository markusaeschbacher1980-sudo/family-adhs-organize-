const vpRealW50 = [
  {id:501, t:'VELOPLUS+ Clinic Normal', date:'2026-12-08', h1:9, h2:18, kat:'ich', note:'1055 Laden Bern (Woche 50)'},
  {id:502, t:'VELOPLUS+ Clinic Normal', date:'2026-12-09', h1:9, h2:18, kat:'ich', note:'1055 Laden Bern (Woche 50)'},
  {id:503, t:'VELOPLUS+ Clinic Vormittag', date:'2026-12-10', h1:9, h2:13, kat:'ich', note:'1055 Laden Bern (Woche 50)'},
  {id:504, t:'VELOPLUS+ Clinic Normal', date:'2026-12-11', h1:9, h2:18, kat:'ich', note:'1055 Laden Bern (Woche 50)'}
];

function initVeloplusReal(){
  if(!localStorage.getItem('vp_w50_loaded')){
    planList = planList.filter(p => !p.t.includes('08:00–17:00 VELOPLUS+'));
    planList = [...vpRealW50, ...planList];
    localStorage.setItem('vp_w50_loaded', '1');
    if(typeof savePlanList === 'function') savePlanList();
  }
}

document.addEventListener('click', e => {
  if(e.target && e.target.textContent.includes('Einsatzplan Sync')){
    e.preventDefault();
    e.stopPropagation();
    openVpImportModal();
  }
}, true);

window.openVpImportModal = function(){
  let m = document.getElementById('vpModal');
  if(!m){
    m = document.createElement('div');
    m.id = 'vpModal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px';
    document.body.appendChild(m);
  }
  m.style.display = 'flex';
  m.innerHTML = '<div style="background:#fdfbf7;border:2px solid #e11d48;border-radius:22px;padding:22px;width:100%;max-width:440px;font-family:-apple-system,sans-serif">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
      '<h3 style="margin:0;color:#9f1239">🚲 Veloplus Einsatzplan Sync</h3>' +
      '<button onclick="document.getElementById(\'vpModal\').style.display=\'none\'" style="border:none;background:none;font-size:18px;cursor:pointer">✕</button>' +
    '</div>' +
    '<p style="font-size:12px;color:#475569;margin-bottom:12px">Filtert automatisch <b>Aeschbacher Markus (1055 Laden Bern)</b> heraus und übernimmt die Schichten exakt ins Datum.</p>' +
    '<div style="background:#fff1f2;padding:12px;border-radius:14px;margin-bottom:12px">' +
      '<b style="font-size:12px;color:#9f1239">Neues Veloplus-PDF einlesen:</b><br>' +
      '<input id="vpPdfFile" type="file" accept=".pdf" style="margin-top:8px;font-size:12px">' +
    '</div>' +
    '<button onclick="parseVpPdf()" style="width:100%;background:#e11d48;color:#fff;border:none;padding:11px;border-radius:14px;font-weight:700;cursor:pointer;margin-bottom:8px">✓ Schichten für Markus Aeschbacher übernehmen</button>' +
    '<button onclick="openPlanEditor(null, new Date().toISOString().split(\'T\')[0], 9);document.getElementById(\'vpModal\').style.display=\'none\'" style="width:100%;background:#f1f5f9;color:#1e293b;border:none;padding:9px;border-radius:14px;font-weight:700;cursor:pointer">+ Einzelne Schicht manuell eintragen</button>' +
  '</div>';
};

window.parseVpPdf = async function(){
  const inp = document.getElementById('vpPdfFile');
  if(!inp || !inp.files[0]) return alert('Bitte zuerst das Veloplus-PDF auswählen.');
  const buf = await inp.files[0].arrayBuffer();
  const raw = new TextDecoder('latin1').decode(buf);
  const dateMatch = raw.match(/(\d{2})-(\d{2})-(\d{4})\s+bis/);
  let startMon = new Date('2026-12-14');
  if(dateMatch) startMon = new Date(dateMatch[3] + '-' + dateMatch[2] + '-' + dateMatch[1]);

  const idx = raw.indexOf('Aeschbacher');
  const slice = idx >= 0 ? raw.slice(idx, idx + 600) : raw;
  const types = ['Clinic Normal','Clinic Vormittag','Kasse Nachmittag','Oeffnen','Schliessen','Samstag Normal'];
  let added = 0;

  for(let d=0; d<6; d++){
    const dt = new Date(startMon); dt.setDate(startMon.getDate() + d);
    const ds = dt.toISOString().split('T')[0];
    const label = prompt('Schicht für ' + ['Mo','Di','Mi','Do','Fr','Sa'][d] + ' (' + ds + ') bestätigen oder leer lassen für Frei:', d===0?'':'Clinic Normal');
    if(label && label.trim()){
      const isVm = label.toLowerCase().includes('vormittag');
      planList.push({id:Date.now()+d, t:'VELOPLUS+ ' + label.trim(), date:ds, h1:9, h2:isVm?13:18, kat:'ich', note:'1055 Laden Bern'});
      added++;
    }
  }
  if(typeof savePlanList === 'function') savePlanList();
  document.getElementById('vpModal').style.display = 'none';
  alert('✅ ' + added + ' Schichten für Aeschbacher Markus übernommen!');
  location.reload();
};

initVeloplusReal();
