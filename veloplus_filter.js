let myVpName = localStorage.getItem('o3_vp_name') || 'Markus';

window.handleVeloplusFile = async function(inp){
  if(!inp.files || !inp.files[0]) return;
  const file = inp.files[0];
  const nameFilter = (document.getElementById('vpNameIn')?.value || myVpName).trim().toLowerCase();
  localStorage.setItem('o3_vp_name', nameFilter);

  let rawText = '';
  try {
    const buf = await file.arrayBuffer();
    const dec = new TextDecoder('latin1').decode(buf);
    const matches = dec.match(/\(([^()]{2,80})\)/g) || [];
    rawText = matches.map(x => x.slice(1, -1)).join(' ');
    if(rawText.length < 20) rawText = await file.text();
  } catch(e){}

  extractOnlyMyDays(rawText, nameFilter);
};

function extractOnlyMyDays(text, who){
  const dayMap = {mo:0, di:1, mi:2, do:3, fr:4, sa:5, so:6};
  const lines = String(text || '').split(/[\r\n]+/);
  let myBlock = '';

  lines.forEach((ln, idx) => {
    if(ln.toLowerCase().includes(who)){
      myBlock += ' ' + ln + ' ' + (lines[idx+1] || '');
    }
  });

  const target = myBlock.trim() || text;
  const found = [];
  const parts = target.split(/[,;|]+/);
  parts.forEach(p => {
    const mDay = p.toLowerCase().match(/\b(mo|di|mi|do|fr|sa|so)\b/);
    const mTime = p.match(/(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/);
    if(mDay && mTime){
      found.push({d: dayMap[mDay[1]], dayTxt: mDay[1].toUpperCase(), t1: mTime[1], t2: mTime[2]});
    }
  });

  if(!found.length){
    alert('Im PDF wurde kein direkt lesbarer Text für "' + who + '" erkannt (evtl. Bild-PDF). Bitte kopiere deine Zeile aus dem PDF kurz in das Textfeld darunter.');
    return;
  }

  found.forEach(item => {
    const hr = Number(item.t1.split(':')[0]);
    evs.push({t: item.t1 + '–' + item.t2 + ' VELOPLUS+ (' + who + ') 🔔', d: item.d, h: hr, c: '#e2001a'});
  });
  save();
  alert('✓ Nur deine ' + found.length + ' Schichten (' + who + ') wurden in den Kalender eingefügt!');
  vCal();
}

const origVMedisVp = window.vMedis;
window.vMedis = function(){
  origVMedisVp();
  const redBox = document.querySelector('#view div[style*="#ffe4e6"]');
  if(redBox){
    redBox.insertAdjacentHTML('afterbegin',
      '<div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;background:#fff;padding:6px 10px;border-radius:10px">' +
        '<small><b>👤 Nur meine Tage filtern (Name/Kürzel):</b></small>' +
        '<input id="vpNameIn" value="' + myVpName + '" onchange="localStorage.setItem(\'o3_vp_name\',this.value)" style="flex:1;padding:5px 8px;border:1px solid #fda4af;border-radius:8px;font-weight:700">' +
      '</div>'
    );
    const btn = redBox.querySelector('button');
    if(btn) btn.onclick = () => extractOnlyMyDays(document.getElementById('vpMailTxt').value, document.getElementById('vpNameIn').value.trim().toLowerCase());
  }
};
