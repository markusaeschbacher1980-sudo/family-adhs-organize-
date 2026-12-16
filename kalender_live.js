function getLiveWeek(){
  const now = new Date();
  const mon = new Date(now);
  mon.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const mNames = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const wNames = ['Mo','Di','Mi','Do','Fr','Sa','So'];
  const days = wNames.map((l, i) => {
    const d = new Date(mon); d.setDate(mon.getDate() + i);
    return {l, n:String(d.getDate()), i, isToday: d.toDateString() === now.toDateString(), iso: d.toISOString().split('T')[0]};
  });
  return {month: mNames[now.getMonth()], year: now.getFullYear(), todayNum: now.getDate(), days};
}

setInterval(() => {
  const lw = getLiveWeek();
  const mBtn = document.querySelector('#augH button:nth-child(2), #top button:nth-child(2)');
  if(mBtn && mBtn.textContent.includes('▾')) mBtn.textContent = lw.month + ' ▾';
  const dBtn = document.querySelector('#augH div:last-child button:last-child, #top div:last-child button:last-child');
  if(dBtn && !isNaN(Number(dBtn.textContent.trim()))) dBtn.textContent = String(lw.todayNum);
}, 1000);
window.editEv = function(id=null, defD=null, defH=9){
  const lw = getLiveWeek();
  const todayIdx = lw.days.findIndex(x=>x.isToday);
  const it = id ? evs.find(x=>x.id===id) : {id:Date.now(), d:defD!==null?defD:(todayIdx>=0?todayIdx:0), s:String(defH).padStart(2,'0')+':00', e:String(Math.min(defH+1,23)).padStart(2,'0')+':00', t:'', b:'#4f46e5', rem:'15'};
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  const dayOpts = lw.days.map(x=>'<option value="'+x.i+'"'+(x.i===it.d?' selected':'')+'>'+x.l+' '+x.n+'. '+lw.month+'</option>').join('');
  m.innerHTML='<div class="box" style="max-width:400px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>'+(id?'✎ Termin nachbearbeiten':'+ Neuer Termin')+'</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
    '<input id="evTitle" value="'+it.t+'" placeholder="Termin-Titel..." style="width:100%;padding:9px;margin-bottom:8px">' +
    '<select id="evDay" style="width:100%;padding:8px;margin-bottom:8px">'+dayOpts+'</select>' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><div><small>Von</small><input id="evS" type="time" value="'+it.s+'" style="width:100%;padding:7px"></div><div><small>Bis</small><input id="evE" type="time" value="'+it.e+'" style="width:100%;padding:7px"></div></div>' +
    '<div style="background:#fef3c7;padding:8px;border-radius:10px;margin-bottom:10px"><small><b>🔔 Erinnerung & Wecker/Alarm:</b></small><select id="evRem" style="width:100%;padding:7px;margin-top:4px"><option value="none"'+(it.rem==='none'?' selected':'')+'>Keine Erinnerung</option><option value="0"'+(it.rem==='0'?' selected':'')+'>⏰ Pünktlich zur Startzeit</option><option value="10"'+(it.rem==='10'?' selected':'')+'>⏰ 10 Min. vorher (zeitlich begrenzt)</option><option value="15"'+(!it.rem||it.rem==='15'?' selected':'')+'>⏰ 15 Min. ADHS-Puffer vorher</option><option value="60"'+(it.rem==='60'?' selected':'')+'>⏰ 1 Stunde vorher</option><option value="allday"'+(it.rem==='allday'?' selected':'')+'>☀️ Ganztägige Erinnerung (08:00 & Startzeit)</option></select></div>' +
    '<div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="saveLiveEv('+it.id+')">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button>'+(id?'<button class="btn" style="background:#e11d48" onclick="evs=evs.filter(x=>x.id!=='+it.id+');save();modal.style.display=\'none\';vCal()">🗑️</button>':'')+'</div></div>';
};

window.saveLiveEv = function(id){
  const t = evTitle.value.trim(); if(!t) return;
  const obj = {id, d:Number(evDay.value), s:evS.value, e:evE.value, t, c:'#e0e7ff', b:'#4f46e5', rem:evRem.value};
  const idx = evs.findIndex(x=>x.id===id);
  if(idx >= 0) evs[idx] = obj; else evs.push(obj);
  save(); document.getElementById('modal').style.display='none'; vCal();
};

setInterval(() => {
  const now = new Date(), dIdx = (now.getDay()+6)%7, dStr = now.toISOString().split('T')[0], cMin = now.getHours()*60 + now.getMinutes();
  const fired = JSON.parse(localStorage.getItem('fa_rem_fired') || '{}');
  evs.filter(x => x.d === dIdx && x.rem && x.rem !== 'none').forEach(x => {
    const p = x.s.split(':'), sMin = Number(p[0])*60 + Number(p[1]);
    const triggers = x.rem === 'allday' ? [480, sMin] : [sMin - Number(x.rem)];
    triggers.forEach((tr, ti) => {
      const k = dStr + '_' + x.id + '_' + ti;
      if(cMin === tr && !fired[k]){
        fired[k] = 1; localStorage.setItem('fa_rem_fired', JSON.stringify(fired));
        if(typeof sendSmartPopup === 'function') sendSmartPopup((x.rem==='allday'?'☀️ Ganztages-Erinnerung':'⏰ Termin-Wecker') + ' ('+x.s+')', x.t);
        else alert('🔔 Erinnerung: ' + x.t + ' (' + x.s + ' Uhr)');
      }
    });
  });
}, 15000);
