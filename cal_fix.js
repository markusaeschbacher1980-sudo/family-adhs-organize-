(function(){
  const key = 'vp_w51_real_v1';
  const w51 = [
    {id:201, title:'VELOPLUS+ Clinic Normal', t:'VELOPLUS+ Clinic Normal', date:'2026-12-15', day:1, start:'09:00', end:'18:00', h1:9, h2:18, col:'einsatz', kat:'ich'},
    {id:202, title:'Ferien', t:'Ferien', date:'2026-12-16', day:2, start:'08:00', end:'17:00', h1:8, h2:17, col:'ferien', kat:'ferien'},
    {id:203, title:'Ferien', t:'Ferien', date:'2026-12-17', day:3, start:'08:00', end:'17:00', h1:8, h2:17, col:'ferien', kat:'ferien'},
    {id:204, title:'VELOPLUS+ Clinic Vormittag', t:'VELOPLUS+ Clinic Vormittag', date:'2026-12-18', day:4, start:'09:00', end:'13:00', h1:9, h2:13, col:'einsatz', kat:'ich'}
  ];

  if(!localStorage.getItem(key)){
    Object.keys(localStorage).forEach(k => {
      const v = localStorage.getItem(k);
      if(v && (v.includes('08:00-17:00 VELOPLUS') || v.includes('Tierpark'))){
        localStorage.removeItem(k);
      }
    });
    localStorage.setItem('oase_plan_v2', JSON.stringify(w51));
    localStorage.setItem('family_adhs_events', JSON.stringify(w51));
    localStorage.setItem(key, '1');
    location.reload();
    return;
  }

  function enhanceBlocks(){
    document.querySelectorAll('div').forEach(b => {
      if(b.style && b.style.position === 'absolute' && b.textContent.match(/\d{2}:\d{2}/)){
        if(b.textContent.includes('Putzplan')){ b.style.left = '50%'; b.style.width = '48%'; }
        b.style.cursor = 'pointer';
        b.onclick = function(e){
          e.stopPropagation();
          const cur = b.innerText.replace(/\n/g, ' ');
          const res = prompt('Eintrag bearbeiten (oder LOESCHEN eingeben):', cur);
          if(!res) return;
          if(res.toUpperCase() === 'LOESCHEN'){ b.remove(); }
          else { b.innerText = res; }
        };
      }
    });
  }
  setInterval(enhanceBlocks, 500);
})();
