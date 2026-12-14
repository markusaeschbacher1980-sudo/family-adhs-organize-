let putz = JSON.parse(localStorage.getItem('fa_pt')) || [
  {r:'🍳 Küche',t:'Geschirr & Fläche (5 Min.)',ok:false,d:'15.12.2026'},
  {r:'🛋️ Wohnzimmer',t:'5 Dinge wegräumen',ok:true,d:'15.12.2026'},
  {r:'🚿 Bad & WC',t:'Lavabo & Spiegel wischen',ok:false,d:'16.12.2026'},
  {r:'👧 Kinderzimmer',t:'Spielsachen in Kiste',ok:false,d:'17.12.2026'}
];
let pRm = 'Alle';

window.openPosten = function(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:360px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>✨ Neuer Putz-Posten</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div><select id="pr" style="width:100%;padding:8px;margin-bottom:8px"><option>🍳 Küche</option><option>🛋️ Wohnzimmer</option><option>🚿 Bad & WC</option><option>👧 Kinderzimmer</option><option>🧺 Wäsche</option></select><input id="pt" placeholder="Aufgabe..." style="width:100%;padding:8px;margin-bottom:8px"><div style="margin-bottom:10px"><small>Datum:</small><br>'+makeWheel('pd',31,15,true,1)+'.'+makeWheel('pm',12,12,true,1)+'.'+makeWheel('py',2028,2026,false,2025)+'</div><div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="putz.unshift({r:pr.value,t:pt.value,ok:false,d:pd.value+\'.\'+pm.value+\'.\'+py.value});localStorage.setItem(\'fa_pt\',JSON.stringify(putz));modal.style.display=\'none\';vPutz()">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button></div></div>';
};

window.vPutz = function(rm=pRm){
  pRm=rm; const ok=putz.filter(x=>x.ok).length, pct=putz.length?Math.round(ok/putz.length*100):0;
  const rms=['Alle','🍳 Küche','🛋️ Wohnzimmer','🚿 Bad & WC','👧 Kinderzimmer','🧺 Wäsche'];
  let h='<div class="box" style="max-width:680px;margin:0 auto"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><h3>✨ ADHS-Putzplan</h3><div style="display:flex;gap:6px"><button class="btn" onclick="openPosten()">+ Posten</button><button class="btn" style="background:#16a34a" onclick="const o=putz.filter(x=>!x.ok);if(o.length)alert(\'🎲 Fokus-Sprint: \'+o[0].r+\' – \'+o[0].t)">🎲 Zufall</button></div></div>';
  h+='<div style="background:#faf3dd;padding:8px;border-radius:10px;margin-bottom:10px"><small><b>✅ '+ok+'/'+putz.length+' ('+pct+'%)</b></small><div style="background:#e7d8b1;height:8px;border-radius:4px;margin-top:4px"><div style="width:'+pct+'%;background:#16a34a;height:100%;border-radius:4px"></div></div></div>';
  h+='<div style="display:flex;gap:4px;margin-bottom:10px;flex-wrap:wrap">'+rms.map(r=>'<button class="btn" style="background:'+(rm===r?'#ea8c1e':'#cbd5e1')+'" onclick="vPutz(\''+r+'\')">'+r+'</button>').join('')+'</div>';
  putz.map((p,i)=>({...p,i})).filter(x=>rm==='Alle'||x.r===rm).forEach(p=>h+='<div class="ev" style="opacity:'+(p.ok?.55:1)+'"><label style="display:flex;gap:8px;flex:1;cursor:pointer"><input type="checkbox" '+(p.ok?'checked':'')+' onchange="putz['+p.i+'].ok=!putz['+p.i+'].ok;localStorage.setItem(\'fa_pt\',JSON.stringify(putz));vPutz()"><span><b>'+p.r+'</b> ('+p.d+'): '+p.t+'</span></label><button onclick="putz.splice('+p.i+',1);localStorage.setItem(\'fa_pt\',JSON.stringify(putz));vPutz()" style="border:none;background:none;cursor:pointer">✕</button></div>');
  document.getElementById('view').innerHTML=h+'</div>';
};
let td = JSON.parse(localStorage.getItem('fa_td')) || ['Turnzeug Tochter bereitstellen','10 Min. Küche aufräumen'];
let ek = JSON.parse(localStorage.getItem('fa_ek')) || ['Milch & Brot','Äpfel Znüni'];
window.vTodo = function(){
  let h = '<div class="box"><h3>✅ To-dos</h3><br><button class="btn" onclick="openMiniModal(\'Neue Aufgabe\',v=>{td.unshift(v);localStorage.setItem(\'fa_td\',JSON.stringify(td));vTodo()})">+ Neu</button><br><br>'+td.map((x,i)=>'<div class="ev"><span>'+x+'</span><button onclick="td.splice('+i+',1);localStorage.setItem(\'fa_td\',JSON.stringify(td));vTodo()">✓</button></div>').join('')+'</div>';
  h += '<div class="box"><h3>🛒 Einkaufsliste</h3><br><button class="btn" onclick="openMiniModal(\'Artikel einkaufen\',v=>{ek.unshift(v);localStorage.setItem(\'fa_ek\',JSON.stringify(ek));vTodo()})">+ Artikel</button><br><br>'+ek.map((x,i)=>'<div class="ev" style="background:#dcfce7;border-color:#16a34a"><span>'+x+'</span><button onclick="ek.splice('+i+',1);localStorage.setItem(\'fa_ek\',JSON.stringify(ek));vTodo()">✓</button></div>').join('')+'</div>';
  document.getElementById('view').innerHTML = h;
};

