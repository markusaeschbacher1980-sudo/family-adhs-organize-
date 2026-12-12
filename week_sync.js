function getIsoWeek(dt){
  const d = new Date(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function isoStr(dt){
  return dt.getFullYear() + '-' + String(dt.getMonth()+1).padStart(2,'0') + '-' + String(dt.getDate()).padStart(2,'0');
}

window.shiftWeek = function(deltaDays){
  const next = new Date(mYear, mMonth, mDay + deltaDays);
  mYear = next.getFullYear();
  mMonth = next.getMonth();
  mDay = next.getDate();
  vCal();
};

const origVCalWeek = window.vCal;
window.vCal = function(){
  origVCalWeek();
  const picked = new Date(mYear, mMonth, mDay);
  const dow = (picked.getDay() + 6) % 7;
  const monday = new Date(mYear, mMonth, mDay - dow);
  const kw = getIsoWeek(picked);
  const mNames = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];

  const boxes = document.querySelectorAll('#view .box');
  const midBox = boxes[1];
  if(midBox){
    const topBar = midBox.querySelector('div');
    if(topBar){
      topBar.innerHTML =
        '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
          '<button class="btn" onclick="openTModal(' + dow + ',10)">+ Neues Ereignis</button>' +
          '<button class="btn-g" onclick="shiftWeek(-7)">◀</button>' +
          '<button class="btn-g" onclick="const n=new Date();mYear=n.getFullYear();mMonth=n.getMonth();mDay=n.getDate();vCal()">Heute</button>' +
          '<button class="btn-g" onclick="shiftWeek(7)">▶</button>' +
          '<b style="font-size:13px;margin-left:4px">' + mNames[mMonth] + ' ' + mYear + ' • KW ' + kw + '</b>' +
        '</div>';
    }
  }

  const weekDates = [];
  for(let i = 0; i < 7; i++){
    weekDates.push(isoStr(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i)));
  }

  const offCols = kats.filter(k => !k.vis).map(k => k.col);
  document.querySelectorAll('.wgrid .cell').forEach((cell, idx) => {
    const col = idx % 8, hr = Math.floor(idx / 8);
    if(col === 0) return;
    const dIdx = col - 1;
    const curDate = weekDates[dIdx];
    cell.style.position = 'relative';
    cell.style.background = (dIdx === dow) ? 'rgba(254, 243, 199, 0.45)' : '';
    cell.innerHTML = '';

    evs.filter(e => e.d === dIdx && e.h === hr && !offCols.includes(e.c) && (!e.date || e.date === curDate || e.t.includes('🔁'))).forEach(e => {
      const sp = typeof parseSpanHours === 'function' ? parseSpanHours(e.t) : null;
      const dur = sp ? (sp.end - sp.start) : 1;
      const topPx = sp ? Math.round((sp.start - hr) * 40) : 2;
      const hPx = Math.max(Math.round(dur * 40) - 3, 24);
      const bg = e.c === '#e2001a' ? 'rgba(226, 0, 26, 0.18)' : 'rgba(217, 119, 6, 0.16)';
      const el = document.createElement('div');
      el.className = 'ev';
      el.style.cssText = 'position:absolute;left:2px;right:2px;top:'+topPx+'px;height:'+hPx+'px;z-index:12;background:'+bg+';border-left:4px solid '+(e.c||'#d97706')+';display:flex;flex-direction:column;align-items:flex-start;padding:4px 6px;overflow:hidden';
      el.innerHTML = '<b style="font-size:10px;line-height:1.2">' + e.t + '</b>';
      el.onclick = (ev) => { ev.stopPropagation(); ring(e.t); };
      cell.appendChild(el);
    });
  });
};
vCal();
