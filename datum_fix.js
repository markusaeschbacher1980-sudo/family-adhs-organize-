function fixCalendarDates(){
  const now = new Date();
  const mon = new Date(now);
  mon.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const dNames = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const todayStr = dNames[(now.getDay() + 6) % 7] + ' ' + now.getDate();

  document.querySelectorAll('div, th, span, b').forEach(el => {
    if(el.children.length === 0){
      const txt = el.textContent.trim();
      const m = txt.match(/^(Mo|Di|Mi|Do|Fr|Sa|So)\s+\d{1,2}\.?$/);
      if(m){
        const idx = dNames.indexOf(m[1]);
        const target = new Date(mon);
        target.setDate(mon.getDate() + idx);
        const newLbl = m[1] + ' ' + target.getDate() + (txt.endsWith('.') ? '.' : '');
        el.textContent = newLbl;
        if(idx === (now.getDay() + 6) % 7){
          el.style.background = '#fef3c7';
          el.style.color = '#b45309';
          el.style.fontWeight = '900';
        }
      }
    }
  });

  document.querySelectorAll('input[type="date"]').forEach(inp => {
    if(inp.value === '2026-12-10' || !inp.value){
      inp.value = now.toISOString().split('T')[0];
    }
  });
}

setInterval(fixCalendarDates, 600);
window.addEventListener('load', fixCalendarDates);
