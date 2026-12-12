const pdfScript = document.createElement('script');
pdfScript.src = 'https://cloudflare.com';
pdfScript.onload = () => { if(window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cloudflare.com'; };
document.head.appendChild(pdfScript);

function makeCollapsible(box, title, openDefault){
  if(!box || box.dataset.acc) return;
  box.dataset.acc = '1';
  const inner = document.createElement('div');
  while(box.firstChild) inner.appendChild(box.firstChild);
  inner.style.display = openDefault ? 'block' : 'none';
  inner.style.marginTop = '10px';

  const hdr = document.createElement('div');
  hdr.style.cssText = 'display:flex;justify-content:space-between;align-items:center;cursor:pointer;font-weight:800;font-size:14px;color:#3d3522;padding:2px 0';
  hdr.innerHTML = '<span>' + title + '</span><span style="color:#d97706">' + (openDefault ? '▲ Einklappen' : '▼ Ausklappen') + '</span>';
  hdr.onclick = () => {
    const isOpen = inner.style.display === 'block';
    inner.style.display = isOpen ? 'none' : 'block';
    hdr.lastChild.textContent = isOpen ? '▼ Ausklappen' : '▲ Einklappen';
  };
  box.appendChild(hdr);
  box.appendChild(inner);
}

const origVCalAcc = window.vCal;
window.vCal = function(){
  origVCalAcc();
  if(window.innerWidth <= 820){
    const boxes = document.querySelectorAll('#view .box');
    if(boxes.length >= 3){
      boxes.item(0).style.display = 'block';
      boxes.item(1).style.display = 'block';
      makeCollapsible(boxes.item(0), '📆 Monatskalender & Filter', false);
      makeCollapsible(boxes.item(1), '🗓️ Wochenübersicht (24h)', false);
      makeCollapsible(boxes.item(2), '✓ Mein Tag (Heute)', true);
    }
  }
};
if(window.innerWidth <= 820) vCal();

window.handleVeloplusFile = async function(inp){
  if(!inp.files || !inp.files[0]) return;
  const file = inp.files[0];
  const who = (document.getElementById('vpNameIn')?.value || localStorage.getItem('o3_vp_name') || 'Markus').trim().toLowerCase();
  localStorage.setItem('o3_vp_name', who);

  let fullText = '';
  try {
    if(file.name.toLowerCase().endsWith('.pdf') && window.pdfjsLib){
      const buf = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({data: buf}).promise;
      for(let p = 1; p <= pdf.numPages; p++){
        const page = await pdf.getPage(p);
        const content = await page.getTextContent();
        fullText += '\n' + content.items.map(it => it.str).join(' ');
      }
    } else {
      fullText = await file.text();
    }
  } catch(e){}

  parseVpSmart(fullText, who);
};

function parseVpSmart(txt, who){
  const clean = String(txt || '').replace(/\s+/g, ' ');
  const idx = clean.toLowerCase().indexOf(who);
  const slice = idx > -1 ? clean.slice(idx, idx + 320) : clean;
  const dayNames = ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
  const found = [];

  const timePairs = slice.match(/(\d{1,2}[:.]\d{2})\s*[-–]\s*(\d{1,2}[:.]\d{2})/g) || [];
  const dayTokens = slice.match(/\b(Mo|Di|Mi|Do|Fr|Sa|So)\b/gi) || [];
  const dMap = {mo:0, di:1, mi:2, do:3, fr:4, sa:5, so:6};

  if(timePairs.length > 0){
    timePairs.forEach((tp, i) => {
      const norm = tp.replace(/\./g, ':').replace(/\s+/g, '');
      const parts = norm.split(/[-–]/);
      const dIdx = dayTokens[i] ? dMap[dayTokens[i].toLowerCase()] : (i < 6 ? i : 0);
      found.push({d: dIdx, day: dayNames[dIdx], t1: parts[0], t2: parts[1]});
    });
  }

  const box = document.getElementById('scanPreviewBox');
  if(!found.length){
    box.innerHTML = '<div style="background:#fff;border:2px solid #e11d48;padding:12px;border-radius:12px;margin-bottom:12px">' +
      '<b style="color:#be123c">⚠️ Keine Zeitangaben für «' + who + '» erkannt</b>' +
      '<p style="font-size:12px;margin:6px 0">Tipp: Falls das PDF ein gescanntes Bild ist, wähle hier direkt deine Arbeitstage & Schichtzeit für diese Woche:</p>' +
      '<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px">' + ['Mo','Di','Mi','Do','Fr','Sa'].map((d,i)=>'<label style="background:#faf3dd;padding:5px 8px;border-radius:8px;font-size:12px;font-weight:700"><input type="checkbox" class="vpManD" value="'+i+'"> '+d+'</label>').join('') + '</div>' +
      '<div style="display:flex;gap:6px"><input id="vpManT" value="08:00-17:00" style="padding:7px;border:1px solid #e7d8b1;border-radius:8px;width:120px"><button class="btn" style="background:#e2001a" onclick="applyManualVp(\''+who+'\')">✓ Gewählte Tage in Kalender</button></div></div>';
    return;
  }

  box.innerHTML = '<div style="background:#ecfdf5;border:2px solid #16a34a;padding:12px;border-radius:12px;margin-bottom:12px">' +
    '<b style="color:#15803d">✓ ' + found.length + ' Schichten für «' + who + '» gefunden:</b>' +
    '<div style="margin:8px 0">' + found.map(x => '<div style="font-size:12px;padding:3px 0">📅 <b>' + x.day + ':</b> ' + x.t1 + ' – ' + x.t2 + '</div>').join('') + '</div>' +
    '<button class="btn" style="background:#16a34a;width:100%" onclick=\'commitVpList(' + JSON.stringify(found) + ',"' + who + '")\'>✓ Jetzt in Kalender + Wecker übernehmen</button></div>';
}

function commitVpList(list, who){
  list.forEach(x => {
    const hr = Number(x.t1.split(':')[0]);
    evs.push({t: x.t1 + '–' + x.t2 + ' VELOPLUS+ (' + who + ') 🔔', d: x.d, h: hr, c: '#e2001a'});
  });
  save();
  alert('✓ Alle ' + list.length + ' Schichten wurden in den Kalender eingefügt!');
  vCal();
}

function applyManualVp(who){
  const tm = (document.getElementById('vpManT').value || '08:00-17:00').replace(/\s+/g,'');
  const p = tm.split(/[-–]/);
  const days = Array.from(document.querySelectorAll('.vpManD:checked')).map(x => Number(x.value));
  if(!days.length) return;
  days.forEach(d => evs.push({t: p[0] + '–' + (p[1]||'17:00') + ' VELOPLUS+ (' + who + ') 🔔', d, h: Number(p[0].split(':')[0]), c: '#e2001a'}));
  save();
  vCal();
}
