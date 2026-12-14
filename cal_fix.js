(function(){
  const defaultW51 = [
    {id:1, title:'VELOPLUS+ Clinic Normal', colIdx:2, h1:9, h2:18, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
    {id:2, title:'🌴 Ferien', colIdx:3, h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'},
    {id:3, title:'🌴 Ferien', colIdx:4, h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'},
    {id:4, title:'VELOPLUS+ Clinic Vormittag', colIdx:5, h1:9, h2:13, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'}
  ];

  let myPlan = JSON.parse(localStorage.getItem('vp_custom_w51')) || defaultW51;
  function saveMyPlan(){ localStorage.setItem('vp_custom_w51', JSON.stringify(myPlan)); }

  function renderCleanGrid(){
    document.querySelectorAll('div').forEach(el => {
      if(el.style && el.style.position === 'absolute' && !el.dataset.vpCustom){
        if(el.textContent.includes('08:00-17:00 VELOPLUS') || el.textContent.includes('08:00-18:00')){
          el.style.display = 'none';
        } else if(el.textContent.includes('Putzplan')){
          el.style.left = '2px';
          el.style.width = '94%';
          el.style.cursor = 'pointer';
          el.onclick = e => {
            e.stopPropagation();
            const n = prompt('Eintrag bearbeiten (oder LOESCHEN):', el.innerText.replace(/\n/g,' '));
            if(n && n.toUpperCase()==='LOESCHEN') el.remove();
            else if(n) el.innerText = n;
          };
        }
      }
    });

    const cols = Array.from(document.querySelectorAll('div')).filter(d => d.style && d.style.position === 'relative' && d.offsetHeight > 500);
    if(cols.length < 7) return;

    document.querySelectorAll('[data-vp-custom="1"]').forEach(x => x.remove());
    myPlan.forEach(item => {
      const col = cols[item.colIdx - 1];
      if(!col) return;
      const rowH = col.offsetHeight / 16;
      const top = (item.h1 - 6) * rowH;
      const height = Math.max((item.h2 - item.h1) * rowH, 28);
      const b = document.createElement('div');
      b.dataset.vpCustom = '1';
      b.style.cssText = 'position:absolute;left:3px;right:3px;top:'+top+'px;height:'+height+'px;background:'+item.bg+';border-left:4px solid '+item.bd+';color:'+item.tx+';border-radius:8px;padding:5px 7px;font-size:11px;font-weight:700;cursor:pointer;z-index:10;box-shadow:0 2px 6px rgba(0,0,0,0.08)';
      b.innerHTML = String(item.h1).padStart(2,'0')+':00–'+String(item.h2).padStart(2,'0')+':00<br>'+item.title;
      b.onclick = function(e){
        e.stopPropagation();
        const act = prompt('✎ Bearbeiten: Titel ändern (z.B. Clinic Normal), "ZEIT" für Uhrzeit oder "LOESCHEN":', item.title);
        if(!act) return;
        if(act.toUpperCase() === 'LOESCHEN'){ myPlan = myPlan.filter(x => x.id !== item.id); }
        else if(act.toUpperCase() === 'ZEIT'){
          item.h1 = Number(prompt('Start-Stunde (6–21):', item.h1)) || item.h1;
          item.h2 = Number(prompt('End-Stunde (7–22):', item.h2)) || item.h2;
        } else { item.title = act; }
        saveMyPlan(); renderCleanGrid();
      };
      col.appendChild(b);
    });

    const agenda = Array.from(document.querySelectorAll('div')).find(d => d.textContent.includes('Mein Tag (Mo, 14.'));
    if(agenda){
      agenda.querySelectorAll('div').forEach(x => { if(x.textContent.includes('08:00-17:00 VELOPLUS')) x.remove(); });
    }
  }

  setInterval(renderCleanGrid, 600);
})();
