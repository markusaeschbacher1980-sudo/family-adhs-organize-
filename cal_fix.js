(function(){
  const cleanKey = 'oase_fixed_w50_v4';
  const realShifts = [
    {id:101, t:'VELOPLUS+ Clinic Normal', date:'2026-12-08', start:'09:00', end:'18:00', col:'einsatz', note:'1055 Laden Bern (Woche 50)'},
    {id:102, t:'VELOPLUS+ Clinic Normal', date:'2026-12-09', start:'09:00', end:'18:00', col:'einsatz', note:'1055 Laden Bern (Woche 50)'},
    {id:103, t:'VELOPLUS+ Clinic Vormittag', date:'2026-12-10', start:'09:00', end:'13:00', col:'einsatz', note:'1055 Laden Bern (Woche 50)'},
    {id:104, t:'VELOPLUS+ Clinic Normal', date:'2026-12-11', start:'09:00', end:'18:00', col:'einsatz', note:'1055 Laden Bern (Woche 50)'}
  ];

  if(!localStorage.getItem(cleanKey)){
    Object.keys(localStorage).forEach(k => {
      if(k.includes('ev') || k.includes('cal') || k.includes('plan') || k.includes('oase') || k.includes('adhs')){
        let raw = localStorage.getItem(k);
        if(raw && raw.includes('08:00-17:00 VELOPLUS')){
          localStorage.removeItem(k);
        }
      }
    });
    localStorage.setItem('oase_plan_v2', JSON.stringify(realShifts));
    localStorage.setItem(cleanKey, '1');
    location.reload();
    return;
  }

  function fixOverlap(){
    const blocks = Array.from(document.querySelectorAll('div')).filter(el =>
      el.style && el.style.position === 'absolute' && el.textContent.match(/\d{2}:\d{2}/)
    );
    blocks.forEach((b, i) => {
      if(b.textContent.includes('Putzplan')){
        b.style.left = '50%';
        b.style.width = '48%';
        b.style.zIndex = '5';
      } else if(b.textContent.includes('VELOPLUS')){
        b.style.width = '48%';
      }
      b.style.cursor = 'pointer';
      b.onclick = function(e){
        e.stopPropagation();
        const neu = prompt('Termin bearbeiten (Titel & Zeit) oder "LOESCHEN" eingeben:', b.innerText.replace(/\n/g,' '));
        if(!neu) return;
        if(neu.toUpperCase() === 'LOESCHEN'){ b.remove(); }
        else { b.innerText = neu; }
      };
    });
  }

  setInterval(fixOverlap, 500);
})();
