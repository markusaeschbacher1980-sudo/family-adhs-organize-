(function(){
  const shiftPresets = {
    'Frei': null,
    'Clinic Normal (09:00–18:00)': {t:'VELOPLUS+ Clinic Normal', s:'09:00', e:'18:00', h1:9, h2:18, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
    'Clinic Vormittag (09:00–13:00)': {t:'VELOPLUS+ Clinic Vormittag', s:'09:00', e:'13:00', h1:9, h2:13, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
    'Oeffnen (08:30–17:30)': {t:'VELOPLUS+ Oeffnen', s:'08:30', e:'17:30', h1:8.5, h2:17.5, bg:'#fef9c3', bd:'#ca8a04', tx:'#854d0e'},
    'Schliessen (09:30–18:30)': {t:'VELOPLUS+ Schliessen', s:'09:30', e:'18:30', h1:9.5, h2:18.5, bg:'#cffafe', bd:'#0891b2', tx:'#155e75'},
    'Kasse Nachmittag (13:00–18:00)': {t:'VELOPLUS+ Kasse Nachmittag', s:'13:00', e:'18:00', h1:13, h2:18, bg:'#ffe4e6', bd:'#f43f5e', tx:'#9f1239'},
    'Ferien (08:00–17:00)': {t:'🌴 Ferien', s:'08:00', e:'17:00', h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'}
  };

  const defaultW51 = [
    {id:1, colIdx:2, t:'VELOPLUS+ Clinic Normal', s:'09:00', e:'18:00', h1:9, h2:18, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'},
    {id:2, colIdx:3, t:'🌴 Ferien', s:'08:00', e:'17:00', h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'},
    {id:3, colIdx:4, t:'🌴 Ferien', s:'08:00', e:'17:00', h1:8, h2:17, bg:'#dcfce7', bd:'#16a34a', tx:'#166534'},
    {id:4, colIdx:5, t:'VELOPLUS+ Clinic Vormittag', s:'09:00', e:'13:00', h1:9, h2:13, bg:'#fee2e2', bd:'#e11d48', tx:'#9f1239'}
  ];

  let myPlan = JSON.parse(localStorage.getItem('vp_plan_w51_final')) || defaultW51;
  function saveMyPlan(){ localStorage.setItem('vp_plan_w51_final', JSON.stringify(myPlan)); }

  document.addEventListener('click', function(e){
    const btn = e.target.closest('button');
    if(btn && btn.textContent.includes('Einsatzplan Sync')){
      e.preventDefault();
      e.stopImmediatePropagation();
      openWeekPlanner();
    }
  }, true);

  window.openWeekPlanner = function(){
    let m = document.getElementById('vpWeekModal');
    if(!m){
      m = document.createElement('div');
      m.id = 'vpWeekModal';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px';
      document.body.appendChild(m);
    }
    const days = ['Montag 14.12.', 'Dienstag 15.12.', 'Mittwoch 16.12.', 'Donnerstag 17.12.', 'Freitag 18.12.', 'Samstag 19.12.'];
    const opts = Object.keys(shiftPresets).map(k => '<option value="'+k+'">'+k+'</option>').join('');
    let rows = days.map((d, i) => {
      const cur = myPlan.find(x => x.colIdx === i + 1);
      return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;background:#faf3dd;padding:8px 10px;border-radius:12px">' +
        '<b style="font-size:12px;width:115px">' + d + '</b>' +
        '<select id="vpDay_'+(i+1)+'" style="flex:1;padding:6px;border:1px solid #d97706;border-radius:8px;font-size:12px">' + opts + '</select>' +
      '</div>';
    }).join('');

    m.style.display = 'flex';
    m.innerHTML = '<div style="background:#fdfbf7;border:2px solid #e11d48;border-radius:22px;padding:20px;width:100%;max-width:440px;font-family:-apple-system,sans-serif">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
        '<h3 style="margin:0;color:#9f1239;font-size:16px">🚲 Veloplus Arbeitsplan (Markus Aeschbacher)</h3>' +
        '<button onclick="document.getElementById(\'vpWeekModal\').style.display=\'none\'" style="border:none;background:none;font-size:18px;cursor:pointer">✕</button>' +
      '</div>' + rows +
      '<button onclick="saveWeekPlanner()" style="width:100%;background:#e11d48;color:#fff;border:none;padding:11px;border-radius:14px;font-weight:700;cursor:pointer;margin-top:6px">✓ Arbeitszeiten in Kalender übernehmen</button>' +
    '</div>';

    for(let i=1; i<=6; i++){
      const cur = myPlan.find(x => x.colIdx === i);
      const sel = document.getElementById('vpDay_'+i);
      if(cur && sel){
        const match = Object.keys(shiftPresets).find(k => shiftPresets[k] && cur.t.includes(shiftPresets[k].t.replace('VELOPLUS+ ','')));
        if(match) sel.value = match;
      }
    }
  };

  window.saveWeekPlanner = function(){
    const next = [];
    for(let i=1; i<=6; i++){
      const val = document.getElementById('vpDay_'+i).value;
      const p = shiftPresets[val];
      if(p) next.push(Object.assign({id: Date.now() + i, colIdx: i}, p));
    }
    myPlan = next;
    saveMyPlan();
    document.getElementById('vpWeekModal').style.display = 'none';
    renderCleanGrid();
  };

  window.editSingleShift = function(id){
    const item = myPlan.find(x => x.id === id);
    if(!item) return;
    let m = document.getElementById('vpEditModal');
    if(!m){
      m = document.createElement('div');
      m.id = 'vpEditModal';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px';
      document.body.appendChild(m);
    }
    m.style.display = 'flex';
    m.innerHTML = '<div style="background:#fdfbf7;border:2px solid #2e6f40;border-radius:22px;padding:20px;width:100%;max-width:380px;font-family:-apple-system,sans-serif">' +
      '<h3 style="margin:0 0 12px 0;font-size:16px">✎ Schicht / Termin nachbearbeiten</h3>' +
      '<small style="font-weight:700">Bezeichnung</small>' +
      '<input id="edTitle" value="'+item.t+'" style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:10px;margin:4px 0 10px 0">' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">' +
        '<div><small style="font-weight:700">Von (z.B. 08:50)</small><input id="edS" type="time" value="'+item.s+'" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:10px;margin-top:3px"></div>' +
        '<div><small style="font-weight:700">Bis (z.B. 18:00)</small><input id="edE" type="time" value="'+item.e+'" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:10px;margin-top:3px"></div>' +
      '</div>' +
      '<div style="display:flex;gap:8px">' +
        '<button onclick="applyShiftEdit('+item.id+')" style="flex:1;background:#2e6f40;color:#fff;border:none;padding:10px;border-radius:12px;font-weight:700;cursor:pointer">✓ Speichern</button>' +
        '<button onclick="myPlan=myPlan.filter(x=>x.id!=='+item.id+');saveMyPlan();document.getElementById(\'vpEditModal\').style.display=\'none\';renderCleanGrid()" style="background:#e11d48;color:#fff;border:none;padding:10px 14px;border-radius:12px;font-weight:700;cursor:pointer">🗑️ Löschen</button>' +
      '</div></div>';
  };

  window.applyShiftEdit = function(id){
    const item = myPlan.find(x => x.id === id);
    if(item){
      item.t = document.getElementById('edTitle').value.trim() || item.t;
      item.s = document.getElementById('edS').value || item.s;
      item.e = document.getElementById('edE').value || item.e;
      const p1 = item.s.split(':'), p2 = item.e.split(':');
      item.h1 = Number(p1[0]) + Number(p1[1])/60;
      item.h2 = Number(p2[0]) + Number(p2[1])/60;
      saveMyPlan();
    }
    document.getElementById('vpEditModal').style.display = 'none';
    renderCleanGrid();
  };

  function renderCleanGrid(){
    document.querySelectorAll('div').forEach(el => {
      if(el.style && el.style.position === 'absolute' && !el.dataset.vpCustom){
        if(el.textContent.includes('08:00-17:00 VELOPLUS') || el.textContent.includes('08:00-18:00')){
          el.style.display = 'none';
        } else if(el.textContent.includes('Putzplan')){
          el.style.left = '2px';
          el.style.width = '94%';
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
      b.innerHTML = item.s + '–' + item.e + '<br>' + item.t;
      b.onclick = function(e){ e.stopPropagation(); editSingleShift(item.id); };
      col.appendChild(b);
    });

    const agenda = Array.from(document.querySelectorAll('div')).find(d => d.textContent.includes('Mein Tag (Mo, 14.'));
    if(agenda){
      agenda.querySelectorAll('div').forEach(x => { if(x.textContent.includes('08:00-17:00 VELOPLUS')) x.remove(); });
    }
  }

  setInterval(renderCleanGrid, 600);
})();
