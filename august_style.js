let olOffset = 0, showMini = false, drawerOpen = false;

(function(){
  const st = document.createElement('style');
  st.textContent = `
    body { background: #ffffff !important; color: #0f172a !important; }
    .nav { display: none !important; }
    #miniCalSide { display: none !important; }
    #augTop { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: #fff; border-bottom: 1px solid #f1f5f9; position: sticky; top: 0; z-index: 80; }
    #augDrawer { position: fixed; inset: 0; background: rgba(15,23,42,.45); z-index: 200; display: none; }
    #augPanel { width: 270px; max-width: 80vw; height: 100%; background: #fff; padding: 18px 14px; overflow-y: auto; box-shadow: 4px 0 24px rgba(0,0,0,.15); }
    #augPanel button { width: 100%; text-align: left; background: #f8fafc; border: 1px solid #e2e8f0; color: #0f172a; padding: 10px 12px; border-radius: 12px; margin-bottom: 7px; font-size: 13px; font-weight: 700; cursor: pointer; }
    #fabPlus { position: fixed; right: 18px; bottom: 72px; width: 52px; height: 52px; border-radius: 50%; background: #4f46e5; color: #fff; border: none; font-size: 28px; box-shadow: 0 6px 18px rgba(79,70,229,.4); cursor: pointer; z-index: 95; display: flex; align-items: center; justify-content: center; }
  `;
  document.head.appendChild(st);

  const dr = document.createElement('div'); dr.id = 'augDrawer'; dr.onclick = e => { if(e.target===dr) dr.style.display='none'; };
  dr.innerHTML = '<div id="augPanel"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><b style="font-size:16px">Family ADHS</b><button onclick="augDrawer.style.display=\'none\'" style="width:auto;padding:4px 9px;margin:0">✕</button></div>' +
    '<button onclick="augDrawer.style.display=\'none\';vCal()">📅 Kalender (24H)</button>' +
    '<button onclick="augDrawer.style.display=\'none\';vPutz()">✨ 3-Std-Putzplan & Timer</button>' +
    '<button onclick="augDrawer.style.display=\'none\';vTodo()">✅ To-dos & Einkauf</button>' +
    '<button onclick="augDrawer.style.display=\'none\';vMedis()">💊 Medis & Countdown</button>' +
    '<button onclick="augDrawer.style.display=\'none\';vWissen()">📚 Ratgeber & Garmin</button>' +
    '<button onclick="augDrawer.style.display=\'none\';vWetter()">🌤️ Wabern (3084)</button>' +
    '<button onclick="augDrawer.style.display=\'none\';if(typeof openEmailPdfSync===\'function\')openEmailPdfSync()">📄 E-Mail PDF-Sync</button>' +
    '<button onclick="augDrawer.style.display=\'none\';if(typeof openKlappBox===\'function\')openKlappBox()">🏫 Klapp Schule</button>' +
    '<button onclick="augDrawer.style.display=\'none\';if(typeof vEvents===\'function\')vEvents()">🎉 Familien-Events</button>' +
    '<button onclick="augDrawer.style.display=\'none\';if(typeof vNewsBox===\'function\')vNewsBox()">📰 Ron Orp & Watson</button>' +
    '<button onclick="augDrawer.style.display=\'none\';if(typeof openAlarmModal===\'function\')openAlarmModal()">🔔 Wecker & Pop-up</button>' +
    '<button onclick="augDrawer.style.display=\'none\';if(typeof openSyncModal===\'function\')openSyncModal()">🔄 iCloud Familien-Sync</button>' +
    '<button onclick="augDrawer.style.display=\'none\';if(typeof openLayoutModal===\'function\')openLayoutModal()">🎨 Layout & Fixieren</button>' +
    '<button onclick="augDrawer.style.display=\'none\';vHandbuch()">📖 Handbuch & Video</button></div>';
  document.body.appendChild(dr);
})();
(function(){
  const top = document.createElement('div'); top.id = 'augTop';
  top.innerHTML = '<div style="display:flex;align-items:center;gap:10px"><button onclick="augDrawer.style.display=\'block\'" style="background:none;border:none;font-size:21px;cursor:pointer;color:#0f172a">☰</button><button onclick="showMini=!showMini;vCal()" style="background:none;border:none;font-size:19px;font-weight:700;color:#0f172a;cursor:pointer">Dezember ▾</button></div>' +
    '<div style="display:flex;align-items:center;gap:12px"><button onclick="vWissen()" style="background:none;border:none;font-size:16px;cursor:pointer">🔍</button><button onclick="olOffset=0;vCal()" style="background:#f1f5f9;border:1px solid #cbd5e1;border-radius:6px;padding:2px 6px;font-size:11px;font-weight:800;cursor:pointer">15</button><button onclick="if(typeof openLayoutModal===\'function\')openLayoutModal()" style="background:none;border:none;font-size:16px;cursor:pointer">🎨</button></div>';
  document.body.insertBefore(top, document.getElementById('view'));

  if(!document.getElementById('fabPlus')){
    const fab = document.createElement('button'); fab.id = 'fabPlus'; fab.textContent = '+'; fab.onclick = () => editEv();
    document.body.appendChild(fab);
  }
})();