let md = JSON.parse(localStorage.getItem('fa_md')) || [{n:'ADHS-Medi 30mg',v:24}];
window.vMedis = function(){
  let h = '<div class="box" style="max-width:650px;margin:0 auto"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><h3>💊 Medis & Scan</h3><button class="btn" onclick="openMiniModal(\'Neues Medikament (z.B. Elvanse 30mg)\',v=>{md.push({n:v,v:30});localStorage.setItem(\'fa_md\',JSON.stringify(md));vMedis()})">+ Medi</button></div>';
  h += '<input id="fp" type="file" accept="image/*" style="display:none" onchange="alert(\'📷 Dokument erfasst!\')"><button class="btn" style="background:#2e6f40;margin-bottom:12px" onclick="fp.click()">📷 Dokument / Plan scannen</button>';
  md.forEach((m,i)=>h+='<div class="ev"><b>💊 '+m.n+' (Vorrat: '+m.v+' Stk.)</b><button class="btn" onclick="if(md['+i+'].v>0)md['+i+'].v--;localStorage.setItem(\'fa_md\',JSON.stringify(md));vMedis()">✓ Genommen</button></div>');
  document.getElementById('view').innerHTML = h + '</div>';
};

window.openMiniModal = function(title, cb){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:340px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>'+title+'</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div><input id="miInp" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:10px"><div style="display:flex;gap:6px"><button class="btn" style="flex:1" id="miOk">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button></div></div>';
  document.getElementById('miOk').onclick = () => { if(miInp.value.trim()){ cb(miInp.value.trim()); modal.style.display='none'; } };
};

