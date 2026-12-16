(function(){
  const now = new Date();
  const todayNum = now.getDate();
  const todayIdx = (now.getDay() + 6) % 7;

  if(typeof kOff !== 'undefined') kOff = Math.max(0, Math.min(4, todayIdx - 1));
  if(typeof olOff !== 'undefined') olOff = Math.max(0, Math.min(4, todayIdx - 1));

  setInterval(() => {
    const mBtn = document.querySelector('#augH button:nth-child(2), #top button:nth-child(2)');
    if(mBtn) mBtn.textContent = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'][now.getMonth()] + ' ▾';
    const dBtn = document.querySelector('#augH div:last-child button:last-child, #top div:last-child button:last-child');
    if(dBtn) dBtn.textContent = String(todayNum);
    const drop = document.getElementById('augMiniDrop');
    if(drop){
      drop.querySelectorAll('div[onclick]').forEach(el => {
        const d = Number(el.textContent);
        if(d === todayNum){ el.style.background = '#4f46e5'; el.style.color = '#fff'; }
        else if(d === 15){ el.style.background = 'transparent'; el.style.color = '#0f172a'; }
      });
    }
  }, 800);

  if(typeof vCal === 'function') vCal();
})();
