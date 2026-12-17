function wPick(id, min, max, def, step=1){
  let s = '<select id="'+id+'" size="3" style="padding:4px 7px;border-radius:10px;border:1px solid #cbd5e1;font-weight:800;text-align:center">';
  for(let i=min; i<=max; i+=step){ const v=String(i).padStart(2,'0'); s+='<option value="'+v+'"'+(Number(v)===Number(def)?' selected':'')+'>'+v+'</option>'; }
  return s + '</select>';
}

window.vMedis = function(){
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>💊 Medis & Vorrat</h3><button class="btn" onclick="openMediCard()">+ Medi</button></div>';
  meds.forEach((m, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:11px"><div><b>'+m.p+' • '+m.n+'</b> (⏰ '+m.t+')<br><small>Vorrat: <b>'+m.s+' Stk.</b>'+(m.date?' • 📅 Ab: '+m.date:'')+(m.note?' • 📝 '+m.note:'')+'</small></div>';
    h += '<div style="display:flex;gap:4px"><button class="btn" style="padding:5px 8px;background:#16a34a" onclick="if(meds['+i+'].s>0)meds['+i+'].s--;localStorage.setItem(\'fa_meds_v1\',JSON.stringify(meds));vMedis()">✓</button><button class="btn" style="padding:5px 8px;background:#0284c7" onclick="openMediCard('+i+')">✎</button><button class="btn" style="padding:5px 8px;background:#e11d48" onclick="meds.splice('+i+',1);localStorage.setItem(\'fa_meds_v1\',JSON.stringify(meds));vMedis()">🗑️</button></div></div>';
  });
  view.innerHTML = h + '</div>';
};

window.openMediCard = function(idx = null){
  const now = new Date();
  const it = idx !== null ? meds[idx] : {p:'🧑 Erwachsene', n:'', t:'08:00', s:30, date:String(now.getDate()).padStart(2,'0')+'.'+String(now.getMonth()+1).padStart(2,'0')+'.', note:''};
  const [hh, mm] = (it.t||'08:00').split(':'), [dd, mo] = (it.date||'16.12.').split('.');
  const html = '<select id="mP" style="width:100%;padding:9px;margin-bottom:8px"><option'+(it.p.includes('Erwachsene')?' selected':'')+'>🧑 Erwachsene</option><option'+(it.p.includes('Tochter')||it.p.includes('Kind')?' selected':'')+'>👧 Kind / Tochter</option></select>' +
    '<input id="mN" value="'+it.n+'" placeholder="Name des Medikaments..." style="width:100%;padding:10px;margin-bottom:8px">' +
    '<div style="display:flex;justify-content:space-around;background:#f8fafc;padding:8px;border-radius:12px;margin-bottom:8px"><div><small style="display:block;text-align:center;font-weight:700">Einnahmezeit</small>'+wPick('mH',0,23,hh)+':'+wPick('mM',0,55,mm,5)+'</div><div><small style="display:block;text-align:center;font-weight:700">Ab Datum</small>'+wPick('mD',1,31,dd)+'.'+wPick('mMo',1,12,mo)+'</div></div>' +
    '<div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;margin-bottom:10px"><div><small>Vorrat (Stk.)</small><input id="mS" type="number" value="'+it.s+'" style="width:100%;padding:8px"></div><div><small>Bemerkung</small><input id="mNt" value="'+(it.note||'')+'" placeholder="z.B. zum Essen..." style="width:100%;padding:8px"></div></div>' +
    '<button class="btn" style="width:100%" onclick="if(mN.value.trim()){const o={p:mP.value,n:mN.value.trim(),t:mH.value+\':\'+mM.value,s:Number(mS.value)||30,date:mD.value+\'.\'+mMo.value+\'.\',note:mNt.value.trim()};if('+idx+'!==null)meds['+idx+']=o;else meds.push(o);localStorage.setItem(\'fa_meds_v1\',JSON.stringify(meds));modal.style.display=\'none\';vMedis()}">✓ Speichern</button>';
  showCardModal(idx !== null ? '✎ Medikament bearbeiten' : '💊 Neues Medikament', html);
};