let sw = JSON.parse(localStorage.getItem('fa_sw')) || {on:true, s:7.5, st:28};
window.vWissen = function(q='', tab='adhs'){
  const db = {
    adhs:[{k:'Aufschieberitis (Erwachsene)',v:'Nur 5-Minuten-Timer stellen und 5 Teile wegräumen.'},{k:'Gefühlssturm (Kind)',v:'In der Wut nicht diskutieren, ruhig bleiben, Reize dimmen.'},{k:'Reizüberflutung',v:'Kopfhörer aufsetzen oder 5 Min. Ruhepause nehmen.'},{k:'Time Blindness',v:'Immer 15 Min. Losgeh-Puffer vor dem Termin einplanen.'}],
    eltern:[{k:'Abendroutine ohne Kampf',v:'Fester 3-Schritte-Ablauf: Pyjama, Zähne, 1 Geschichte.'},{k:'Bildschirmzeit beenden',v:'App-Wecker stellen – der Wecker ist schuld.'},{k:'Hausaufgaben-Stress',v:'Nach der Schule erst 30 Min. Pause, dann max. 15 Min. lernen.'}],
    rezepte:[{k:'One-Pot-Pasta (15 Min.)',v:'One Pot Pasta'},{k:'Älplermagronen (20 Min.)',v:'Älplermagronen'},{k:'Rösti & Spiegelei (15 Min.)',v:'Rösti Spiegelei'}]
  };
  const bb = 'https://' + ['www.bettybossi', 'ch'].join('.');
  const res = db[tab].filter(x => (x.k + x.v).toLowerCase().includes(q.toLowerCase()));
  let h = '<div class="box" style="max-width:680px;margin:0 auto"><h3>📚 ADHS-, Eltern- & Gesundheits-Ratgeber</h3><br>';
  h += '<div style="background:#faf3dd;border:1px solid #e7d8b1;padding:10px;border-radius:12px;margin-bottom:10px"><label style="font-weight:700;font-size:12px;cursor:pointer"><input type="checkbox" '+(sw.on?'checked':'')+' onchange="sw.on=this.checked;localStorage.setItem(\'fa_sw\',JSON.stringify(sw));vWissen(\'\',\''+tab+'\')"> ⌚ Smartwatch koppeln (nur Schlaf & Stress-Score)</label>';
  if(sw.on) h += '<div style="margin-top:6px;font-size:12px">😴 Schlaf: <b>'+sw.s+'h</b> • ⚡ Stress: <b>'+sw.st+'/100</b> <button class="btn" style="padding:2px 8px;margin-left:6px" onclick="openMiniModal(\'Schlaf in Std. (z.B. 7.5)\',v=>{sw.s=Number(v)||sw.s;localStorage.setItem(\'fa_sw\',JSON.stringify(sw));vWissen()})">✎ Schlaf</button> <button class="btn" style="padding:2px 8px" onclick="openMiniModal(\'Stress-Score (0-100)\',v=>{sw.st=Number(v)||sw.st;localStorage.setItem(\'fa_sw\',JSON.stringify(sw));vWissen()})">✎ Stress</button><div style="margin-top:5px;color:#b45309">💡 <b>Tipp:</b> '+(sw.s<6.5||sw.st>40?'Kurzer Schlaf / Stress – heute proteinreich essen & 15 Min. Reizpause!':'Gute Regeneration – ideal für fokussierte Blöcke & Omega-3-Mahlzeit.')+'</div></div>';
  h += '</div><div style="display:flex;gap:6px;margin-bottom:8px"><button class="btn" style="background:'+(tab==='adhs'?'#ea8c1e':'#94a3b8')+'" onclick="vWissen(\'\',\'adhs\')">🧠 ADHS</button><button class="btn" style="background:'+(tab==='eltern'?'#ea8c1e':'#94a3b8')+'" onclick="vWissen(\'\',\'eltern\')">👨‍👩‍👧 Eltern</button><button class="btn" style="background:'+(tab==='rezepte'?'#ea8c1e':'#94a3b8')+'" onclick="vWissen(\'\',\'rezepte\')">🍳 Betty Bossi</button></div>';
  h += '<input oninput="vWissen(this.value,\''+tab+'\')" value="'+q+'" placeholder="🔍 Im Ratgeber suchen (z.B. Schlaf, Dopamin, Pasta)..." style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:10px">';
  res.forEach(x => {
    const txt = tab==='rezepte' ? '<a href="'+bb+'/de/Rezepte/Suche?q='+encodeURIComponent(x.v)+'" target="_blank">Rezept auf Betty Bossi öffnen ↗</a>' : x.v;
    h += '<div class="ev" style="display:block"><b>'+x.k+'</b><div style="font-size:12px;margin-top:4px;font-weight:400">'+txt+'</div></div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
};
