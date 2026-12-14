const shiftMap = {
  'Clinic Normal':    {t:'VELOPLUS+ Clinic Normal', s:'09:00', e:'18:00', h1:9, h2:18, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
  'Clinic Vormittag': {t:'VELOPLUS+ Clinic Vormittag', s:'09:00', e:'13:00', h1:9, h2:13, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
  'Oeffnen':          {t:'VELOPLUS+ Oeffnen', s:'08:30', e:'17:30', h1:8.5, h2:17.5, bg:'#fef9c3', bd:'#ca8a04', tx:'#854d0e'},
  'Schliessen':       {t:'VELOPLUS+ Schliessen', s:'09:30', e:'18:30', h1:9.5, h2:18.5, bg:'#cffafe', bd:'#0891b2', tx:'#155e75'},
  'Kasse Nachmittag': {t:'VELOPLUS+ Kasse Nachmittag', s:'13:00', e:'18:00', h1:13, h2:18, bg:'#ffe4e6', bd:'#f43f5e', tx:'#9f1239'},
  'Samstag Normal':   {t:'VELOPLUS+ Samstag Normal', s:'08:30', e:'16:00', h1:8.5, h2:16, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
  'Ferien':           {t:'🌴 Ferien', s:'08:00', e:'17:00', h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'}
};

let allPlans = JSON.parse(localStorage.getItem('vp_all_plans_v6')) || [
  {id:1, date:'2026-12-15', t:'VELOPLUS+ Clinic Normal', s:'09:00', e:'18:00', h1:9, h2:18, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
  {id:2, date:'2026-12-16', t:'🌴 Ferien', s:'08:00', e:'17:00', h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'},
  {id:3, date:'2026-12-17', t:'🌴 Ferien', s:'08:00', e:'17:00', h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'},
  {id:4, date:'2026-12-18', t:'VELOPLUS+ Clinic Vormittag', s:'09:00', e:'13:00', h1:9, h2:13, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'}
];
function savePlans(){ localStorage.setItem('vp_all_plans_v6', JSON.stringify(allPlans)); }
document.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if(btn && btn.textContent.includes('Einsatzplan Sync')){
    e.preventDefault(); e.stopImmediatePropagation();
    openTimetoolSync();
  }
}, true);

function openTimetoolSync(){
  let m = document.getElementById('ttModal') || document.body.appendChild(Object.assign(document.createElement('div'), {id:'ttModal', style:'position:fixed;inset:0;background:rgba(15,23,42,.65);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px'}));
  m.style.display = 'flex';
  m.innerHTML = '<div style="background:#fdfbf7;border:2px solid #e11d48;border-radius:20px;padding:20px;width:100%;max-width:420px;font-family:-apple-system,sans-serif">' +
    '<div style="display:flex;justify-content:space-between;margin-bottom:10px"><h3 style="margin:0;color:#9f1239;font-size:16px">🚲 Timetool PDF einlesen</h3><button onclick="ttModal.style.display=\'none\'" style="border:none;background:none;font-size:18px;cursor:pointer">✕</button></div>' +
    '<p style="font-size:12px;color:#475569;margin-bottom:12px">Liest automatisch <b>Aeschbacher Markus</b> am exakten Datum ein.</p>' +
    '<input id="ttFile" type="file" accept=".pdf" onchange="runTimetoolParser(this)" style="margin-bottom:12px;font-size:12px">' +
    '<div id="ttStatus" style="font-size:12px;font-weight:700;color:#2e6f40;margin-bottom:10px"></div>' +
    '<button onclick="addManualShift()" style="width:100%;background:#f1f5f9;border:none;padding:9px;border-radius:10px;font-weight:700;cursor:pointer">+ Manuell eintragen</button></div>';
}

function addManualShift(){
  const ds = prompt('Datum (YYYY-MM-DD):', '2026-12-15');
  const t = prompt('Titel:', 'VELOPLUS+ Clinic Normal');
  const s = prompt('Start (HH:MM):', '09:00');
  const e = prompt('Ende (HH:MM):', '18:00');
  if(ds && t && s && e){
    const p1 = s.split(':'), p2 = e.split(':');
    allPlans.push({id:Date.now(), date:ds, t, s, e, h1:Number(p1[0])+Number(p1[1])/60, h2:Number(p2[0])+Number(p2[1])/60, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'});
    savePlans(); document.getElementById('ttModal').style.display = 'none';
  }
}
async function runTimetoolParser(inp){
  if(!inp.files[0]) return;
  const st = document.getElementById('ttStatus'); st.textContent = '⏳ Lese PDF...';
  const cdn = 'https://' + ['cdnjs.cloudflare', 'com'].join('.') + '/ajax/libs/pdf.js/3.11.174/';
  if(!window.pdfjsLib){
    await new Promise(r => { const s=document.createElement('script'); s.src=cdn+'pdf.min.js'; s.onload=r; document.head.appendChild(s); });
    pdfjsLib.GlobalWorkerOptions.workerSrc = cdn + 'pdf.worker.min.js';
  }
  const pdf = await pdfjsLib.getDocument({data: await inp.files[0].arrayBuffer()}).promise;
  let startDate = null, imported = [];
  for(let p=1; p<=pdf.numPages; p++){
    const tc = await (await pdf.getPage(p)).getTextContent();
    const items = tc.items.map(it => ({str:it.str.trim(), x:it.transform[4], y:it.transform[5]})).filter(i=>i.str);
    if(!startDate){ const m = items.map(i=>i.str).join(' ').match(/(\d{2})-(\d{2})-(\d{4})\s+bis/); if(m) startDate = new Date(m[3]+'-'+m[2]+'-'+m[1]+'T12:00:00'); }
    const cols = ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'].map((dn,idx)=>{ const h=items.find(i=>i.str.startsWith(dn)); return h?{idx,x:h.x}:null; }).filter(Boolean);
    const me = items.find(i => i.str.includes('Aeschbacher'));
    if(me && cols.length>=5 && startDate){
      items.filter(i => Math.abs(i.y - me.y) < 30 && i.x > cols[0].x - 30).forEach(ri => {
        const k = Object.keys(shiftMap).find(key => ri.str.includes(key));
        if(k){
          let best = cols[0]; cols.forEach(c => { if(Math.abs(ri.x-c.x) < Math.abs(ri.x-best.x)) best=c; });
          const dt = new Date(startDate); dt.setDate(startDate.getDate() + best.idx);
          imported.push(Object.assign({id:Date.now()+Math.random(), date:dt.toISOString().split('T')[0]}, shiftMap[k]));
        }
      });
    }
  }
  if(imported.length){
    allPlans = allPlans.filter(x => !imported.map(i=>i.date).includes(x.date)).concat(imported);
    savePlans(); st.textContent = '✅ ' + imported.length + ' Schichten übernommen!';
    setTimeout(() => document.getElementById('ttModal').style.display='none', 1000);
  } else st.textContent = '⚠️ Keine Schichten gefunden.';
}

setInterval(() => {
  document.querySelectorAll('div').forEach(el => {
    if(!el.dataset.ttC && el.children.length <= 2 && (el.textContent.includes('08:00-17:00 VELOPLUS') || el.textContent.includes('08:00-18:00'))) el.style.display = 'none';
  });
  const hdrs = Array.from(document.querySelectorAll('*')).filter(e => e.children.length===0 && e.textContent.trim().match(/^(Mo|Di|Mi|Do|Fr|Sa|So)\s+\d{1,2}\.?$/));
  const putzEl = Array.from(document.querySelectorAll('div')).find(d => d.textContent.includes('08:30-11:30') && d.style && d.style.position === 'absolute');
  if(hdrs.length < 7 || !putzEl || !putzEl.parentElement || !putzEl.parentElement.parentElement) return;
  const dayCols = Array.from(putzEl.parentElement.parentElement.children).filter(c => c.offsetHeight > 400);
  if(dayCols.length < 7) return;
  const wDates = hdrs.slice(0,7).map(h => new Date(2026, 11, Number(h.textContent.match(/\d{1,2}/)[0]), 12).toISOString().split('T')[0]);
  document.querySelectorAll('[data-tt-c="1"]').forEach(x => x.remove());
  allPlans.forEach(item => {
    const ci = wDates.indexOf(item.date); if(ci === -1 || !dayCols[ci]) return;
    const rowH = dayCols[ci].offsetHeight / 16, b = document.createElement('div');
    b.dataset.ttC = '1'; dayCols[ci].style.position = 'relative';
    b.style.cssText = 'position:absolute;left:3px;right:3px;top:'+((item.h1-6)*rowH)+'px;height:'+Math.max((item.h2-item.h1)*rowH,28)+'px;background:'+item.bg+';border-left:4px solid '+item.bd+';color:'+item.tx+';border-radius:8px;padding:5px 7px;font-size:11px;font-weight:700;cursor:pointer;z-index:15;box-shadow:0 2px 5px rgba(0,0,0,0.1)';
    b.innerHTML = item.s + '–' + item.e + '<br>' + item.t;
    b.onclick = e => { e.stopPropagation(); const n = prompt('Bearbeiten (Titel) oder LOESCHEN:', item.t); if(!n)return; if(n.toUpperCase()==='LOESCHEN') allPlans=allPlans.filter(x=>x.id!==item.id); else item.t=n; savePlans(); };
    dayCols[ci].appendChild(b);
  });
}, 600);
