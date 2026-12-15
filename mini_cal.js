let mcY = 2026, mcM = 11, mcSel = 15;

function renderMiniCal(){
  const main = document.getElementById('view');
  if(!main || !main.innerHTML.includes('24H') && !main.innerHTML.includes('MEZ')) return;
  let side = document.getElementById('miniCalSide');
  if(!side){
    side = document.createElement('div');
    side.id = 'miniCalSide';
    side.className = 'box';
    side.style.cssText = 'flex:0 0 215px;max-width:215px;padding:12px';
    main.insertBefore(side, main.firstChild);
  }
  const mNames = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const first = (new Date(mcY, mcM, 1).getDay() + 6) % 7;
  const days = new Date(mcY, mcM + 1, 0).getDate();
  let g = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d=>'<b style="font-size:10px;color:#64748b;text-align:center">'+d+'</b>').join('');
  for(let i=0; i<first; i++) g += '<div></div>';
  for(let d=1; d<=days; d++){
    const isT = (mcY===2026 && mcM===11 && d===15), isS = (d===mcSel);
    g += '<div onclick="mcSel='+d+';renderMiniCal()" style="text-align:center;font-size:11px;padding:5px 2px;border-radius:8px;cursor:pointer;font-weight:'+(isT||isS?'800':'500')+';background:'+(isT?'#ea8c1e':(isS?'#fef3c7':'transparent'))+';color:'+(isT?'#fff':'#1e293b')+'">'+d+'</div>';
  }
  side.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><button class="btn" style="padding:3px 7px" onclick="mcM--;if(mcM<0){mcM=11;mcY--;}renderMiniCal()">◀</button><b style="font-size:12px">'+mNames[mcM]+' '+mcY+'</b><button class="btn" style="padding:3px 7px" onclick="mcM++;if(mcM>11){mcM=0;mcY++;}renderMiniCal()">▶</button></div>' +
    '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;margin-bottom:10px">'+g+'</div>' +
    '<button class="btn" style="width:100%;background:#2e6f40;font-size:11px" onclick="mcY=2026;mcM=11;mcSel=15;renderMiniCal()">📍 Heute (Di, 15. Dez)</button>';
}
setInterval(renderMiniCal, 700);
