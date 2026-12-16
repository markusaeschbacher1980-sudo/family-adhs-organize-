let watchCfg = JSON.parse(localStorage.getItem('fa_watch_all')) || {linked:false, brand:'Garmin', model:'Venu / Forerunner', sleep:7.5, stress:25, bb:72};
function saveWatch(){ localStorage.setItem('fa_watch_all', JSON.stringify(watchCfg)); }

window.vSmartwatch = function(){
  const brands = ['Garmin','Apple Watch','Samsung Galaxy Watch','Fitbit','Polar','Suunto','Withings / Whoop'];
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>⌚ Smartwatch-Kopplung</h3><span style="padding:4px 10px;border-radius:12px;font-size:12px;font-weight:800;background:'+(watchCfg.linked?'#dcfce7;color:#166534':'#fee2e2;color:#991b1b')+'">'+(watchCfg.linked?'🟢 Gekoppelt ('+watchCfg.brand+')':'⚪ Nicht gekoppelt')+'</span></div>';
  h += '<div class="ev" style="background:#f8fafc;padding:12px"><small><b>Smartwatch-Marke wählen:</b></small><select onchange="watchCfg.brand=this.value;saveWatch();vSmartwatch()" style="width:100%;padding:8px;margin:6px 0">' + brands.map(b=>'<option'+(b===watchCfg.brand?' selected':'')+'>'+b+'</option>').join('') + '</select>';
  h += '<input value="'+watchCfg.model+'" onchange="watchCfg.model=this.value;saveWatch()" placeholder="Modellname..." style="width:100%;padding:8px;margin-bottom:8px">';
  h += '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn" style="background:'+(watchCfg.linked?'#e11d48':'#16a34a')+'" onclick="watchCfg.linked=!watchCfg.linked;saveWatch();vSmartwatch()">'+(watchCfg.linked?'🔌 Trennen':'🔗 Jetzt koppeln')+'</button>';
  h += '<button class="btn" style="background:#0284c7" onclick="if(navigator.bluetooth){navigator.bluetooth.requestDevice({acceptAllDevices:true}).then(d=>{watchCfg.linked=true;watchCfg.model=d.name||watchCfg.model;saveWatch();vSmartwatch()}).catch(()=>{})}else{watchCfg.linked=true;saveWatch();vSmartwatch()}">📡 Bluetooth-Uhr suchen</button></div></div>';
  h += '<div class="ev" style="background:#fef3c7;border-color:#d97706;padding:12px;margin-top:8px"><b>📊 Gesundheitsdaten:</b> 😴 '+watchCfg.sleep+'h • ⚡ '+watchCfg.stress+'/100 • 🔋 '+watchCfg.bb+'% <button class="btn" style="padding:4px 8px;margin-left:6px" onclick="openGarminEdit()">✎</button></div></div>';
  view.innerHTML = h;
};

window.scanMediBox = function(inp){
  if(!inp.files || !inp.files[0]) return;
  const f = inp.files[0].name.replace(/\.[^.]+$/,'');
  if(document.getElementById('mDose')) mDose.value = '1 Tablette (gescannt: ' + f.slice(0,15) + ')';
  alert('📸 Packung erfasst! Bitte Dosierung & Einnahmezeit kurz prüfen und speichern.');
};
window.vMedis = function(){
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>💊 Medikation & Wecker</h3><button class="btn" onclick="openMediExact()">+ Medi</button></div>';
  meds.forEach((m, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:11px"><div><b>'+m.p+' • '+m.n+'</b><br><small>💊 Dosierung: <b>'+(m.dose||'1 Stk.')+'</b> • ⏰ <b>'+m.t+' Uhr</b> '+(m.alarm!==false?'🔔':'')+'<br>📦 Vorrat: <b>'+m.s+' Stk.</b>'+(m.note?' • 📝 '+m.note:'')+'</small></div>';
    h += '<div style="display:flex;gap:4px"><button class="btn" style="padding:5px 8px;background:#16a34a" onclick="if(meds['+i+'].s>0)meds['+i+'].s--;localStorage.setItem(\'fa_meds_v1\',JSON.stringify(meds));vMedis()">✓</button><button class="btn" style="padding:5px 8px;background:#0284c7" onclick="openMediExact('+i+')">✎</button><button class="btn" style="padding:5px 8px;background:#e11d48" onclick="meds.splice('+i+',1);localStorage.setItem(\'fa_meds_v1\',JSON.stringify(meds));vMedis()">🗑️</button></div></div>';
  });
  view.innerHTML = h + '</div>';
};

