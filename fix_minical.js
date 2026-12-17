window.openPopMiniCal = function(e){
  if(e){ e.preventDefault(); e.stopPropagation(); }
  let box = document.getElementById('popMiniOverlay');
  if(box){ box.remove(); return; }

  const now = new Date(), y = now.getFullYear(), m = now.getMonth();
  const first = (new Date(y, m, 1).getDay() + 6) % 7;
  const days = new Date(y, m + 1, 0).getDate();
  const mNames = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];

  let grid = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d => '<b style="font-size:12px;color:#64748b;text-align:center;padding:4px 0">'+d+'</b>').join('');
  for(let i = 0; i < first; i++) grid += '<div></div>';
  for(let d = 1; d <= days; d++){
    const isToday = (d === now.getDate());
    const isSel = (typeof selDayNum !== 'undefined' && d === selDayNum);
    const isFerien = (m === 11 && d >= 19);
    const wd = (new Date(y, m, d).getDay() + 6) % 7;
    grid += '<button type="button" onclick="selectMiniDay('+d+','+wd+')" style="border:none;width:36px;height:36px;margin:2px auto;border-radius:50%;font-size:13px;font-weight:800;cursor:pointer;background:'+(isSel?'#4f46e5':(isToday?'#e0e7ff':(isFerien?'#dcfce7':'#f8fafc')))+';color:'+(isSel?'#fff':(isFerien?'#166534':'#0f172a'))+'">'+d+'</button>';
  }

  box = document.createElement('div');
  box.id = 'popMiniOverlay';
  box.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding-top:62px';
  box.onclick = ev => { if(ev.target === box) box.remove(); };
  box.innerHTML = '<div style="background:#fff;border-radius:20px;padding:16px;width:92vw;max-width:340px;box-shadow:0 20px 40px rgba(0,0,0,.25)">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b style="font-size:16px">📅 '+mNames[m]+' '+y+'</b><button type="button" onclick="document.getElementById(\'popMiniOverlay\').remove()" style="border:none;background:#f1f5f9;border-radius:50%;width:28px;height:28px;font-weight:800;cursor:pointer">✕</button></div>' +
    '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center">'+grid+'</div>' +
    '<button type="button" onclick="selectMiniDay('+now.getDate()+','+((now.getDay()+6)%7)+')" style="width:100%;margin-top:12px;background:#4f46e5;color:#fff;border:none;padding:9px;border-radius:12px;font-weight:700;cursor:pointer">📍 Heute ('+now.getDate()+'. '+mNames[m]+')</button></div>';
  document.body.appendChild(box);
};

window.selectMiniDay = function(day, wd){
  window.selDayNum = day;
  if(typeof kOff !== 'undefined') kOff = Math.max(0, Math.min(4, wd - 1));
  const ov = document.getElementById('popMiniOverlay'); if(ov) ov.remove();
  if(typeof vCal === 'function') vCal();
};

(function(){
  const btn = document.getElementById('mHdr');
  if(btn){
    btn.style.cssText = 'background:#f1f5f9;border:1px solid #cbd5e1;border-radius:10px;padding:5px 12px;font-size:17px;font-weight:800;cursor:pointer;position:relative;z-index:999';
    btn.onclick = openPopMiniCal;
  }
})();
