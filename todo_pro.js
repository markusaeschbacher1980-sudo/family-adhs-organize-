let tdPro = JSON.parse(localStorage.getItem('fa_tdpro_v1')) || [
  {id:1, t:'Turnzeug Tochter bereitstellen', d:1, time:'07:30', al:true, ok:false},
  {id:2, t:'10 Min. Küche aufräumen', d:1, time:'18:30', al:false, ok:false}
];
function saveTdPro(){ localStorage.setItem('fa_tdpro_v1', JSON.stringify(tdPro)); }

window.vTodo = function(){
  const tage = ['Mo 14.','Di 15.','Mi 16.','Do 17.','Fr 18.','Sa 19.','So 20.'];
  let h = '<div class="box"><h3>✅ To-dos (mit Zeit, Wecker & Kalender)</h3><br><button class="btn" onclick="openTodoModal()">+ Neues To-do</button><br><br>';
  tdPro.forEach((x, i) => {
    h += '<div class="ev" style="display:block;padding:9px;opacity:'+(x.ok?.55:1)+'"><div style="display:flex;justify-content:space-between;align-items:center">';
    h += '<label style="display:flex;gap:8px;align-items:center;cursor:pointer;flex:1"><input type="checkbox" '+(x.ok?'checked':'')+' onchange="tdPro['+i+'].ok=!tdPro['+i+'].ok;saveTdPro();vTodo()"><span style="text-decoration:'+(x.ok?'line-through':'none')+'"><b>'+x.t+'</b></span></label>';
    h += '<button onclick="tdPro.splice('+i+',1);saveTdPro();vTodo()" style="border:none;background:none;cursor:pointer">✕</button></div>';
    h += '<div style="font-size:11px;margin-top:5px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px"><span>📅 '+tage[x.d]+' • ⏰ <b>'+x.time+' Uhr</b> '+(x.al?'🔔':'')+'</span>';
    h += '<button class="btn" style="padding:3px 8px;background:#2e6f40" onclick="todoToCal('+i+')">📅 In Kalender</button></div></div>';
  });
  h += '</div><div class="box"><h3>🛒 Einkauf</h3><br><button class="btn" onclick="let t=prompt(\'Artikel:\');if(t){ek.unshift(t);localStorage.setItem(\'fa_ek\',JSON.stringify(ek));vTodo()}">+ Artikel</button><br><br>'+ek.map((x,i)=>'<div class="ev" style="background:#dcfce7;border-color:#16a34a;display:flex;justify-content:space-between"><span>'+x+'</span><button onclick="ek.splice('+i+',1);localStorage.setItem(\'fa_ek\',JSON.stringify(ek));vTodo()" style="border:none;background:none;cursor:pointer">✓</button></div>').join('')+'</div>';
  document.getElementById('view').innerHTML = h;
};
window.todoToCal = function(i){
  const x = tdPro[i], p = x.time.split(':');
  const eTime = String(Math.min(Number(p[0])+1, 23)).padStart(2,'0') + ':' + p[1];
  evs.push({id:Date.now(), d:x.d, s:x.time, e:eTime, t:'✅ '+x.t, c:'#fef3c7', b:'#ea8c1e'});
  save(); vCal();
};

window.openTodoModal = function(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:380px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>✅ Neues To-do mit Zeit & Wecker</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
    '<input id="tdT" placeholder="Aufgabe..." style="width:100%;padding:8px;margin-bottom:8px">' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><select id="tdD" style="padding:7px"><option value="0">Mo 14.</option><option value="1" selected>Di 15.</option><option value="2">Mi 16.</option><option value="3">Do 17.</option><option value="4">Fr 18.</option><option value="5">Sa 19.</option><option value="6">So 20.</option></select><input id="tdTm" type="time" value="16:00" style="padding:6px"></div>' +
    '<label style="display:block;font-size:12px;font-weight:700;margin-bottom:10px"><input id="tdAl" type="checkbox" checked> 🔔 Wecker & Pop-up aktivieren</label>' +
    '<div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="if(tdT.value){tdPro.unshift({id:Date.now(),t:tdT.value,d:Number(tdD.value),time:tdTm.value,al:tdAl.checked,ok:false});saveTdPro();modal.style.display=\'none\';vTodo()}">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button></div></div>';
};

setInterval(() => {
  if(typeof alCfg !== 'undefined' && !alCfg.on) return;
  const now=new Date(), dIdx=(now.getDay()+6)%7, dStr=now.toISOString().split('T')[0], cMin=now.getHours()*60+now.getMinutes();
  tdPro.filter(x => x.al && !x.ok && x.d === dIdx).forEach(x => {
    const key = dStr + 'tdp' + x.id;
    if(typeof alCfg !== 'undefined' && alCfg.fired[key]) return;
    const p = x.time.split(':'), pre = (typeof alCfg !== 'undefined') ? alCfg.pre : 0;
    if(cMin === Number(p[0])*60 + Number(p[1]) - pre){
      if(typeof alCfg !== 'undefined'){ alCfg.fired[key]=1; saveAl(); }
      if(typeof sendSmartPopup === 'function') sendSmartPopup('To-do ('+x.time+' Uhr)', '✅ ' + x.t);
    }
  });
}, 15000);

if(typeof vidData !== 'undefined'){
  vidData.push({ico:'✅', t:'8. To-dos mit Zeit, Wecker & Kalender', k:'Erstelle unter To-dos Aufgaben mit genauer Uhrzeit und Wecker, hake sie direkt ab oder übernimm sie mit einem Klick als Zeitblock in den Kalender.'});
}
