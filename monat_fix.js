let mYear = 2026, mMonth = 11, mDay = 12;

function buildMiniCalHtml(){
  const mNames = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const firstDow = (new Date(mYear, mMonth, 1).getDay() + 6) % 7;
  const daysInM = new Date(mYear, mMonth + 1, 0).getDate();
  const selDate = new Date(mYear, mMonth, mDay);
  const selDow = (selDate.getDay() + 6) % 7;
  const weekStart = mDay - selDow;
  const weekEnd = weekStart + 6;

  let h = '<div id="miniCalWrap" style="margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #ede2c4">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:12px">';
  h += '<b>' + mNames[mMonth] + ' ' + mYear + '</b>';
  h += '<div style="display:flex;gap:4px">';
  h += '<button type="button" onclick="event.stopPropagation();stepMiniMonth(-1)" style="border:none;background:#faf3dd;color:#d97706;font-weight:900;padding:3px 7px;border-radius:6px;cursor:pointer">◀</button>';
  h += '<button type="button" onclick="event.stopPropagation();jumpTodayMini()" style="border:none;background:#faf3dd;color:#453a22;font-weight:700;padding:3px 6px;border-radius:6px;font-size:10px;cursor:pointer">Heute</button>';
  h += '<button type="button" onclick="event.stopPropagation();stepMiniMonth(1)" style="border:none;background:#faf3dd;color:#d97706;font-weight:900;padding:3px 7px;border-radius:6px;cursor:pointer">▶</button>';
  h += '</div></div>';

  h += '<div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:11px;gap:2px">';
  ['M','D','M','D','F','S','S'].forEach(d => h += '<b style="color:#6b5c3e;padding:2px">' + d + '</b>');
  for(let e = 0; e < firstDow; e++) h += '<span></span>';

  for(let d = 1; d <= daysInM; d++){
    const isSel = (d === mDay);
    const inWeek = (d >= weekStart && d <= weekEnd);
    const st = isSel
      ? 'background:#d97706;color:#fff;border-radius:50%;font-weight:800'
      : (inWeek ? 'background:#fef3c7;color:#b45309;border-radius:8px;font-weight:700' : 'color:#3d3522');
    h += '<div onclick="event.stopPropagation();selectMiniDay(' + d + ')" style="padding:5px 0;cursor:pointer;' + st + '">' + d + '</div>';
  }
  return h + '</div></div>';
}

window.stepMiniMonth = function(delta){
  mMonth += delta;
  if(mMonth < 0){ mMonth = 11; mYear--; }
  if(mMonth > 11){ mMonth = 0; mYear++; }
  const maxD = new Date(mYear, mMonth + 1, 0).getDate();
  if(mDay > maxD) mDay = maxD;
  vCal();
};

window.selectMiniDay = function(d){
  mDay = d;
  vCal();
};

window.jumpTodayMini = function(){
  const now = new Date();
  mYear = now.getFullYear();
  mMonth = now.getMonth();
  mDay = now.getDate();
  vCal();
};

const origVCalFix = window.vCal;
window.vCal = function(){
  origVCalFix();
  const leftBox = document.querySelector('#view .box');
  if(leftBox){
    const oldMini = leftBox.querySelector('#miniCalWrap') || leftBox.querySelector('div[style*="border-bottom"]');
    if(oldMini) oldMini.outerHTML = buildMiniCalHtml();
  }

  const picked = new Date(mYear, mMonth, mDay);
  const dow = (picked.getDay() + 6) % 7;
  const monday = new Date(mYear, mMonth, mDay - dow);
  const dNames = ['Mo','Di','Mi','Do','Fr','Sa','So'];
  const mShort = ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];

  const hdrs = document.querySelectorAll('.wgrid .whdr');
  for(let i = 0; i < 7; i++){
    if(hdrs[i + 1]){
      const cur = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      hdrs[i + 1].textContent = dNames[i] + ' ' + cur.getDate();
      hdrs[i + 1].style.background = (i === dow) ? '#fef3c7' : '';
      hdrs[i + 1].style.color = (i === dow) ? '#b45309' : '';
    }
  }

  const rightBox = document.querySelectorAll('#view .box')[2];
  if(rightBox){
    const dayEvs = evs.filter(e => e.d === dow);
    const newsHtml = '<br><b>📰 News Bern</b><br><br><div class="ev" onclick="openExt(\'www.watson.ch\')">🔴 watson.ch ↗</div><div class="ev" onclick="openExt(\'www.ronorp.net/bern\')">🦉 Ron Orp Bern ↗</div>';
    const listHtml = dayEvs.length
      ? dayEvs.map(e => '<div class="ev" style="border-color:'+(e.c||'#d97706')+'" onclick="ring(\''+e.t+'\')">'+e.t+'</div>').join('')
      : '<div style="font-size:12px;color:#6b5c3e;padding:8px 0">Keine Termine an diesem Tag.</div>';
    rightBox.innerHTML = '<b style="color:#d97706">✓ Mein Tag (' + dNames[dow] + ', ' + mDay + '. ' + mShort[mMonth] + ')</b><br><br>' + listHtml + newsHtml;
  }
};
vCal();
