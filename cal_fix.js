const w51 = [
  {id:1, d:'2026-12-15', t:'VELOPLUS+ Clinic Normal', s:'09:00', e:'18:00', h1:9, h2:18, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
  {id:2, d:'2026-12-16', t:'🌴 Ferien', s:'08:00', e:'17:00', h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'},
  {id:3, d:'2026-12-17', t:'🌴 Ferien', s:'08:00', e:'17:00', h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'},
  {id:4, d:'2026-12-18', t:'VELOPLUS+ Clinic Vormittag', s:'09:00', e:'13:00', h1:9, h2:13, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'}
];
let plans = JSON.parse(localStorage.getItem('vp_w51_ok')) || w51;

setInterval(() => {
  document.querySelectorAll('div').forEach(el => {
    if(!el.dataset.vp && el.children.length <= 2 && (el.textContent.includes('08:00-17:00 VELOPLUS') || el.textContent.includes('08:00-18:00'))) el.style.display = 'none';
  });
  const hdrs = Array.from(document.querySelectorAll('*')).filter(e => e.children.length===0 && e.textContent.trim().match(/^(Mo|Di|Mi|Do|Fr|Sa|So)\s+\d{1,2}\.?$/));
  const putz = Array.from(document.querySelectorAll('div')).find(d => d.textContent.includes('08:30-11:30') && d.style && d.style.position === 'absolute');
  if(hdrs.length < 7 || !putz || !putz.parentElement || !putz.parentElement.parentElement) return;
  const cols = Array.from(putz.parentElement.parentElement.children).filter(c => c.offsetHeight > 400);
  if(cols.length < 7) return;
  const wDates = hdrs.slice(0,7).map(h => new Date(2026, 11, Number(h.textContent.match(/\d{1,2}/)[0]), 12).toISOString().split('T')[0]);
  document.querySelectorAll('[data-vp="1"]').forEach(x => x.remove());
  plans.forEach(p => {
    const ci = wDates.indexOf(p.d); if(ci === -1 || !cols[ci]) return;
    const rh = cols[ci].offsetHeight / 16, b = document.createElement('div');
    b.dataset.vp = '1'; cols[ci].style.position = 'relative';
    b.style.cssText = 'position:absolute;left:3px;right:3px;top:'+((p.h1-6)*rh)+'px;height:'+Math.max((p.h2-p.h1)*rh,28)+'px;background:'+p.bg+';border-left:4px solid '+p.bd+';color:'+p.tx+';border-radius:8px;padding:5px 7px;font-size:11px;font-weight:700;cursor:pointer;z-index:15';
    b.innerHTML = p.s + '–' + p.e + '<br>' + p.t;
    b.onclick = e => { e.stopPropagation(); const n = prompt('Bearbeiten oder LOESCHEN:', p.t); if(!n)return; if(n.toUpperCase()==='LOESCHEN') plans=plans.filter(x=>x.id!==p.id); else p.t=n; localStorage.setItem('vp_w51_ok',JSON.stringify(plans)); };
    cols[ci].appendChild(b);
  });
}, 700);
