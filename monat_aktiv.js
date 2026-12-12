let calYear = 2026, calMonth = 11, selDay = 12;

function renderInteractiveMiniCal(){
  const mNames = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const firstDow = (new Date(calYear, calMonth, 1).getDay() + 6) % 7;
  const daysInM = new Date(calYear, calMonth + 1, 0).getDate();

  let h = '<div style="margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #ede2c4">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:12px">';
  h += '<b>' + mNames[calMonth] + ' ' + calYear + '</b>';
  h += '<div><button type="button" onclick="changeMiniMonth(-1)" style="border:none;background:#faf3dd;color:#d97706;font-weight:900;padding:2px 6px;border-radius:6px;cursor:pointer">◀</button> ';
  h += '<button type="button" onclick="changeMiniMonth(1)" style="border:none;background:#faf3dd;color:#d97706;font-weight:900;padding:2px 6px;border-radius:6px;cursor:pointer">▶</button></div></div>';

  h += '<div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:10px;gap:2px">';
  ['M','D','M','D','F','S','S'].forEach(d => h += '<b style="color:#6b5c3e;padding:2px">' + d + '</b>');
  for(let e = 0; e < firstDow; e++) h += '<span></span>';

  for(let d = 1; d <= daysInM; d++){
    const isSel = (d === selDay);
    const st = isSel
      ? 'background:#d97706;color:#fff;border-radius:50%;font-weight:800'
      : 'color:#3d3522;border-radius:50%';
    h += '<div onclick="pickMiniDay(' + d + ')" style="padding:4px 0;cursor:pointer;' + st + '">' + d + '</div>';
  }
  return h + '</div></div>';
}

window.changeMiniMonth = function(delta){
  calMonth += delta;
  if(calMonth < 0){ calMonth = 11; calYear--; }
  if(calMonth > 11){ calMonth = 0; calYear++; }
  selDay = 1;
  vCal();
};

window.pickMiniDay = function(d){
  selDay = d;
  vCal();
};

const origVCalMini = window.vCal;
window.vCal = function(){
  origVCalMini();
  const leftBox = document.querySelector('#view .box');
  if(leftBox && leftBox.firstElementChild){
    const target = leftBox.querySelector('div[style*="border-bottom"]') || leftBox.firstElementChild;
    if(target && target.textContent.includes('202')){
      target.outerHTML = renderInteractiveMiniCal();
    }
  }
  const picked = new Date(calYear, calMonth, selDay);
  const dow = (picked.getDay() + 6) % 7;
  const monday = new Date(calYear, calMonth, selDay - dow);
  const dNames = ['Mo','Di','Mi','Do','Fr','Sa','So'];
  const hdrs = document.querySelectorAll('.wgrid .whdr');
  for(let i = 0; i < 7; i++){
    if(hdrs[i + 1]){
      const cur = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      hdrs[i + 1].textContent = dNames[i] + ' ' + cur.getDate();
      hdrs[i + 1].style.background = (i === dow) ? '#fef3c7' : '';
      hdrs[i + 1].style.color = (i === dow) ? '#b45309' : '';
    }
  }
  const mNames = ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
  const rTitle = document.querySelectorAll('#view .box')[2]?.querySelector('b');
  if(rTitle && rTitle.textContent.includes('Mein Tag')){
    rTitle.textContent = '✓ Mein Tag (' + dNames[dow] + ', ' + selDay + '. ' + mNames[calMonth] + ')';
  }
};
vCal();
