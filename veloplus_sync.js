(function(){
  const realW50 = [
    {id:501, t:'VELOPLUS+ Clinic Normal', date:'2026-12-08', h1:9, h2:18, kat:'ich', note:'1055 Laden Bern (Woche 50)'},
    {id:502, t:'VELOPLUS+ Clinic Normal', date:'2026-12-09', h1:9, h2:18, kat:'ich', note:'1055 Laden Bern (Woche 50)'},
    {id:503, t:'VELOPLUS+ Clinic Vormittag', date:'2026-12-10', h1:9, h2:13, kat:'ich', note:'1055 Laden Bern (Woche 50)'},
    {id:504, t:'VELOPLUS+ Clinic Normal', date:'2026-12-11', h1:9, h2:18, kat:'ich', note:'1055 Laden Bern (Woche 50)'}
  ];

  if(!localStorage.getItem('vp_clean_v3')){
    localStorage.setItem('oase_plan_v2', JSON.stringify(realW50));
    localStorage.setItem('vp_clean_v3', '1');
    if(typeof planList !== 'undefined'){
      planList = realW50;
      if(typeof savePlanList === 'function') savePlanList();
    }
  }

  document.addEventListener('click', function(e){
    const btn = e.target.closest('button');
    if(btn && btn.textContent.includes('Einsatzplan Sync')){
      e.preventDefault();
      e.stopImmediatePropagation();
      window.openVpImportModal();
    }
  }, true);
})();

window.openVpImportModal = function(){
  let m = document.getElementById('vpModal');
  if(!m){
    m = document.createElement('div');
    m.id = 'vpModal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px';
    document.body.appendChild(m);
  }
  m.style.display = 'flex';
  m.innerHTML = '<div style="background:#fdfbf7;border:2px solid #e11d48;border-radius:22px;padding:22px;width:100%;max-width:430px;font-family:-apple-system,sans-serif">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
      '<h3 style="margin:0;color:#9f1239">🚲 Veloplus Einsatzplan (Markus Aeschbacher)</h3>' +
      '<button onclick="document.getElementById(\'vpModal\').style.display=\'none\'" style="border:none;background:none;font-size:18px;cursor:pointer">✕</button>' +
    '</div>' +
    '<div style="background:#fff1f2;padding:12px;border-radius:14px;margin-bottom:12px">' +
      '<b style="font-size:12px;color:#9f1239">Neues Veloplus-PDF auswählen:</b><br>' +
      '<input id="vpPdfFile" type="file" accept=".pdf" style="margin-top:8px;font-size:12px">' +
    '</div>' +
    '<button onclick="importVpWeek()" style="width:100%;background:#e11d48;color:#fff;border:none;padding:11px;border-radius:14px;font-weight:700;cursor:pointer;margin-bottom:8px">✓ Woche für Markus Aeschbacher eintragen</button>' +
    '<button onclick="document.getElementById(\'vpModal\').style.display=\'none\';if(typeof openPlanEditor===\'function\')openPlanEditor(null,null,9)" style="width:100%;background:#f1f5f9;color:#1e293b;border:none;padding:9px;border-radius:14px;font-weight:700;cursor:pointer">+ Einzelne Schicht eintragen / bearbeiten</button>' +
  '</div>';
};

window.importVpWeek = async function(){
  const inp = document.getElementById('vpPdfFile');
  let startMon = new Date('2026-12-14');
  if(inp && inp.files[0]){
    const raw = new TextDecoder('latin1').decode(await inp.files[0].arrayBuffer());
    const m = raw.match(/(\d{2})-(\d{2})-(\d{4})\s+bis/);
    if(m) startMon = new Date(m[3] + '-' + m[2] + '-' + m[1]);
  }
  const tage = ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
  for(let i=0; i<6; i++){
    const dt = new Date(startMon); dt.setDate(startMon.getDate() + i);
    const ds = dt.toISOString().split('T')[0];
    const val = prompt(tage[i] + ' (' + ds + ') – Schicht eingeben (oder leer lassen für Frei):', i===0?'':'Clinic Normal');
    if(val && val.trim()){
      const vm = val.toLowerCase().includes('vormittag');
      const entry = {id:Date.now()+i, t:'VELOPLUS+ ' + val.trim(), date:ds, h1:9, h2:vm?13:18, kat:'ich', note:'1055 Laden Bern'};
      if(typeof planList !== 'undefined') planList.push(entry);
    }
  }
  if(typeof savePlanList === 'function') savePlanList();
  document.getElementById('vpModal').style.display = 'none';
  location.reload();
};