window.vCal = function(){
  const isMob = window.innerWidth <= 768;
  const allDays = [{l:'Mo',n:'14',i:0},{l:'Di',n:'15',i:1},{l:'Mi',n:'16',i:2},{l:'Do',n:'17',i:3},{l:'Fr',n:'18',i:4},{l:'Sa',n:'19',i:5},{l:'So',n:'20',i:6}];
  const visDays = isMob ? allDays.slice(olOffset, olOffset + 3) : allDays;
  const list = [...evs]; if(sortF) list.sort((a,b)=>(a.b||'').localeCompare(b.b||''));

  let h = '<div class="box" style="padding:4px 0;border:none;box-shadow:none">';
  if(isMob) h += '<div style="display:flex;justify-content:space-between;padding:0 12px 6px"><button onclick="olOffset=Math.max(0,olOffset-1);vCal()" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:3px 10px">◀</button><small style="color:#64748b;font-weight:700">Woche 51 • 2026</small><button onclick="olOffset=Math.min(4,olOffset+1);vCal()" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:3px 10px">▶</button></div>';
  if(showMini) h += '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:10px;margin:0 10px 8px;text-align:center;font-size:12px"><b>Dezember 2026</b> • Heute: <span style="background:#4f46e5;color:#fff;padding:2px 8px;border-radius:10px">Di 15.</span></div>';

  h += '<div style="display:grid;grid-template-columns:46px repeat('+visDays.length+',1fr);border-top:1px solid #f1f5f9">';
  h += '<div style="padding:8px 2px;font-size:10px;color:#94a3b8;text-align:center">24H</div>';
  visDays.forEach(d => {
    const isT = d.i === 1;
    h += '<div style="padding:6px 2px;text-align:center;border-left:1px solid #f1f5f9"><div style="font-size:11px;color:'+(isT?'#4f46e5':'#64748b')+';font-weight:600">'+d.l+'</div><div style="width:28px;height:28px;line-height:28px;margin:2px auto 0;border-radius:50%;font-size:13px;font-weight:800;background:'+(isT?'#4f46e5':'transparent')+';color:'+(isT?'#fff':'#0f172a')+'">'+d.n+'</div></div>';
  });

  h += '<div>'; for(let hr=0;hr<=23;hr++) h += '<div style="height:46px;border-top:1px solid #f1f5f9;padding:3px 6px 0 0;font-size:10px;color:#94a3b8;text-align:right">'+String(hr).padStart(2,'0')+':00</div>'; h += '</div>';
  visDays.forEach(d => {
    h += '<div style="position:relative;border-left:1px solid #f1f5f9;height:1104px">';
    for(let hr=0;hr<=23;hr++) h += '<div style="height:46px;border-top:1px solid #f1f5f9;cursor:pointer" onclick="editEv(null,'+d.i+','+hr+')"></div>';
    list.filter(x => x.d === d.i).forEach(x => {
      const p1=x.s.split(':'), p2=x.e.split(':'), h1=Number(p1[0])+Number(p1[1])/60, h2=Number(p2[0])+Number(p2[1])/60;
      h += '<div onclick="editEv('+x.id+')" style="position:absolute;left:3px;right:3px;top:'+(h1*46)+'px;height:'+Math.max((h2-h1)*46,28)+'px;background:'+(x.c||'#e0e7ff')+';border-left:3.5px solid '+(x.b||'#4f46e5')+';color:#0f172a;border-radius:6px;padding:4px 6px;font-size:11px;font-weight:700;cursor:pointer;overflow:hidden">'+x.t+'<div style="font-size:10px;font-weight:500;opacity:.75">'+x.s+'–'+x.e+'</div></div>';
    });
    h += '</div>';
  });
  document.getElementById('view').innerHTML = h + '</div></div>';
};
vCal();
