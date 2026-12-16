(function(){
  const p = document.getElementById('pnl');
  if(p){
    Array.from(p.querySelectorAll('button')).forEach(b => {
      if(b.textContent.includes('Wo ist was')) b.remove();
    });
    const b = document.createElement('button');
    b.id = 'stableWiwBtn';
    b.textContent = '🧭 Wo ist was? (Suche & Ablage)';
    b.onclick = () => { drw.style.display = 'none'; if(typeof vWoIstWas === 'function') vWoIstWas(''); };
    p.insertBefore(b, p.children[1]);
  }

  let showSmallCal = window.innerWidth > 820;
  const origCal = window.vCal;
  window.vCal = function(){
    if(typeof origCal === 'function') origCal();
    const v = document.getElementById('view');
    if(!v || document.getElementById('miniCalCard')) return;
    const now = new Date(), y = now.getFullYear(), m = now.getMonth();
    const first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
    let g = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d=>'<b style="font-size:10px;color:#64748b;text-align:center">'+d+'</b>').join('');
    for(let i=0; i<first; i++) g += '<div></div>';
    for(let d=1; d<=days; d++){
      const isT = d === now.getDate(), isF = (m === 11 && d >= 19);
      g += '<div style="text-align:center;padding:4px 2px;border-radius:50%;font-size:11px;font-weight:700;background:'+(isT?'#4f46e5':(isF?'#dcfce7':'transparent'))+';color:'+(isT?'#fff':(isF?'#166534':'#0f172a'))+'">'+d+'</div>';
    }
    const card = document.createElement('div'); card.id = 'miniCalCard';
    card.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px;margin-bottom:10px';
    card.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;cursor:pointer" onclick="const b=document.getElementById(\'mcBody\');b.style.display=b.style.display===\'none\'?\'grid\':\'none\'"><b style="font-size:12px">📅 Dezember 2026 (Heute: Mi, 16. Dez)</b><small style="color:#4f46e5;font-weight:700">Ein/Aus ▾</small></div>' +
      '<div id="mcBody" style="display:'+(showSmallCal?'grid':'none')+';grid-template-columns:repeat(7,1fr);gap:2px;margin-top:8px;max-width:340px">'+g+'</div>';
    v.insertBefore(card, v.firstChild);
  };
  vCal();
})();
