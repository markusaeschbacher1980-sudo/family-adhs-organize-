(function(){
  const s = document.createElement('script');
  s.src = 'https://cloudflare.com';
  s.onload = () => {
    if(window.pdfjsLib){
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cloudflare.com';
    }
  };
  document.head.appendChild(s);
})();

let lastPdfText = '';

window.handleVeloplusFile = async function(inp){
  if(!inp.files || !inp.files[0]) return;
  const file = inp.files[0];
  const who = (document.getElementById('vpNameIn')?.value || localStorage.getItem('o3_vp_name') || 'Markus').trim().toLowerCase();
  localStorage.setItem('o3_vp_name', who);

  const box = document.getElementById('scanPreviewBox');
  if(box) box.innerHTML = '<div style="background:#fef3c7;padding:12px;border-radius:12px;margin-bottom:12px">⏳ <b>PDF wird ausgelesen für «' + who + '»...</b></div>';

  try {
    if(!window.pdfjsLib) throw new Error('PDF-Bibliothek lädt noch – bitte in 2 Sekunden nochmals klicken.');
    const buf = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({data: buf}).promise;
    const found = [];
    const dayNames = ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
    const dMap = {mo:0, di:1, mi:2, do:3, fr:4, sa:5, so:6};
    let allStrings = [];

    for(let p = 1; p <= pdf.numPages; p++){
      const page = await pdf.getPage(p);
      const tc = await page.getTextContent();
      const items = tc.items.map(it => ({
        str: String(it.str || '').trim(),
        x: Math.round(it.transform[4]),
        y: Math.round(it.transform[5])
      })).filter(it => it.str.length > 0);

      allStrings.push(items.map(i => i.str).join(' | '));

      const dayHeaders = [];
      items.forEach(it => {
        const m = it.str.toLowerCase().match(/^(mo|di|mi|do|fr|sa|so)\b/);
        if(m) dayHeaders.push({d: dMap[m[1]], x: it.x});
      });

      const nameItems = items.filter(it => it.str.toLowerCase().includes(who));
      nameItems.forEach(ni => {
        const rowItems = items.filter(it => Math.abs(it.y - ni.y) <= 18 && it.x >= ni.x - 10).sort((a,b) => a.x - b.x);
        rowItems.forEach((cell, idx) => {
          const tm = cell.str.match(/(\d{1,2}[:.]\d{2})\s*[-–]\s*(\d{1,2}[:.]\d{2})/);
          if(tm){
            let dIdx = idx < 7 ? idx : 0;
            if(dayHeaders.length > 0){
              let best = dayHeaders[0], minDist = 9999;
              dayHeaders.forEach(dh => {
                const dist = Math.abs(dh.x - cell.x);
                if(dist < minDist){ minDist = dist; best = dh; }
              });
              dIdx = best.d;
            }
            const t1 = tm[1].replace('.', ':'), t2 = tm[2].replace('.', ':');
            found.push({d: dIdx, day: dayNames[dIdx], t1, t2});
          }
        });
      });
    }

    lastPdfText = allStrings.join('\n');

    if(!found.length){
      showVpFallback(who, 'Für «' + who + '» wurden keine Uhrzeiten (z.B. 08:00-17:00) gefunden.');
      return;
    }

    box.innerHTML = '<div style="background:#ecfdf5;border:2px solid #16a34a;padding:12px;border-radius:12px;margin-bottom:12px">' +
      '<b style="color:#15803d">✓ ' + found.length + ' Schichten für «' + who + '» erkannt:</b>' +
      '<div style="margin:8px 0">' + found.map(x => '<div style="font-size:12px;padding:3px 0">📅 <b>' + x.day + ':</b> ' + x.t1 + ' – ' + x.t2 + '</div>').join('') + '</div>' +
      '<button class="btn" style="background:#16a34a;width:100%" onclick=\'commitVpList(' + JSON.stringify(found) + ',"' + who + '")\'>✓ In Kalender + Wecker übernehmen</button></div>';
  } catch(err){
    showVpFallback(who, err.message);
  }
};

function showVpFallback(who, msg){
  const box = document.getElementById('scanPreviewBox');
  box.innerHTML = '<div style="background:#fff;border:2px solid #e11d48;padding:12px;border-radius:12px;margin-bottom:12px">' +
    '<b style="color:#be123c">⚠️ ' + msg + '</b>' +
    (lastPdfText ? '<details style="margin:6px 0;font-size:11px"><summary style="cursor:pointer;color:#0284c7;font-weight:700">🔍 Gelesenen PDF-Text anzeigen (zum Prüfen)</summary><pre style="white-space:pre-wrap;background:#f8fafc;padding:6px;border-radius:6px;max-height:120px;overflow:auto;margin-top:4px">' + lastPdfText.slice(0, 1500) + '</pre></details>' : '') +
    '<p style="font-size:12px;margin:6px 0">Tage & Schichtzeit für «' + who + '» direkt anhaken:</p>' +
    '<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px">' + ['Mo','Di','Mi','Do','Fr','Sa'].map((d,i)=>'<label style="background:#faf3dd;padding:5px 8px;border-radius:8px;font-size:12px;font-weight:700"><input type="checkbox" class="vpManD" value="'+i+'"> '+d+'</label>').join('') + '</div>' +
    '<div style="display:flex;gap:6px"><input id="vpManT" value="08:00-17:00" style="padding:7px;border:1px solid #e7d8b1;border-radius:8px;width:120px"><button class="btn" style="background:#e2001a" onclick="applyManualVp(\''+who+'\')">✓ In Kalender</button></div></div>';
}