window.vEvents = function(){
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>🎉 Familien-Events</h3><button class="btn" onclick="openEventPro()">+ Event</button></div>';
  famEvents.forEach((x, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;background:#fdf4ff;border-color:#c026d3;padding:11px"><div><b>'+x.t+'</b><br><small>📅 '+x.date+' • ⏰ '+x.time+' Uhr'+(x.note?' • 📝 '+x.note:'')+'</small></div>';
    h += '<div style="display:flex;gap:4px"><button class="btn" style="padding:5px 8px;background:#16a34a" onclick="evs.push({id:Date.now(),d:getWeek().todayIdx,s:\''+x.time+'\',e:\'18:00\',t:\'🎉 '+x.t+'\'});save();vCal()">📅</button><button class="btn" style="padding:5px 8px;background:#0284c7" onclick="openEventPro('+x.id+')">✎</button><button class="btn" style="padding:5px 8px;background:#e11d48" onclick="famEvents.splice('+i+',1);saveFamEv();vEvents()">🗑️</button></div></div>';
  });
  view.innerHTML = h + '</div>';
};

window.openEventPro = function(id = null){
  const now = new Date();
  const it = id ? famEvents.find(x=>x.id===id) : {id:Date.now(), t:'', date:String(now.getDate()).padStart(2,'0')+'.'+String(now.getMonth()+1).padStart(2,'0')+'.'+now.getFullYear(), time:'14:00', rem:'15', note:''};
  const [dd, mm] = it.date.split('.'), [hh, mi] = it.time.split(':');
  const html = '<input id="evPTitle" value="'+it.t+'" placeholder="Event-Titel..." style="width:100%;padding:10px;margin-bottom:8px">' +
    '<div style="display:flex;justify-content:space-around;background:#f8fafc;padding:8px;border-radius:12px;margin-bottom:8px"><div><small style="display:block;text-align:center;font-weight:700">Datum</small>'+wPick('evPD',1,31,dd)+'.'+wPick('evPM',1,12,mm)+'</div><div><small style="display:block;text-align:center;font-weight:700">Uhrzeit</small>'+wPick('evPH',0,23,hh)+':'+wPick('evPMi',0,55,mi,5)+'</div></div>' +
    '<select id="evPRem" style="width:100%;padding:8px;margin-bottom:8px"><option value="15"'+(it.rem==='15'?' selected':'')+'>⏰ 15 Min. vorher Wecker</option><option value="0"'+(it.rem==='0'?' selected':'')+'>⏰ Pünktlich klingeln</option><option value="allday"'+(it.rem==='allday'?' selected':'')+'>☀️ Ganztägige Erinnerung</option></select>' +
    '<input id="evPNote" value="'+(it.note||'')+'" placeholder="📝 Bemerkungen..." style="width:100%;padding:10px;margin-bottom:10px">' +
    '<button class="btn" style="width:100%" onclick="if(evPTitle.value.trim()){const o={id:'+it.id+',t:evPTitle.value.trim(),date:evPD.value+\'.\'+evPM.value+\'.2026\',time:evPH.value+\':\'+evPMi.value,rem:evPRem.value,note:evPNote.value.trim()};const idx=famEvents.findIndex(x=>x.id==='+it.id+');if(idx>=0)famEvents[idx]=o;else famEvents.unshift(o);saveFamEv();modal.style.display=\'none\';vEvents()}">✓ Speichern</button>';
  showCardModal(id ? '✎ Event bearbeiten' : '🎉 Neues Event', html);
};

(function(){
  const p = document.getElementById('pnl');
  if(p && !document.getElementById('evMenuOk')){
    const b = document.createElement('button'); b.id = 'evMenuOk'; b.textContent = '🎉 Familien-Events';
    b.onclick = () => { drw.style.display = 'none'; vEvents(); };
    p.insertBefore(b, p.children[2]);
  }
})();
