const shiftMap = {
  'Clinic Normal':    {t:'VELOPLUS+ Clinic Normal', s:'09:00', e:'18:00', h1:9, h2:18, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
  'Clinic Vormittag': {t:'VELOPLUS+ Clinic Vormittag', s:'09:00', e:'13:00', h1:9, h2:13, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
  'Oeffnen':          {t:'VELOPLUS+ Oeffnen', s:'08:30', e:'17:30', h1:8.5, h2:17.5, bg:'#fef9c3', bd:'#ca8a04', tx:'#854d0e'},
  'Schliessen':       {t:'VELOPLUS+ Schliessen', s:'09:30', e:'18:30', h1:9.5, h2:18.5, bg:'#cffafe', bd:'#0891b2', tx:'#155e75'},
  'Kasse Nachmittag': {t:'VELOPLUS+ Kasse Nachmittag', s:'13:00', e:'18:00', h1:13, h2:18, bg:'#ffe4e6', bd:'#f43f5e', tx:'#9f1239'},
  'Samstag Normal':   {t:'VELOPLUS+ Samstag Normal', s:'08:30', e:'16:00', h1:8.5, h2:16, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
  'Ferien':           {t:'🌴 Ferien', s:'08:00', e:'17:00', h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'}
};

let allPlans = JSON.parse(localStorage.getItem('vp_all_plans_v7')) || [
  {id:1, date:'2026-12-15', t:'VELOPLUS+ Clinic Normal', s:'09:00', e:'18:00', h1:9, h2:18, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
  {id:2, date:'2026-12-16', t:'🌴 Ferien', s:'08:00', e:'17:00', h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'},
  {id:3, date:'2026-12-17', t:'🌴 Ferien', s:'08:00', e:'17:00', h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'},
  {id:4, date:'2026-12-18', t:'VELOPLUS+ Clinic Vormittag', s:'09:00', e:'13:00', h1:9, h2:13, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'}
];
function savePlans(){ localStorage.setItem('vp_all_plans_v7', JSON.stringify(allPlans)); }

setInterval(() => {
  document.querySelectorAll('div').forEach(el => {
    if(!el.dataset.ttC && el.children.length <= 2 && (el.textContent.includes('08:00-17:00 VELOPLUS') || el.textContent.includes('08:00-18:00'))) el.style.display = 'none';
  });
  const hdrs = Array.from(document.querySelectorAll('*')).filter(e => e.children.length===0 && e.textContent.trim().match(/^(Mo|Di|Mi|Do|Fr|Sa|So)\s+\d{1,2}\.?$/));
  const putzEl = Array.from(document.querySelectorAll('div')).find(d => d.textContent.includes('08:30-11:30') && d.style && d.style.position === 'absolute');
  if(hdrs.length < 7 || !putzEl || !putzEl.parentElement || !putzEl.parentElement.parentElement) return;
  const dayCols = Array.from(putzEl.parentElement.parentElement.children).filter(c => c.offsetHeight > 400);
  if(dayCols.length < 7) return;
  const wDates = hdrs.slice(0,7).map(h => new Date(2026, 11, Number(h.textContent.match(/\d{1,2}/)[0]), 12).toISOString().split('T')[0]);
  document.querySelectorAll('[data-tt-c="1"]').forEach(x => x.remove());
  allPlans.forEach(item => {
    const ci = wDates.indexOf(item.date); if(ci === -1 || !dayCols[ci]) return;
    const rowH = dayCols[ci].offsetHeight / 16, b = document.createElement('div');
    b.dataset.ttC = '1'; dayCols[ci].style.position = 'relative';
    b.style.cssText = 'position:absolute;left:3px;right:3px;top:'+((item.h1-6)*rowH)+'px;height:'+Math.max((item.h2-item.h1)*rowH,28)+'px;background:'+item.bg+';border-left:4px solid '+item.bd+';color:'+item.tx+';border-radius:8px;padding:5px 7px;font-size:11px;font-weight:700;cursor:pointer;z-index:15;box-shadow:0 2px 5px rgba(0,0,0,0.1)';
    b.innerHTML = item.s + '–' + item.e + '<br>' + item.t;
    b.onclick = e => { e.stopPropagation(); const n = prompt('Bearbeiten (Titel) oder LOESCHEN:', item.t); if(!n)return; if(n.toUpperCase()==='LOESCHEN') allPlans=allPlans.filter(x=>x.id!==item.id); else item.t=n; savePlans(); };
    dayCols[ci].appendChild(b);
  });
}, 600);
