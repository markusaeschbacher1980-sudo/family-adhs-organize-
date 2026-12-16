window.selCalDay = new Date().getDate();

window.jumpToDay = function(day){
  window.selCalDay = day;
  const now = new Date(), dt = new Date(now.getFullYear(), now.getMonth(), day);
  const wd = (dt.getDay() + 6) % 7;
  if(typeof kOff !== 'undefined') kOff = Math.max(0, Math.min(4, wd - 1));
  const ov = document.getElementById('popMiniOverlay'); if(ov) ov.remove();
  renderInlineMiniCal();
  if(typeof vCal === 'function'){ vCal(); renderInlineMiniCal(); }
};

window.renderInlineMiniCal = function(){
  const v = document.getElementById('view');
  if(!v || !v.innerHTML.includes('24H')) return;
  const old = document.getElementById('inlineMiniBox'); if(old) old.remove();

  const now = new Date(), y = now.getFullYear(), m = now.getMonth();
  const first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
  let grid = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d => '<b style="font-size:11px;color:#64748b;text-align:center">'+d+'</b>').join('');
  for(let i = 0; i < first; i++) grid += '<div></div>';
  for(let d = 1; d <= days; d++){
    const isSel = (d === window.selCalDay), isT = (d === now.getDate()), isF = (m === 11 && d >= 19);
    grid += '<button type="button" onclick="jumpToDay('+d+')" style="border:none;height:30px;border-radius:50%;font-size:12px;font-weight:800;cursor:pointer;background:'+(isSel?'#4f46e5':(isT?'#e0e7ff':(isF?'#dcfce7':'#fff')))+';color:'+(isSel?'#fff':(isF?'#166534':'#0f172a'))+'">'+d+'</button>';
  }
  const box = document.createElement('div'); box.id = 'inlineMiniBox';
  box.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px;margin-bottom:10px';
  box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="font-size:13px">📅 Dezember '+y+' (Gewählt: '+window.selCalDay+'. Dez)</b><button type="button" onclick="jumpToDay('+now.getDate()+')" style="background:#4f46e5;color:#fff;border:none;border-radius:8px;padding:3px 8px;font-size:11px;font-weight:700;cursor:pointer">Heute</button></div>' +
    '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;max-width:340px;margin:0 auto">'+grid+'</div>';
  v.insertBefore(box, v.firstChild);
};

const origVCal = window.vCal;
window.vCal = function(){
  if(typeof origVCal === 'function') origVCal();
  renderInlineMiniCal();
};

(function(){
  const p = document.getElementById('pnl'); if(!p) return;
  const extras = [
    ['mSw','⌚ Smartwatch koppeln (Garmin, Apple...)', () => typeof vSmartwatch==='function' && vSmartwatch()],
    ['mSc','📸 Universal-Scanner (Medis, Termine, PDF)', () => typeof openScanCenter==='function' && openScanCenter()],
    ['mKl','🏫 Klapp & Schulkalender', () => typeof vSchulkalender==='function' && vSchulkalender()],
    ['mEv','🎉 Familien-Events', () => typeof vEvents==='function' && vEvents()],
    ['mRt','📚 Ratgeber & ADHS-Coach', () => typeof vWissen==='function' && vWissen('')]
  ];
  extras.forEach(([id, txt, fn]) => {
    if(!document.getElementById(id)){
      const b = document.createElement('button'); b.id = id; b.textContent = txt;
      b.onclick = () => { drw.style.display = 'none'; fn(); };
      p.insertBefore(b, p.lastElementChild);
    }
  });
  renderInlineMiniCal();
})();
