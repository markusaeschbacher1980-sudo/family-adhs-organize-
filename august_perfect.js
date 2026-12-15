window.vCal = function(){
  const isMob = window.innerWidth <= 820;
  const allDays = [{l:'Mo',n:'14',i:0},{l:'Di',n:'15',i:1},{l:'Mi',n:'16',i:2},{l:'Do',n:'17',i:3},{l:'Fr',n:'18',i:4},{l:'Sa',n:'19',i:5},{l:'So',n:'20',i:6}];
  const visDays = isMob ? allDays.slice(olOff, olOff + 3) : allDays;
  const pastel = [['#dbeafe','#2563eb'],['#dcfce7','#16a34a'],['#e0e7ff','#4f46e5'],['#fef3c7','#d97706']];

  let h = '<div style="max-width:960px;margin:0 auto;width:100%;background:#fff">';
  if(isMob) h += '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 14px"><button onclick="olOff=Math.max(0,olOff-1);vCal()" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:4px 10px">◀</button><small style="color:#64748b;font-weight:600">Dezember 2026</small><button onclick="olOff=Math.min(4,olOff+1);vCal()" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:4px 10px">▶</button></div>';
  if(showMini){
    const first = (new Date(2026,11,1).getDay()+6)%7;
    let g = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d=>'<b style="font-size:10px;color:#94a3b8">'+d+'</b>').join('');
    for(let i=0;i<first;i++) g+='<div></div>';
    for(let d=1;d<=31;d++) g+='<div style="padding:5px;border-radius:50%;font-size:11px;font-weight:700;background:'+(d===15?'#4f46e5':'transparent')+';color:'+(d===15?'#fff':'#0f172a')+'">'+d+'</div>';
    h += '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px;margin:4px 12px 10px;text-align:center"><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px">'+g+'</div></div>';
  }

  h += '<div style="display:grid;grid-template-columns:50px repeat('+visDays.length+',1fr);border-bottom:1px solid #e2e8f0;padding-bottom:6px"><div></div>';
  visDays.forEach(d => {
    const isT = d.i === 1;
    h += '<div style="text-align:center"><div style="font-size:11px;color:'+(isT?'#4f46e5':'#64748b')+';font-weight:600">'+d.l+'</div><div style="width:28px;height:28px;line-height:28px;margin:3px auto 0;border-radius:50%;font-size:13px;font-weight:800;background:'+(isT?'#4f46e5':'transparent')+';color:'+(isT?'#fff':'#0f172a')+'">'+d.n+'</div></div>';
  });
  h += '</div><div style="display:grid;grid-template-columns:50px repeat('+visDays.length+',1fr);height:1104px;overflow-y:auto">';
  h += '<div>'; for(let hr=0;hr<=23;hr++) h += '<div style="height:46px;padding:2px 8px 0 0;font-size:10px;color:#94a3b8;text-align:right">'+String(hr).padStart(2,'0')+':00</div>'; h += '</div>';
  visDays.forEach(d => {
    h += '<div style="position:relative;border-left:1px solid #f1f5f9;height:1104px">';
    for(let hr=0;hr<=23;hr++) h += '<div style="height:46px;border-top:1px solid #f1f5f9;cursor:pointer" onclick="editEv(null,'+d.i+','+hr+')"></div>';
    evs.filter(x => x.d === d.i).forEach((x, idx) => {
      const p1=x.s.split(':'), p2=x.e.split(':'), h1=Number(p1[0])+Number(p1[1])/60, h2=Number(p2[0])+Number(p2[1])/60;
      const [bg, bd] = pastel[idx % pastel.length];
      h += '<div onclick="editEv('+x.id+')" style="position:absolute;left:4px;right:4px;top:'+(h1*46)+'px;height:'+Math.max((h2-h1)*46,30)+'px;background:'+bg+';border-left:3px solid '+bd+';color:#0f172a;border-radius:6px;padding:5px 7px;font-size:11px;font-weight:700;cursor:pointer;overflow:hidden">'+x.t+'<div style="font-size:10px;font-weight:500;color:#475569;margin-top:1px">'+x.s+'–'+x.e+'</div></div>';
    });
    h += '</div>';
  });
  document.getElementById('view').innerHTML = h + '</div></div>';
};
vCal();
