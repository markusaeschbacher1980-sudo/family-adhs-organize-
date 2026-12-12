window.openTModal = function(d=5, hr=9){
  let hrs='', mins='', dots='', daysHtml='';
  for(let i=0;i<24;i++) hrs+='<option value="'+String(i).padStart(2,'0')+'" '+(i===hr?'selected':'')+'>'+String(i).padStart(2,'0')+'</option>';
  ['00','15','30','45'].forEach(m=>mins+='<option value="'+m+'">'+m+'</option>');
  ['#2e6f40','#15803d','#0d9488','#2563eb','#4338ca','#9333ea','#db2777','#e11d48','#ea580c','#d97706','#78350f','#475569'].forEach(hex=>{
    dots+='<span onclick="sCol=\''+hex+'\';document.querySelectorAll(\'.cd\').forEach(x=>x.style.borderColor=\'transparent\');this.style.borderColor=\'#000\'" class="cd" style="width:19px;height:19px;border-radius:50%;background:'+hex+';display:inline-block;cursor:pointer;border:2px solid '+(hex===sCol?'#000':'transparent')+'"></span>';
  });
  ['Mo','Di','Mi','Do','Fr','Sa','So'].forEach((lbl, idx) => {
    const chk = idx === d ? 'checked' : '';
    daysHtml += '<label style="background:#fff;border:1px solid #e7d8b1;padding:5px 7px;border-radius:8px;font-size:11px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:3px"><input type="checkbox" class="wdChk" value="'+idx+'" '+chk+'>'+lbl+'</label>';
  });

  const m = document.getElementById('modal');
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="max-width:410px;max-height:92vh;overflow-y:auto">' +
    '<div style="display:flex;align-items:center;margin-bottom:10px"><button class="xbtn" onclick="closeM()">✕</button><h3>📅 Termin, Arbeitstage & Serie</h3></div>' +
    '<input id="tmT" placeholder="Titel (z.B. Veloplus Schicht, Musikschule)..." style="width:100%;padding:8px;border:1px solid #e7d8b1;border-radius:10px;margin-bottom:8px">' +
    wheelBox('tW', 7+d, 12, 2026) +
    '<div style="background:#faf3dd;padding:8px;border-radius:10px;margin:8px 0;text-align:center"><small><b>⏱ Uhrzeit (Von – Bis)</b></small><div style="margin-top:4px">Von: <select id="h1" size="3">'+hrs+'</select>:<select id="m1" size="3">'+mins+'</select> Bis: <select id="h2" size="3">'+hrs+'</select>:<select id="m2" size="3">'+mins+'</select></div></div>' +
    '<div style="background:#faf3dd;padding:8px;border-radius:10px;margin-bottom:8px"><small><b>📆 Wählbare Arbeitstage / Wochentage:</b></small><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px">'+daysHtml+'</div></div>' +
    '<div style="display:flex;gap:6px;align-items:center;margin-bottom:8px"><select id="tRep" style="flex:1;padding:7px;border:1px solid #e7d8b1;border-radius:8px;font-weight:700;font-size:12px"><option value="once">Einmalig (nur gewählte Tage)</option><option value="weekly">🔁 Immer wiederkehrend (Jede Woche)</option><option value="biweekly">🔁 Alle 2 Wochen</option><option value="monthly">🔁 Monatlich</option></select><label style="font-size:12px;font-weight:700;white-space:nowrap"><input id="tBell" type="checkbox" checked> 🔔 Wecker</label></div>' +
    '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">'+dots+'</div>' +
    '<button class="btn" style="width:100%;padding:10px" onclick="saveWorkdayTermin()">✓ Termin & Serie speichern</button></div>';
};

window.saveWorkdayTermin = function(){
  const title = document.getElementById('tmT').value.trim();
  if(!title) return;
  const repVal = document.getElementById('tRep').value;
  const repTag = repVal !== 'once' ? ' 🔁' : '';
  const bellTag = document.getElementById('tBell').checked ? ' 🔔' : '';
  const lbl = h1.value + ':' + m1.value + '–' + h2.value + ':' + m2.value + ' ' + title + repTag + bellTag;
  const picked = Array.from(document.querySelectorAll('.wdChk:checked')).map(el => Number(el.value));
  const days = picked.length ? picked : new Array(5);
  days.forEach(dayIdx => {
    evs.push({t: lbl, d: dayIdx, h: Number(h1.value), c: sCol});
  });
  save();
  closeM();
  vCal();
};
