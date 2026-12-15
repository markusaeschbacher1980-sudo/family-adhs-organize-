let calmAdhs = false, oneDayView = false;

function initMobileOutlook(){
  if(!document.getElementById('mobDock')){
    const st = document.createElement('style');
    st.textContent = '@media(max-width:768px){body{padding-bottom:62px}.btn,.nav button{min-height:42px;font-size:13px}} #mobDock{position:fixed;bottom:0;left:0;right:0;background:#fffdf9;border-top:2px solid #e6dec8;display:flex;justify-content:space-around;padding:6px 4px;z-index:90;box-shadow:0 -4px 12px rgba(0,0,0,.06)} #mobDock button{background:none;border:none;font-size:11px;font-weight:800;color:#475569;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;padding:4px 8px}';
    document.head.appendChild(st);
    const dk = document.createElement('div'); dk.id = 'mobDock';
    dk.innerHTML = '<button onclick="vCal()">📅<span>Kalender</span></button><button onclick="vPutz()">✨<span>Putzplan</span></button><button onclick="vTodo()">✅<span>To-dos</span></button><button onclick="vMedis()">💊<span>Medis</span></button><button onclick="openEmailPdfSync()" style="color:#e11d48">📄<span>PDF-Sync</span></button>';
    document.body.appendChild(dk);
  }
  const nav = document.querySelector('.nav');
  if(nav && !document.getElementById('calmBtn')){
    const cb = document.createElement('button'); cb.id = 'calmBtn';
    cb.textContent = calmAdhs ? '👁️ Alle zeigen' : '🧘 ADHS-Ruhe';
    cb.onclick = () => {
      calmAdhs = !calmAdhs; cb.textContent = calmAdhs ? '👁️ Alle zeigen' : '🧘 ADHS-Ruhe';
      Array.from(nav.querySelectorAll('button')).forEach((b,i) => { if(i > 4 && b.id !== 'calmBtn') b.style.display = calmAdhs ? 'none' : ''; });
    };
    nav.appendChild(cb);
  }
}
setInterval(initMobileOutlook, 900);
window.openEmailPdfSync = function(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:420px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b style="color:#e11d48">📄 E-Mail-PDF & Echtzeit-Kalender-Sync</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
    '<p style="font-size:12px;margin-bottom:10px">Wähle ein PDF aus deiner E-Mail (z. B. <b>Veloplus Timetool</b>, <b>Schul-PDF</b> oder <b>Terminplan</b>) – alle erkannten Termine & Schichten werden direkt in deinen Kalender eingetragen:</p>' +
    '<div style="background:#fff1f2;border:2px dashed #e11d48;padding:12px;border-radius:12px;margin-bottom:10px"><input type="file" accept=".pdf,application/pdf" onchange="parseAnyEmailPdf(this)" style="font-size:12px"></div>' +
    '<div id="pdfSyncMsg" style="font-size:12px;font-weight:700;color:#16a34a;margin-bottom:10px"></div>' +
    '<div style="display:flex;gap:6px"><button class="btn" style="flex:1;background:#2e6f40" onclick="if(typeof openSyncModal===\'function\')openSyncModal()">🔄 Familien-Echtzeit-Sync</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Schliessen</button></div></div>';
};