window.openMediExact = function(idx = null){
  const it = idx !== null ? meds[idx] : {p:'🧑 Erwachsene', n:'', dose:'1 Tablette', t:'08:00', s:30, note:'', alarm:true};
  const [hh, mm] = (it.t||'08:00').split(':');
  const html = '<label class="btn" style="display:block;text-align:center;background:#0284c7;margin-bottom:8px;cursor:pointer">📸 Packung / Dosierung mit Kamera scannen<input type="file" accept="image/*" capture="environment" style="display:none" onchange="scanMediBox(this)"></label>' +
    '<select id="mPers" style="width:100%;padding:9px;margin-bottom:8px"><option'+(it.p.includes('Erwachsene')?' selected':'')+'>🧑 Erwachsene (Markus)</option><option'+(it.p.includes('Partner')?' selected':'')+'>👩 Partnerin</option><option'+(it.p.includes('Tochter')||it.p.includes('Kind')?' selected':'')+'>👧 Tochter / Kind</option></select>' +
    '<input id="mName" value="'+it.n+'" placeholder="Medikamenten-Name..." style="width:100%;padding:9px;margin-bottom:8px">' +
    '<input id="mDose" value="'+(it.dose||'1 Tablette')+'" placeholder="Dosierung (z.B. 1 Tablette / 20 mg)..." style="width:100%;padding:9px;margin-bottom:8px">' +
    '<div style="display:flex;justify-content:space-around;background:#f8fafc;padding:8px;border-radius:12px;margin-bottom:8px"><div><small style="display:block;text-align:center;font-weight:700">Einnahmezeit</small><select id="mHr" style="padding:6px;font-weight:800">'+Array.from({length:24},(_,i)=>'<option'+(i===Number(hh)?' selected':'')+'>'+String(i).padStart(2,'0')+'</option>').join('')+'</select>:<select id="mMn" style="padding:6px;font-weight:800">'+['00','15','30','45'].map(v=>'<option'+(v===mm?' selected':'')+'>'+v+'</option>').join('')+'</select></div><div><small style="display:block;text-align:center;font-weight:700">Vorrat (Stk.)</small><input id="mStk" type="number" value="'+it.s+'" style="width:75px;padding:6px"></div></div>' +
    '<input id="mNote" value="'+(it.note||'')+'" placeholder="📝 Bemerkungen (z.B. zum Frühstück)..." style="width:100%;padding:9px;margin-bottom:8px">' +
    '<label style="display:block;font-size:12px;font-weight:700;margin-bottom:10px"><input id="mAlm" type="checkbox" '+(it.alarm!==false?'checked':'')+'> 🔔 Mit Wecker & Reminders koppeln</label>' +
    '<button class="btn" style="width:100%" onclick="saveMediExact('+idx+')">✓ Speichern & Wecker aktivieren</button>';
  showCardModal(idx !== null ? '✎ Medikation bearbeiten' : '💊 Neue Medikation erfassen', html);
};

window.saveMediExact = function(idx){
  const n = mName.value.trim(); if(!n) return;
  const t = mHr.value + ':' + mMn.value;
  const o = {p:mPers.value, n, dose:mDose.value.trim(), t, s:Number(mStk.value)||30, note:mNote.value.trim(), alarm:mAlm.checked};
  if(idx !== null) meds[idx] = o; else meds.push(o);
  localStorage.setItem('fa_meds_v1', JSON.stringify(meds));
  if(o.alarm && typeof remList !== 'undefined'){
    remList.unshift({id:Date.now(), t:'💊 '+o.p+': '+o.n+' ('+o.dose+')', d:getWeek().todayIdx, time:t, mode:'0', ok:false});
    localStorage.setItem('fa_remlist_v1', JSON.stringify(remList));
  }
  modal.style.display = 'none'; vMedis();
};

window.toggleMiniCal = function(){
  const d = document.getElementById('miniDrop'); if(!d) return;
  if(d.style.display === 'block'){ d.style.display = 'none'; return; }
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(), first = (new Date(y,m,1).getDay()+6)%7, days = new Date(y,m+1,0).getDate();
  let g = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>'<b style="font-size:11px;color:#64748b">'+x+'</b>').join('');
  for(let i=0; i<first; i++) g += '<div></div>';
  for(let day=1; day<=days; day++){
    const isT = day === now.getDate(), isF = (m===11 && day>=19);
    g += '<div onclick="miniDrop.style.display=\'none\';vCal()" style="padding:6px;border-radius:50%;font-size:12px;font-weight:700;cursor:pointer;background:'+(isT?'#4f46e5':(isF?'#dcfce7':'transparent'))+';color:'+(isT?'#fff':(isF?'#166534':'#0f172a'))+'">'+day+'</div>';
  }
  d.innerHTML = '<div style="max-width:340px;margin:0 auto"><b>Dezember '+y+' (Heute: Mi, '+now.getDate()+'. Dez)</b><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-top:8px">'+g+'</div></div>';
  d.style.display = 'block';
};

(function(){
  const p = document.getElementById('pnl'); if(!p) return;
  if(!document.getElementById('evBtnM')){ const b=document.createElement('button'); b.id='evBtnM'; b.textContent='🎉 Familien-Events'; b.onclick=()=>{drw.style.display='none';if(typeof vEvents==='function')vEvents();}; p.insertBefore(b, p.children[2]); }
  if(!document.getElementById('swBtnM')){ const b=document.createElement('button'); b.id='swBtnM'; b.textContent='⌚ Smartwatch koppeln'; b.onclick=()=>{drw.style.display='none';vSmartwatch();}; p.appendChild(b); }
})();
