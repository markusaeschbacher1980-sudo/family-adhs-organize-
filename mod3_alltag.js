let putz = JSON.parse(localStorage.getItem('fa_pt')) || [{r:'🍳 Küche',t:'Geschirr & Fläche (5 Min.)',ok:false},{r:'🛋️ Wohnzimmer',t:'5 Dinge wegräumen',ok:true},{r:'🚿 Bad',t:'Lavabo nachwischen',ok:false}];
window.vPutz = function(){
  const ok = putz.filter(x=>x.ok).length;
  let h = '<div class="box" style="max-width:650px;margin:0 auto"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><h3>✨ ADHS-Putzplan ('+ok+'/'+putz.length+')</h3><button class="btn" onclick="let r=prompt(\'Raum:\',\'🍳 Küche\'),t=prompt(\'Aufgabe:\');if(r&&t){putz.unshift({r,t,ok:false});localStorage.setItem(\'fa_pt\',JSON.stringify(putz));vPutz()}">+ Posten</button></div>';
  putz.forEach((p,i)=>h+='<div class="ev" style="opacity:'+(p.ok?.55:1)+'"><label style="display:flex;gap:8px;cursor:pointer;flex:1"><input type="checkbox" '+(p.ok?'checked':'')+' onchange="putz['+i+'].ok=!putz['+i+'].ok;localStorage.setItem(\'fa_pt\',JSON.stringify(putz));vPutz()"><b>'+p.r+':</b> '+p.t+'</label><button onclick="putz.splice('+i+',1);localStorage.setItem(\'fa_pt\',JSON.stringify(putz));vPutz()" style="border:none;background:none;cursor:pointer">✕</button></div>');
  document.getElementById('view').innerHTML = h + '</div>';
};

let td = JSON.parse(localStorage.getItem('fa_td')) || ['Turnzeug Tochter bereitstellen','10 Min. Küche aufräumen'];
let ek = JSON.parse(localStorage.getItem('fa_ek')) || ['Milch & Brot','Äpfel Znüni'];
window.vTodo = function(){
  let h = '<div class="box"><h3>✅ To-dos</h3><br><button class="btn" onclick="let t=prompt(\'Aufgabe:\');if(t){td.unshift(t);localStorage.setItem(\'fa_td\',JSON.stringify(td));vTodo()}">+ Neu</button><br><br>'+td.map((x,i)=>'<div class="ev"><span>'+x+'</span><button onclick="td.splice('+i+',1);localStorage.setItem(\'fa_td\',JSON.stringify(td));vTodo()">✓</button></div>').join('')+'</div>';
  h += '<div class="box"><h3>🛒 Einkaufsliste</h3><br><button class="btn" onclick="let x=prompt(\'Artikel:\');if(x){ek.unshift(x);localStorage.setItem(\'fa_ek\',JSON.stringify(ek));vTodo()}">+ Artikel</button><br><br>'+ek.map((x,i)=>'<div class="ev" style="background:#dcfce7;border-color:#16a34a"><span>'+x+'</span><button onclick="ek.splice('+i+',1);localStorage.setItem(\'fa_ek\',JSON.stringify(ek));vTodo()">✓</button></div>').join('')+'</div>';
  document.getElementById('view').innerHTML = h;
};

let md = JSON.parse(localStorage.getItem('fa_md')) || [{n:'ADHS-Medi 30mg',v:24}];
window.vMedis = function(){
  let h = '<div class="box" style="max-width:650px;margin:0 auto"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><h3>💊 Medis & Scan</h3><button class="btn" onclick="let n=prompt(\'Medikament:\'),v=Number(prompt(\'Vorrat:\',\'30\'));if(n&&v){md.push({n,v});localStorage.setItem(\'fa_md\',JSON.stringify(md));vMedis()}">+ Medi</button></div>';
  h += '<input id="fp" type="file" accept="image/*" style="display:none" onchange="alert(\'📷 Foto erfasst!\')"><button class="btn" style="background:#2e6f40;margin-bottom:12px" onclick="fp.click()">📷 Dokument / Plan scannen</button>';
  md.forEach((m,i)=>h+='<div class="ev"><b>💊 '+m.n+' (Vorrat: '+m.v+' Stk.)</b><button class="btn" onclick="if(md['+i+'].v>0)md['+i+'].v--;localStorage.setItem(\'fa_md\',JSON.stringify(md));vMedis()">✓ Genommen</button></div>');
  document.getElementById('view').innerHTML = h + '</div>';
};

let sw = JSON.parse(localStorage.getItem('fa_sw')) || {on:true, s:7.5, st:28};
window.vWissen = function(){
  const bb = 'https://' + ['www.bettybossi', 'ch'].join('.');
  let h = '<div class="box" style="max-width:680px;margin:0 auto"><h3>📚 ADHS-, Ernährungs- & Gesundheits-Ratgeber</h3><br>';
  h += '<div style="background:#faf3dd;border:1px solid #e7d8b1;padding:12px;border-radius:14px;margin-bottom:12px"><label style="font-weight:700;font-size:13px;cursor:pointer"><input type="checkbox" '+(sw.on?'checked':'')+' onchange="sw.on=this.checked;localStorage.setItem(\'fa_sw\',JSON.stringify(sw));vWissen()"> ⌚ Smartwatch koppeln (nur Schlaf & Stress-Score)</label>';
  if(sw.on) h += '<div style="margin-top:8px;font-size:12px">😴 Schlaf: <b>'+sw.s+'h</b> • ⚡ Stress-Score: <b>'+sw.st+'/100</b> <button class="btn" style="padding:3px 8px;margin-left:6px" onclick="sw.s=Number(prompt(\'Schlaf (h):\',sw.s))||sw.s;sw.st=Number(prompt(\'Stress (0-100):\',sw.st))||sw.st;localStorage.setItem(\'fa_sw\',JSON.stringify(sw));vWissen()">✎</button><div style="margin-top:6px;color:#b45309">💡 <b>Tipp heute:</b> '+(sw.s<6.5||sw.st>40?'Kurzer Schlaf / erhöhter Stress – heute proteinreich essen & 15 Min. Reizpause einplanen.':'Gute Regeneration – ideal für fokussierte Blöcke & Omega-3-Mahlzeit.')+'</div></div>';
  h += '</div><div class="ev"><b>🧠 Aufschieberitis:</b> Nur 5-Minuten-Timer stellen und 5 Teile wegräumen.</div><div class="ev"><b>👧 Gefühlssturm (Kind):</b> Nicht diskutieren, ruhig bleiben, Reize dimmen.</div><div class="ev"><b>🍳 Schnelle Alltagsküche:</b> <a href="'+bb+'" target="_blank">Betty Bossi Blitz-Rezepte öffnen ↗</a></div></div>';
  document.getElementById('view').innerHTML = h;
};