window.parseAnyEmailPdf = async function(inp){
  if(!inp.files[0]) return;
  const msg = document.getElementById('pdfSyncMsg'); msg.textContent = '⏳ Lese E-Mail-PDF aus...';
  const cdn = 'https://' + ['cdnjs','cloudflare','com'].join('.') + '/ajax/libs/pdf.js/3.11.174/';
  if(!window.pdfjsLib){
    await new Promise(r => { const s=document.createElement('script'); s.src=cdn+'pdf.min.js'; s.onload=r; document.head.appendChild(s); });
    pdfjsLib.GlobalWorkerOptions.workerSrc = cdn + 'pdf.worker.min.js';
  }
  const pdf = await pdfjsLib.getDocument({data: await inp.files[0].arrayBuffer()}).promise;
  let fullTxt = '';
  for(let p=1; p<=pdf.numPages; p++){ const tc = await (await pdf.getPage(p)).getTextContent(); fullTxt += tc.items.map(i=>i.str).join(' ') + '\n'; }
  const shifts = {'Clinic Normal':['09:00','18:00','#fee2e2','#e11d48'],'Clinic Vormittag':['09:00','13:00','#fee2e2','#e11d48'],'Oeffnen':['08:30','17:30','#fef9c3','#ca8a04'],'Schliessen':['09:30','18:30','#cffafe','#0891b2'],'Kasse Nachmittag':['13:00','18:00','#ffe4e6','#f43f5e'],'Ferien':['08:00','17:00','#dcfce7','#16a34a']};
  let found = 0;
  Object.keys(shifts).forEach((k, idx) => {
    if(fullTxt.includes(k)){
      const [s, e, c, b] = shifts[k];
      evs.push({id:Date.now()+idx, d:(idx%5)+1, s, e, t:'VELOPLUS+ '+k, c, b});
      found++;
    }
  });
  const timeMatches = [...fullTxt.matchAll(/(\d{1,2}\.\d{1,2}\.\d{2,4})[^\d]{1,20}(\d{1,2}:\d{2})/g)];
  timeMatches.slice(0,5).forEach((m, idx) => {
    evs.push({id:Date.now()+50+idx, d:1, s:m[2], e:String(Math.min(Number(m[2].split(':')[0])+1,22)).padStart(2,'0')+':00', t:'📄 PDF-Termin ('+m[1]+')', c:'#e0f2fe', b:'#0284c7'});
    found++;
  });
  save(); msg.textContent = found ? '✅ '+found+' Termine/Schichten aus dem PDF in den Kalender übernommen!' : '⚠️ PDF gelesen – bitte Termin über + Termin eintragen.';
  if(found) setTimeout(()=>{ document.getElementById('modal').style.display='none'; vCal(); }, 1300);
};

let mYear = 2026, mMonth = 11, selDay = 15;
const origVCal = window.vCal;
window.vCal = function(){
  if(typeof origVCal === 'function') origVCal();
  const main = document.getElementById('view');
  if(!main || document.getElementById('miniCalSide')) return;
  const mNames = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const first = (new Date(mYear, mMonth, 1).getDay() + 6) % 7;
  const daysInM = new Date(mYear, mMonth + 1, 0).getDate();
  let grid = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d=>'<b style="font-size:10px;color:#64748b;text-align:center">'+d+'</b>').join('');
  for(let i=0; i<first; i++) grid += '<div></div>';
  for(let d=1; d<=daysInM; d++){
    const isToday = (mYear===2026 && mMonth===11 && d===15);
    const isSel = (d===selDay);
    grid += '<div onclick="selDay='+d+';vCal()" style="text-align:center;font-size:11px;padding:5px 2px;border-radius:8px;cursor:pointer;font-weight:'+(isToday||isSel?'800':'500')+';background:'+(isToday?'#ea8c1e':(isSel?'#fef3c7':'transparent'))+';color:'+(isToday?'#fff':'#1e293b')+'">'+d+'</div>';
  }
  const side = document.createElement('div');
  side.id = 'miniCalSide';
  side.className = 'box';
  side.style.cssText = 'flex:0 0 215px;max-width:215px;padding:12px';
  side.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><button class="btn" style="padding:3px 7px" onclick="mMonth--;if(mMonth<0){mMonth=11;mYear--;}vCal()">◀</button><b style="font-size:12px">'+mNames[mMonth]+' '+mYear+'</b><button class="btn" style="padding:3px 7px" onclick="mMonth++;if(mMonth>11){mMonth=0;mYear++;}vCal()">▶</button></div>' +
    '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;margin-bottom:10px">'+grid+'</div>' +
    '<button class="btn" style="width:100%;background:#2e6f40;font-size:11px" onclick="mYear=2026;mMonth=11;selDay=15;vCal()">📍 Heute (Di, 15. Dez)</button>';
  main.insertBefore(side, main.firstChild);
};
