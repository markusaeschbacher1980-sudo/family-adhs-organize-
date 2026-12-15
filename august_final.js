(function(){
  const s = document.createElement('style');
  s.textContent = 'body{background:#fff!important;color:#0f172a!important;padding-bottom:68px!important}.nav,#miniCalSide{display:none!important}#augH{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:#fff;border-bottom:1px solid #f1f5f9;position:sticky;top:0;z-index:80}#augD{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:200;display:none}#augB{width:270px;height:100%;background:#fff;padding:16px;overflow-y:auto}#augB button{width:100%;text-align:left;background:#f8fafc;border:1px solid #e2e8f0;padding:11px;border-radius:12px;margin-bottom:7px;font-weight:700;font-size:14px;cursor:pointer}#fabA{position:fixed;right:18px;bottom:78px;width:54px;height:54px;border-radius:50%;background:#4f46e5;color:#fff;border:none;font-size:28px;box-shadow:0 6px 18px rgba(79,70,229,.4);cursor:pointer;z-index:95}';
  document.head.appendChild(s);

  const d = document.createElement('div'); d.id='augD'; d.onclick=e=>{if(e.target===d)d.style.display='none';};
  d.innerHTML='<div id="augB"><div style="display:flex;justify-content:space-between;margin-bottom:14px"><b style="font-size:16px">Family ADHS</b><button onclick="augD.style.display=\'none\'" style="width:auto;padding:4px 9px">✕</button></div><div id="augM"></div></div>';
  document.body.appendChild(d);
  [['📅 Kalender',()=>vCal()],['✨ Putzplan & Timer',()=>vPutz()],['✅ To-dos & Einkauf',()=>vTodo()],['💊 Medis & Countdown',()=>vMedis()],['📚 Ratgeber & Garmin',()=>vWissen()],['🌤️ Wabern (3084)',()=>vWetter()],['📄 E-Mail PDF-Sync',()=>openEmailPdfSync()],['🏫 Klapp Schule',()=>openKlappBox()],['🎉 Familien-Events',()=>vEvents()],['📰 Ron Orp & Watson',()=>vNewsBox()],['🔔 Wecker & Pop-up',()=>openAlarmModal()],['🔄 iCloud-Sync',()=>openSyncModal()],['🎨 Layout & Fixieren',()=>openLayoutModal()],['📖 Handbuch & Video',()=>vHandbuch()]].forEach(([t,fn])=>{ const b=document.createElement('button'); b.textContent=t; b.onclick=()=>{d.style.display='none';fn();}; document.getElementById('augM').appendChild(b); });

  const h = document.createElement('div'); h.id='augH';
  h.innerHTML='<div style="display:flex;align-items:center;gap:12px"><button onclick="augD.style.display=\'block\'" style="background:none;border:none;font-size:22px;cursor:pointer">☰</button><button onclick="showMini=!showMini;vCal()" style="background:none;border:none;font-size:20px;font-weight:700;cursor:pointer">Dezember ▾</button></div><div style="display:flex;align-items:center;gap:12px"><button onclick="vWissen()" style="background:none;border:none;font-size:17px">🔍</button><button onclick="olOff=0;vCal()" style="background:#f1f5f9;border:1px solid #cbd5e1;border-radius:6px;padding:3px 7px;font-weight:800">15</button></div>';
  document.body.insertBefore(h, document.getElementById('view'));

  const fab = document.createElement('button'); fab.id='fabA'; fab.textContent='+'; fab.onclick=()=>editEv(); document.body.appendChild(fab);
})();
