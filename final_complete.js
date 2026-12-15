(function(){
  const dk = document.getElementById('mobDock');
  if(dk){
    dk.style.overflowX = 'auto';
    dk.innerHTML = '<button onclick="vCal()">📅<span>Kalender</span></button><button onclick="vPutz()">✨<span>Putzplan</span></button><button onclick="vTodo()">✅<span>To-dos</span></button><button onclick="vMedis()">💊<span>Medis</span></button><button onclick="vWissen()">📚<span>Ratgeber</span></button><button onclick="vWetter()">🌤️<span>Wabern</span></button><button onclick="openEmailPdfSync()" style="color:#e11d48">📄<span>PDF-Sync</span></button><button onclick="vHandbuch()">📖<span>Handbuch</span></button>';
  }
  const origCal = window.vCal;
  window.vCal = function(){
    if(typeof origCal === 'function') origCal();
    const hdr = document.querySelector('#view .box > div');
    if(hdr && !document.getElementById('miniGridBox') && showMini){
      const first = (new Date(2026, 11, 1).getDay() + 6) % 7;
      let g = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d=>'<b style="font-size:10px;color:#64748b">'+d+'</b>').join('');
      for(let i=0; i<first; i++) g += '<div></div>';
      for(let d=1; d<=31; d++) g += '<div style="padding:4px;border-radius:50%;font-size:11px;font-weight:700;background:'+(d===15?'#4f46e5':'transparent')+';color:'+(d===15?'#fff':'#0f172a')+'">'+d+'</div>';
      const box = document.createElement('div'); box.id = 'miniGridBox';
      box.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px;margin:6px 10px 10px;text-align:center';
      box.innerHTML = '<b style="font-size:12px">Dezember 2026</b><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;margin-top:6px">'+g+'</div>';
      hdr.parentNode.insertBefore(box, hdr.nextSibling);
    }
  };
  vCal();
})();
