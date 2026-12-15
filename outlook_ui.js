let olOffset = 0, showMini = false;

(function(){
  const st = document.createElement('style');
  st.textContent = `
    body { background: #ffffff !important; color: #1e293b; }
    .nav { background: #ffffff !important; color: #0f172a !important; border-bottom: 1px solid #e2e8f0; padding: 10px 14px !important; }
    .nav button { background: #f1f5f9 !important; color: #0f172a !important; border-radius: 10px !important; font-weight: 700; }
    .box { background: #ffffff !important; border: 1px solid #e2e8f0 !important; border-radius: 16px !important; box-shadow: 0 2px 10px rgba(15,23,42,.04); }
    #fabPlus { position: fixed; right: 18px; bottom: 72px; width: 52px; height: 52px; border-radius: 50%; background: #4f46e5; color: #fff; border: none; font-size: 28px; font-weight: 400; box-shadow: 0 6px 18px rgba(79,70,229,.4); cursor: pointer; z-index: 95; display: flex; align-items: center; justify-content: center; }
  `;
  document.head.appendChild(st);
  const fab = document.createElement('button'); fab.id = 'fabPlus'; fab.textContent = '+'; fab.onclick = () => editEv();
  document.body.appendChild(fab);
})();
window.vCal = function(){
  const isMob = window.innerWidth <= 768;
  const allDays = [{l:'Mo',n:'14',i:0},{l:'Di',n:'15',i:1},{l:'Mi',n:'16',i:2},{l:'Do',n:'17',i:3},{l:'Fr',n:'18',i:4},{l:'Sa',n:'19',i:5},{l:'So',n:'20',i:6}];
  const visDays = isMob ? allDays.slice(olOffset, olOffset + 3) : allDays;
  const list = [...evs]; if(sortF) list.sort((a,b)=>(a.b||'').localeCompare(b.b||''));

  let h = '<div class="box" style="padding:10px;border:none;box-shadow:none">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;padding:0 4px">';
  h += '<div style="display:flex;align-items:center;gap:8px"><button onclick="showMini=!showMini;vCal()" style="background:none;border:none;font-size:18px;font-weight:800;color:#0f172a;cursor:pointer">Dezember ▾</button>';
  if(isMob) h += '<button class="btn" style="padding:4px 8px;background:#f1f5f9;color:#0f172a" onclick="olOffset=Math.max(0,olOffset-1);vCal()">◀</button><button class="btn" style="padding:4px 8px;background:#f1f5f9;color:#0f172a" onclick="olOffset=Math.min(4,olOffset+1);vCal()">▶</button>';
  h += '</div><div style="display:flex;gap:6px"><button class="btn" style="background:#f1f5f9;color:#4f46e5" onclick="olOffset=0;vCal()">15</button><button class="btn" style="background:#f1f5f9;color:#0f172a" onclick="sortF=!sortF;vCal()">🎨</button></div></div>';

  if(showMini) h += '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px;margin-bottom:10px;text-align:center;font-size:12px"><b>Dezember 2026</b> • Heute: <span style="background:#4f46e5;color:#fff;padding:2px 7px;border-radius:10px">Di 15.</span></div>';

  h += '<div style="display:grid;grid-template-columns:46px repeat('+visDays.length+',1fr);border-top:1px solid #e2e8f0">';
  h += '<div style="padding:8px 2px;font-size:10px;color:#94a3b8;text-align:center">24H</div>';
  visDays.forEach(d => {
    const isT = d.i === 1;
    h += '<div style="padding:6px 2px;text-align:center;border-left:1px solid #f1f5f9"><div style="font-size:11px;color:'+(isT?'#4f46e5':'#64748b')+';font-weight:700">'+d.l+'</div><div style="width:26px;height:26px;line-height:26px;margin:2px auto 0;border-radius:50%;font-size:13px;font-weight:800;background:'+(isT?'#4f46e5':'transparent')+';color:'+(isT?'#fff':'#0f172a')+'">'+d.n+'</div></div>';
  });

  h += '<div>'; for(let hr=0;hr<=23;hr++) h += '<div style="height:44px;border-top:1px solid #f1f5f9;padding:3px;font-size:10px;color:#94a3b8;text-align:right;padding-right:6px">'+String(hr).padStart(2,'0')+':00</div>'; h += '</div>';
  visDays.forEach(d => {
    h += '<div style="position:relative;border-left:1px solid #f1f5f9;height:1056px">';
    for(let hr=0;hr<=23;hr++) h += '<div style="height:44px;border-top:1px solid #f1f5f9;cursor:pointer" onclick="editEv(null,'+d.i+','+hr+')"></div>';
    list.filter(x => x.d === d.i).forEach(x => {
      const p1=x.s.split(':'), p2=x.e.split(':'), h1=Number(p1[0])+Number(p1[1])/60, h2=Number(p2[0])+Number(p2[1])/60;
      h += '<div onclick="editEv('+x.id+')" style="position:absolute;left:3px;right:3px;top:'+(h1*44)+'px;height:'+Math.max((h2-h1)*44,26)+'px;background:'+(x.c||'#e0e7ff')+';border-left:3.5px solid '+(x.b||'#4f46e5')+';color:#0f172a;border-radius:6px;padding:4px 6px;font-size:11px;font-weight:700;cursor:pointer;overflow:hidden">'+x.t+'<div style="font-size:10px;font-weight:500;opacity:.8">'+x.s+'–'+x.e+'</div></div>';
    });
    h += '</div>';
  });
  document.getElementById('view').innerHTML = h + '</div></div>';
};
vCal();
