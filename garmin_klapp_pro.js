let garminConn = JSON.parse(localStorage.getItem('fa_garmin_conn')) || {linked:false, model:'Garmin Venu / Forerunner', sleep:7.5, stress:26, bb:72};
function saveGarmin(){ localStorage.setItem('fa_garmin_conn', JSON.stringify(garminConn)); }

window.vGarmin = function(){
  const gUrl = 'https://' + ['connect','garmin','com'].join('.');
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><h3>⌚ Garmin Smartwatch & Kopplung</h3><span style="padding:4px 10px;border-radius:12px;font-size:12px;font-weight:800;background:'+(garminConn.linked?'#dcfce7;color:#166534':'#fee2e2;color:#991b1b')+'">'+(garminConn.linked?'🟢 Gekoppelt':'⚪ Nicht gekoppelt')+'</span></div>';
  h += '<div class="ev" style="background:#f8fafc;padding:12px"><b>Modell:</b> '+garminConn.model+'<br><small style="color:#475569">Status: '+(garminConn.linked?'Aktiv verbunden mit Garmin Connect':'Tippe auf Koppeln, um deine Uhr zu verbinden')+'</small><div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">';
  h += '<button class="btn" style="background:'+(garminConn.linked?'#e11d48':'#16a34a')+'" onclick="garminConn.linked=!garminConn.linked;saveGarmin();vGarmin()">'+(garminConn.linked?'🔌 Trennen':'🔗 Jetzt koppeln')+'</button>';
  h += '<a href="'+gUrl+'" target="_blank" class="btn" style="background:#0284c7;text-decoration:none;display:inline-flex;align-items:center">⌚ Garmin Connect öffnen ↗</a></div></div>';
  h += '<div class="ev" style="background:#fef3c7;border-color:#d97706;padding:12px;margin-top:8px"><b>📊 Aktuelle Gesundheitswerte:</b><br>😴 Schlaf: <b>'+garminConn.sleep+' Std.</b> • ⚡ Stress: <b>'+garminConn.stress+'/100</b> • 🔋 Body Battery: <b>'+garminConn.bb+'%</b><br><button class="btn" style="margin-top:8px;padding:5px 10px" onclick="openGarminEdit()">✎ Werte & Modell bearbeiten</button></div></div>';
  view.innerHTML = h;
};

window.openGarminEdit = function(){
  showCardModal('⌚ Garmin-Daten bearbeiten', '<input id="gmM" value="'+garminConn.model+'" placeholder="Uhr-Modell..." style="width:100%;padding:9px;margin-bottom:8px"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:12px"><div><small>Schlaf (h)</small><input id="gmSl" type="number" step="0.5" value="'+garminConn.sleep+'" style="width:100%;padding:7px"></div><div><small>Stress</small><input id="gmSt" type="number" value="'+garminConn.stress+'" style="width:100%;padding:7px"></div><div><small>Body Bat.</small><input id="gmBb" type="number" value="'+garminConn.bb+'" style="width:100%;padding:7px"></div></div><button class="btn" style="width:100%" onclick="garminConn.model=gmM.value;garminConn.sleep=Number(gmSl.value)||7.5;garminConn.stress=Number(gmSt.value)||25;garminConn.bb=Number(gmBb.value)||70;saveGarmin();modal.style.display=\'none\';vGarmin()">✓ Speichern</button>');
};
let klappTermine = JSON.parse(localStorage.getItem('fa_klapp_man_v1')) || [
  {id:1, t:'🌲 Waldtag Klasse', date:'18.12.2026', s:'08:15', e:'11:45', note:'Wetterfeste Kleidung & Zvieri'}
];
function saveKlappMan(){ localStorage.setItem('fa_klapp_man_v1', JSON.stringify(klappTermine)); }

window.vKlapp = function(){
  const uKlapp = ['https:/', 'app.klapp.mobi'].join('/');
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px"><h3>🏫 Klapp Schulkalender</h3><div style="display:flex;gap:5px"><button class="btn" onclick="openKlappEdit()">+ Schultermin</button><a href="'+uKlapp+'" target="_blank" class="btn" style="background:#0284c7;text-decoration:none;display:inline-flex;align-items:center">🔗 Klapp ↗</a></div></div>';
  klappTermine.forEach((k, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;background:#f0fdf4;border-color:#16a34a"><div><b>'+k.t+'</b><br><small>📅 '+k.date+' • ⏰ '+k.s+'–'+k.e+(k.note?' • 📝 '+k.note:'')+'</small></div><div style="display:flex;gap:4px"><button class="btn" style="padding:4px 7px;background:#16a34a" onclick="evs.push({id:Date.now(),d:getWeek().todayIdx,s:\''+k.s+'\',e:\''+k.e+'\',t:\'🏫 '+k.t+'\'});save();vCal()">📅</button><button class="btn" style="padding:4px 7px;background:#0284c7" onclick="openKlappEdit('+k.id+')">✎</button><button class="btn" style="padding:4px 7px;background:#e11d48" onclick="klappTermine.splice('+i+',1);saveKlappMan();vKlapp()">🗑️</button></div></div>';
  });
  view.innerHTML = h + '</div>';
};

window.openKlappEdit = function(id = null){
  const k = id ? klappTermine.find(x=>x.id===id) : {id:Date.now(), t:'', date:'18.12.2026', s:'08:00', e:'12:00', note:''};
  showCardModal(id ? '✎ Klapp-Termin bearbeiten' : '🏫 Neuer Schultermin (Klapp)', '<input id="klT" value="'+k.t+'" placeholder="Schultermin (z.B. Elternabend, Ausflug)..." style="width:100%;padding:9px;margin-bottom:8px"><input id="klD" value="'+k.date+'" placeholder="Datum (z.B. 18.12.2026)..." style="width:100%;padding:9px;margin-bottom:8px"><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><input id="klS" type="time" value="'+k.s+'" style="padding:7px"><input id="klE" type="time" value="'+k.e+'" style="padding:7px"></div><input id="klN" value="'+(k.note||'')+'" placeholder="📝 Bemerkung / Mitbringen..." style="width:100%;padding:9px;margin-bottom:10px"><button class="btn" style="width:100%;background:#16a34a" onclick="if(klT.value.trim()){const o={id:'+k.id+',t:klT.value.trim(),date:klD.value.trim(),s:klS.value,e:klE.value,note:klN.value.trim()};const idx=klappTermine.findIndex(x=>x.id==='+k.id+');if(idx>=0)klappTermine[idx]=o;else klappTermine.unshift(o);saveKlappMan();modal.style.display=\'none\';vKlapp()}">✓ Speichern</button>');
};

(function(){
  const p = document.getElementById('pnl'); if(!p) return;
  Array.from(p.querySelectorAll('button')).forEach(b => { if(b.textContent.includes('Wo ist was')) b.onclick = () => { drw.style.display='none'; if(typeof vWoIstWas==='function') vWoIstWas(''); }; });
  if(!document.getElementById('grmBtn')){ const b1=document.createElement('button'); b1.id='grmBtn'; b1.textContent='⌚ Garmin Smartwatch'; b1.onclick=()=>{drw.style.display='none';vGarmin();}; p.appendChild(b1); }
  if(!document.getElementById('klpBtn')){ const b2=document.createElement('button'); b2.id='klpBtn'; b2.textContent='🏫 Klapp Schulkalender'; b2.onclick=()=>{drw.style.display='none';vKlapp();}; p.appendChild(b2); }
})();
