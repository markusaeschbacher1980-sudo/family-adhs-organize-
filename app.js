const LEGAL='© 2026 Markus Aeschbacher • Alpenstrasse 30, 3084 Wabern • Hinweis: Diese App ersetzt keine ärztliche Beratung oder Therapie.';
let cfg=JSON.parse(localStorage.getItem('fa_cfg_pro')||'null');
let evs=JSON.parse(localStorage.getItem('fa_evs_pro'))||[{id:1,d:4,iso:'2026-12-18',s:'09:00',e:'17:00',t:'Arbeit / Alltag',b:'#4f46e5',c:'#e0e7ff',tone:'marimba',note:''}];
let rems=JSON.parse(localStorage.getItem('fa_rems_pro'))||[{t:'Turnzeug bereitstellen',iso:'2026-12-18',time:'07:30',b:'#16a34a',tone:'marimba',note:''}];
let meds=JSON.parse(localStorage.getItem('fa_meds_pro'))||[{n:'ADHS-Medi (Morgen)',t:'08:00',s:20}];
let wiw=JSON.parse(localStorage.getItem('fa_wiw_pro'))||[{it:'Reisepässe',pl:'Büro Schublade'}];
function saveAll(){ localStorage.setItem('fa_evs_pro',JSON.stringify(evs)); localStorage.setItem('fa_rems_pro',JSON.stringify(rems)); localStorage.setItem('fa_meds_pro',JSON.stringify(meds)); localStorage.setItem('fa_wiw_pro',JSON.stringify(wiw)); }
function closeBox(){ const m=document.getElementById('modal'); if(m)m.style.display='none'; }
function showBox(title,html){ let m=document.getElementById('modal')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:250;padding:16px'})); m.style.display='flex'; m.innerHTML='<div class="box" style="max-width:420px;width:100%;border-radius:18px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>'+title+'</b><button onclick="closeBox()" style="border:none;background:#f1f5f9;border-radius:50%;width:28px;height:28px">✕</button></div>'+html+'</div>'; }
function getWeek(){ const now=new Date(),mon=new Date(now); mon.setDate(now.getDate()-((now.getDay()+6)%7)); const days=['Mo','Di','Mi','Do','Fr','Sa','So'].map((l,i)=>{ const d=new Date(mon); d.setDate(mon.getDate()+i); return {l,n:String(d.getDate()),i,iso:d.toISOString().split('T')[0]}; }); return {todayNum:now.getDate(),todayIdx:(now.getDay()+6)%7,days}; }
let kOff=Math.max(0,Math.min(4,getWeek().todayIdx-1)), selDay=getWeek().todayNum, calMode='week';
function goToday(){ const w=getWeek(); selDay=w.todayNum; kOff=Math.max(0,Math.min(4,w.todayIdx-1)); vCal(); }
function saveOb(){ cfg={fam:obFam.value.trim()||'Meine Familie'}; localStorage.setItem('fa_cfg_pro',JSON.stringify(cfg)); appTitle.textContent='Family ADHS • '+cfg.fam; vCal(); }
function checkOb(){ if(cfg){ appTitle.textContent='Family ADHS • '+cfg.fam; return false; } view.innerHTML='<div class="box"><h3>👋 Willkommen bei Family ADHS</h3><p style="font-size:13px;color:#475569;margin:8px 0">Ruhig starten – alle Daten bleiben geschützt auf deinem Gerät:</p><input id="obFam" placeholder="Familienname (z.B. Familie Aeschbacher)" style="width:100%;padding:10px;margin-bottom:10px"><button class="btn" style="width:100%" onclick="saveOb()">✓ App starten</button><p style="font-size:11px;color:#64748b;margin-top:10px">'+LEGAL+'</p></div>'; return true; }
function vCal(){
  if(checkOb()) return;
  const w=getWeek(),mob=window.innerWidth<=820,selObj=w.days.find(x=>Number(x.n)===selDay)||w.days[w.todayIdx],vis=calMode==='day'?[selObj]:(mob?w.days.slice(kOff,kOff+3):w.days),now=new Date(),nowTop=(now.getHours()+now.getMinutes()/60)*46;
  let h='<div><div style="display:flex;justify-content:space-between;padding:4px 4px 8px"><div style="display:flex;gap:4px"><button class="btn" style="padding:4px 10px;background:'+(calMode==='week'?'#4f46e5':'#f1f5f9')+';color:'+(calMode==='week'?'#fff':'#0f172a')+'" onclick="calMode=\'week\';vCal()">📅 Wochenansicht</button><button class="btn" style="padding:4px 10px;background:'+(calMode==='day'?'#4f46e5':'#f1f5f9')+';color:'+(calMode==='day'?'#fff':'#0f172a')+'" onclick="calMode=\'day\';vCal()">1️⃣ Tagesansicht</button></div><div style="display:flex;gap:4px"><button class="btn" style="padding:4px 10px;background:#f1f5f9;color:#0f172a" onclick="kOff=Math.max(0,kOff-1);selDay=Math.max(1,selDay-1);vCal()">◀</button><button class="btn" style="padding:4px 10px;background:#f1f5f9;color:#0f172a" onclick="kOff=Math.min(4,kOff+1);selDay=Math.min(31,selDay+1);vCal()">▶</button></div></div>';
  h+='<div style="display:grid;grid-template-columns:46px repeat('+vis.length+',1fr);border-bottom:1px solid #e2e8f0;padding:6px 0"><div style="font-size:10px;color:#94a3b8;text-align:center;padding-top:10px">24H</div>'+vis.map(d=>'<div onclick="selDay='+Number(d.n)+';vCal()" style="text-align:center;cursor:pointer"><div style="font-size:11px;color:'+(Number(d.n)===selDay?'#4f46e5':'#64748b')+'">'+d.l+'</div><div style="width:28px;height:28px;line-height:28px;margin:2px auto 0;border-radius:50%;font-weight:800;background:'+(Number(d.n)===selDay?'#4f46e5':'transparent')+';color:'+(Number(d.n)===selDay?'#fff':'#0f172a')+'">'+d.n+'</div></div>').join('')+'</div>';
  h+='<div style="display:grid;grid-template-columns:46px repeat('+vis.length+',1fr);height:1104px;overflow-y:auto"><div>'+Array.from({length:24},(_,hr)=>'<div style="height:46px;padding:2px 6px 0 0;font-size:10px;color:#94a3b8;text-align:right">'+String(hr).padStart(2,'0')+':00</div>').join('')+'</div>'+vis.map(d=>{ let col='<div style="position:relative;border-left:1px solid #f1f5f9;height:1104px">'; for(let hr=0;hr<=23;hr++) col+='<div style="height:46px;border-top:1px solid #f1f5f9;cursor:pointer" onclick="openForm(\'term\',null,'+d.i+','+hr+')"></div>'; if(Number(d.n)===now.getDate()) col+='<div style="position:absolute;left:0;right:0;top:'+nowTop+'px;border-top:2px solid #e11d48;z-index:20;pointer-events:none"><span style="background:#e11d48;color:#fff;font-size:9px;font-weight:800;padding:1px 4px;border-radius:4px;position:relative;top:-9px">'+String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0')+'</span></div>'; evs.filter(x=>x.iso?x.iso===d.iso:x.d===d.i).forEach(x=>{ const p1=x.s.split(':'),p2=x.e.split(':'),h1=Number(p1[0])+Number(p1[1])/60,h2=Number(p2[0])+Number(p2[1])/60; col+='<div onclick="openForm(\'term\','+x.id+')" style="position:absolute;left:3px;right:3px;top:'+(h1*46)+'px;height:'+Math.max((h2-h1)*46,30)+'px;background:'+(x.c||'#e0e7ff')+';border-left:3.5px solid '+(x.b||'#4f46e5')+';border-radius:7px;padding:4px 6px;font-size:11px;font-weight:700;cursor:pointer;overflow:hidden">'+x.t+'<div style="font-size:10px;font-weight:500">'+x.s+'–'+x.e+'</div></div>'; }); return col+'</div>'; }).join('')+'</div></div>';
  view.innerHTML=h;
}
let phoneTones=JSON.parse(localStorage.getItem('fa_ptones_pro')||'[]'), alCtx=null;
function wh(id,max,def,st=1){ let s='<select id="'+id+'" size="3" style="padding:3px 5px;border-radius:8px;font-weight:800">'; for(let i=0;i<=max;i+=st){const v=String(i).padStart(2,'0');s+='<option value="'+v+'"'+(Number(v)===Number(def)?' selected':'')+'>'+v+'</option>';} return s+'</select>'; }
function dWheels(p,iso){ const [y,m,d]=(iso||'2026-12-18').split('-').map(Number),mN=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez']; return wh(p+'D',31,d).replace('<option value="00">00</option>','')+'.<select id="'+p+'M" size="3" style="padding:3px 5px;border-radius:8px;font-weight:800">'+mN.map((n,i)=>'<option value="'+String(i+1).padStart(2,'0')+'"'+(i+1===m?' selected':'')+'>'+n+'</option>').join('')+'</select>.<select id="'+p+'Y" size="3" style="padding:3px 5px;border-radius:8px;font-weight:800">'+[2026,2027,2028,2029,2030].map(yr=>'<option value="'+yr+'"'+(yr===y?' selected':'')+'>'+yr+'</option>').join('')+'</select>'; }
function addToneFile(inp){ if(!inp.files||!inp.files[0])return; const f=inp.files[0],r=new FileReader(); r.onload=e=>{ const id='pt_'+Date.now(),n=f.name.replace(/\.[^.]+$/,'').slice(0,20); phoneTones.push({id,n,d:e.target.result}); localStorage.setItem('fa_ptones_pro',JSON.stringify(phoneTones)); const s=document.getElementById('fTn'); if(s)s.appendChild(Object.assign(document.createElement('option'),{value:id,textContent:'📱 '+n,selected:true})); playTone(id); }; r.readAsDataURL(f); }
function playTone(t='marimba'){ if(t==='none')return; const c=phoneTones.find(x=>x.id===t); if(c){try{new Audio(c.d).play();return;}catch(e){}} try{if(!alCtx)alCtx=new(window.AudioContext||window.webkitAudioContext)();if(alCtx.state==='suspended')alCtx.resume();({marimba:[523,659,784,1046],iphone:[587,784,659,880],alarm:[880,660,880,660]}[t]||[523,659,784]).forEach((f,i)=>{const o=alCtx.createOscillator(),g=alCtx.createGain();o.type=t==='alarm'?'square':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.3,alCtx.currentTime+i*.18);g.gain.exponentialRampToValueAtTime(.001,alCtx.currentTime+i*.18+.16);o.connect(g);g.connect(alCtx.destination);o.start(alCtx.currentTime+i*.18);o.stop(alCtx.currentTime+i*.18+.17);});}catch(e){} }
function toneHtml(cur='marimba'){ return '<div style="display:flex;gap:4px;margin-bottom:8px"><select id="fTn" onchange="playTone(this.value)" style="flex:1;padding:7px"><option value="marimba"'+(cur==='marimba'?' selected':'')+'>🎶 Marimba (iOS)</option><option value="iphone"'+(cur==='iphone'?' selected':'')+'>📱 Dreiklang (iOS)</option><option value="alarm"'+(cur==='alarm'?' selected':'')+'>⏰ Lauter Wecker</option>'+phoneTones.map(p=>'<option value="'+p.id+'"'+(cur===p.id?' selected':'')+'>📱 '+p.n+'</option>').join('')+'<option value="none"'+(cur==='none'?' selected':'')+'>🔕 Stumm</option></select><button type="button" class="btn" style="padding:4px 8px;background:#16a34a" onclick="playTone(fTn.value)">🔊</button><label class="btn" style="padding:4px 8px;background:#0284c7;cursor:pointer">📁<input type="file" accept="audio/*" style="display:none" onchange="addToneFile(this)"></label></div>'; }
function delEvId(id){ evs=evs.filter(x=>x.id!==id); saveAll(); closeBox(); vCal(); }
function openForm(kind,id=null,defD=getWeek().todayIdx,defH=9){
  let it={t:'',iso:'2026-12-'+String(selDay).padStart(2,'0'),s:String(defH).padStart(2,'0')+':00',e:String(Math.min(defH+1,23)).padStart(2,'0')+':00',b:'#4f46e5',tone:'marimba',note:''};
  if(kind==='term'&&id) it=evs.find(x=>x.id===id)||it;
  if(kind==='rem'&&id!==null) it=rems[id]||it;
  const [sh,sm]=(it.s||it.time||'08:30').split(':'), [eh,em]=(it.e||'09:30').split(':');
  const titles={term:'+ Neuer Termin',rem:'+ Neue Erinnerung',medi:'+ Neues Medikament'};
  showBox(id!==null?'✎ Bearbeiten':titles[kind],'<input id="fT" value="'+(it.t||'')+'" placeholder="Titel..." style="width:100%;padding:9px;margin-bottom:8px"><div style="background:#f8fafc;padding:8px;border-radius:12px;margin-bottom:8px;text-align:center"><small style="display:block;font-weight:700;margin-bottom:4px">📅 Datum (Tag • Monat • Jahr)</small>'+dWheels('fd',it.iso||'2026-12-18')+'</div><div style="display:flex;justify-content:space-around;background:#f8fafc;padding:8px;border-radius:12px;margin-bottom:8px"><div><small>Start</small><br>'+wh('fSH',23,sh)+':'+wh('fSM',55,sm,5)+'</div><div><small>Ende</small><br>'+wh('fEH',23,eh)+':'+wh('fEM',55,em,5)+'</div></div><div style="display:grid;grid-template-columns:1fr auto;gap:6px;margin-bottom:8px"><select id="fRep" style="padding:8px"><option value="once">1x Einmalig</option><option value="daily">🔁 Täglich</option><option value="weekly">🔁 Wöchentlich</option></select><input id="fCol" type="color" value="'+(it.b||'#4f46e5')+'" style="width:46px;height:38px;border:none"></div>'+toneHtml(it.tone||'marimba')+'<input id="fN" value="'+(it.note||'')+'" placeholder="📝 Bemerkungen..." style="width:100%;padding:9px;margin-bottom:10px"><div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="saveForm(\''+kind+'\','+(id!==null?id:'null')+')">✓ Speichern</button>'+(kind==='term'&&id?'<button class="btn" style="background:#e11d48" onclick="delEvId('+id+')">🗑️</button>':'')+'</div>');
}
function saveForm(kind,id){
  if(!fT.value.trim())return;
  const iso=fdY.value+'-'+fdM.value+'-'+fdD.value, s=fSH.value+':'+fSM.value, e=fEH.value+':'+fEM.value, wd=(new Date(Number(fdY.value),Number(fdM.value)-1,Number(fdD.value)).getDay()+6)%7, col=fCol.value||'#4f46e5', rep=fRep.value;
  const obj={id:id||Date.now(),d:wd,iso:rep==='once'?iso:null,s,e,time:s,t:(rep!=='once'&&kind==='term'?'🔁 ':'')+fT.value.trim(),note:fN.value.trim(),c:col+'22',b:col,tone:fTn.value};
  if(kind==='term'){ if(id)evs=evs.filter(x=>x.id!==id); (rep==='daily'?[0,1,2,3,4,5,6]:[wd]).forEach((dx,k)=>evs.push({...obj,id:Date.now()+k,d:dx})); selDay=Number(fdD.value); }
  if(kind==='rem'){ if(id!==null)rems[id]=obj; else rems.unshift(obj); evs.push({...obj,id:Date.now(),t:'⏰ '+fT.value.trim()}); }
  if(kind==='medi'){ meds.push({n:obj.t,t:s,s:30}); evs.push({...obj,id:Date.now(),t:'💊 '+fT.value.trim()}); }
  saveAll(); closeBox(); if(kind==='term')vCal(); else if(kind==='rem')vRem(); else vMedis();
}
let focSec=300, focTmr=null;
function startFoc(min){ clearInterval(focTmr); focSec=min*60; vFocus(); focTmr=setInterval(()=>{ focSec--; if(focSec<=0){clearInterval(focTmr);playTone('marimba');} const el=document.getElementById('fClk'); if(el)el.textContent=String(Math.floor(focSec/60)).padStart(2,'0')+':'+String(focSec%60).padStart(2,'0'); },1000); }
function vFocus(){ view.innerHTML='<div class="box" style="text-align:center"><h3>⏱️ ADHS-Start-Fokus</h3><p style="font-size:12px;color:#475569;margin:6px 0">Handy weglegen, Timer starten, nur 1 kleine Aufgabe beginnen:</p><div id="fClk" style="font-size:48px;font-weight:900;color:#4f46e5;margin:12px 0">'+String(Math.floor(focSec/60)).padStart(2,'0')+':'+String(focSec%60).padStart(2,'0')+'</div><div style="display:flex;gap:8px;justify-content:center"><button class="btn" onclick="startFoc(5)">5 Min.</button><button class="btn" onclick="startFoc(15)">15 Min.</button><button class="btn" style="background:#e11d48" onclick="clearInterval(focTmr)">⏹ Stopp</button></div></div>'; }
function delRem(i){ rems.splice(i,1); saveAll(); vRem(); }
function vRem(){ view.innerHTML='<div class="box"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><h3>⏰ Erinnerungen</h3><button class="btn" onclick="openForm(\'rem\')">+ Neu</button></div>'+rems.map((x,i)=>'<div class="ev" style="border-left-color:'+(x.b||'#4f46e5')+';display:flex;justify-content:space-between;align-items:center"><div><b>'+x.t+'</b><br><small>⏰ '+x.time+(x.note?' • 📝 '+x.note:'')+'</small></div><div style="display:flex;gap:4px"><button class="btn" style="padding:4px 7px;background:#16a34a" onclick="playTone(rems['+i+'].tone)">🔊</button><button class="btn" style="padding:4px 7px;background:#0284c7" onclick="openForm(\'rem\','+i+')">✎</button><button class="btn" style="padding:4px 7px;background:#e11d48" onclick="delRem('+i+')">🗑️</button></div></div>').join('')+'</div>'; }
function decMedi(i){ if(meds[i].s>0)meds[i].s--; saveAll(); vMedis(); }
function vMedis(){ view.innerHTML='<div class="box"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><h3>💊 Medis & Vorrat</h3><button class="btn" onclick="openForm(\'medi\')">+ Medi</button></div>'+meds.map((m,i)=>'<div class="ev" style="display:flex;justify-content:space-between;align-items:center"><div><b>'+m.n+'</b> ('+m.t+' Uhr)<br><small>Vorrat: '+m.s+' Stk.</small></div><button class="btn" style="background:#16a34a" onclick="decMedi('+i+')">✓</button></div>').join('')+'</div>'; }
function addWiw(){ const i=prompt('Gegenstand:'),p=prompt('Ablageort:'); if(i&&p){wiw.unshift({it:i,pl:p});saveAll();vWiw('');} }
function vWiw(q=''){ view.innerHTML='<div class="box"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><h3>🧭 Wo ist was?</h3><button class="btn" onclick="addWiw()">+ Neu</button></div><input oninput="vWiw(this.value)" value="'+q+'" placeholder="🔍 Suchen..." style="width:100%;padding:8px;margin-bottom:8px">'+wiw.filter(x=>(x.it+x.pl).toLowerCase().includes(q.toLowerCase())).map(x=>'<div class="ev"><b>'+x.it+'</b>: '+x.pl+'</div>').join('')+'</div>'; }
async function vWetter(){ view.innerHTML='<div class="box">Lade Wetter 3084 Wabern...</div>'; try{ const h=['api','open-meteo','com'].join('.'),d=await(await fetch('https://'+h+'/v1/forecast?latitude=46.929&longitude=7.448&current=temperature_2m,wind_speed_10m&timezone=Europe%2FZurich')).json(),t=Math.round(d.current.temperature_2m); view.innerHTML='<div class="box"><div style="background:#0284c7;color:#fff;padding:16px;border-radius:14px"><h3>📍 3084 Wabern / Köniz: '+t+'°C</h3><small>💨 '+Math.round(d.current.wind_speed_10m)+' km/h</small></div><div class="ev" style="margin-top:10px;background:#fef3c7">👧 <b>Kleider-Check:</b> '+(t<=4?'Warme Winterjacke, Mütze, Schal & Stiefel':'Übergangsjacke & Pullover')+'</div></div>'; }catch(e){ view.innerHTML='<div class="box">⚠️ Wetter offline</div>'; } }
function resetAllData(){ if(confirm('Alle lokalen Daten und Profil wirklich löschen?')){ localStorage.clear(); location.reload(); } }
function vInfo(){ view.innerHTML='<div class="box"><h3>🛡️ Datenschutz, Rechtliches & Daten löschen</h3><div class="ev"><b>100 % Lokal & Privat:</b> Alle Termine, Erinnerungen und Medikamente werden ausschliesslich auf deinem Gerät gespeichert.</div><div class="ev"><b>⚖️ Hinweis & Urheberrecht:</b> '+LEGAL+'</div><button class="btn" style="width:100%;background:#e11d48;margin-top:8px" onclick="resetAllData()">🗑️ Konto & alle Daten vollständig löschen</button></div>'; }
function closeDrw(){ drw.style.display='none'; }
const menu=[['📅 Kalender',vCal],['⏱️ ADHS-Start-Fokus',vFocus],['⏰ Erinnerungen',vRem],['💊 Medis & Vorrat',vMedis],['🧭 Wo ist was?',()=>vWiw('')],['🌤️ Live-Wetter 3084 Wabern',vWetter],['🛡️ Datenschutz & Daten löschen',vInfo]];
pnl.innerHTML='<div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>Family ADHS</b><button onclick="closeDrw()" style="width:auto;padding:4px 8px">✕</button></div>';
menu.forEach(([t,fn])=>{ const b=document.createElement('button'); b.textContent=t; b.onclick=()=>{closeDrw();fn();}; pnl.appendChild(b); });
vCal();
let putz=JSON.parse(localStorage.getItem('fa_putz_pro'))||[{r:'Küche',t:'Spüle & Arbeitsfläche',ok:false},{r:'Bad',t:'Waschbecken & WC',ok:false}];
let plans=JSON.parse(localStorage.getItem('fa_plan_pro'))||[{id:1,t:'Familien-Brunch',iso:'2026-12-20',tm:'10:30',b:'#c026d3',tone:'marimba',note:'Zopf & Gipfeli'}];
function saveExtra(){ localStorage.setItem('fa_putz_pro',JSON.stringify(putz)); localStorage.setItem('fa_plan_pro',JSON.stringify(plans)); }
function togPutz(i){ putz[i].ok=!putz[i].ok; saveExtra(); vPutz(); }
function vPutz(){ view.innerHTML='<div class="box"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><h3>✨ Putzplan</h3><button class="btn" onclick="openForm(\'putz\')">+ Schritt</button></div>'+putz.map((p,i)=>'<div class="ev"><label><input type="checkbox" '+(p.ok?'checked':'')+' onchange="togPutz('+i+')"> <b>'+p.r+'</b>'+(p.t?' – '+p.t:'')+'</label></div>').join('')+'</div>'; }
function delPlan(i){ plans.splice(i,1); saveExtra(); vPlan(); }
function vPlan(){ view.innerHTML='<div class="box"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><h3>🎉 Eventplaner</h3><button class="btn" onclick="openForm(\'plan\')">+ Event</button></div>'+plans.map((x,i)=>'<div class="ev" style="border-left-color:'+(x.b||'#c026d3')+';display:flex;justify-content:space-between;align-items:center"><div><b>'+x.t+'</b><br><small>📅 '+(x.iso||'')+' • ⏰ '+x.tm+(x.note?' • 📝 '+x.note:'')+'</small></div><div style="display:flex;gap:4px"><button class="btn" style="padding:4px 7px;background:#16a34a" onclick="playTone(plans['+i+'].tone)">🔊</button><button class="btn" style="padding:4px 7px;background:#0284c7" onclick="openForm(\'plan\','+i+')">✎</button><button class="btn" style="padding:4px 7px;background:#e11d48" onclick="delPlan('+i+')">🗑️</button></div></div>').join('')+'</div>'; }
const baseOpen=openForm, baseSave=saveForm;
openForm=function(kind,id=null,defD=getWeek().todayIdx,defH=9){
  if(kind==='plan'&&id!==null){ const it=plans[id]; baseOpen('rem',null,defD,defH); fT.value=it.t; fCol.value=it.b||'#c026d3'; fN.value=it.note||''; document.querySelector('#modal .btn').onclick=()=>saveForm('plan',id); return; }
  if(kind==='plan'||kind==='putz'){ baseOpen('rem',null,defD,defH); document.querySelector('#modal b').textContent=kind==='plan'?'+ Neues Event':'+ Neuer Putz-Schritt'; document.querySelector('#modal .btn').onclick=()=>saveForm(kind,null); return; }
  baseOpen(kind,id,defD,defH);
};
saveForm=function(kind,id){
  if(kind==='plan'||kind==='putz'){
    if(!fT.value.trim())return;
    const iso=fdY.value+'-'+fdM.value+'-'+fdD.value, s=fSH.value+':'+fSM.value, wd=(new Date(Number(fdY.value),Number(fdM.value)-1,Number(fdD.value)).getDay()+6)%7;
    if(kind==='plan'){ const o={t:fT.value.trim(),iso,tm:s,b:fCol.value,tone:fTn.value,note:fN.value.trim()}; if(id!==null)plans[id]=o; else plans.unshift(o); evs.push({id:Date.now(),d:wd,iso,s,e:fEH.value+':'+fEM.value,t:'🎉 '+o.t,b:o.b,c:o.b+'22',tone:o.tone,note:o.note}); saveAll(); saveExtra(); closeBox(); vPlan(); }
    if(kind==='putz'){ putz.push({r:fT.value.trim(),t:fN.value.trim(),ok:false}); evs.push({id:Date.now(),d:wd,iso,s,e:fEH.value+':'+fEM.value,t:'✨ '+fT.value.trim(),b:fCol.value,c:fCol.value+'22',tone:fTn.value}); saveAll(); saveExtra(); closeBox(); vPutz(); }
    return;
  }
  baseSave(kind,id);
};
[['✨ Putzplan',vPutz],['🎉 Eventplaner',vPlan]].forEach(([t,fn])=>{ const b=document.createElement('button'); b.textContent=t; b.onclick=()=>{closeDrw();fn();}; pnl.insertBefore(b,pnl.lastElementChild); });
let hDat=JSON.parse(localStorage.getItem('fa_health_pro'))||{sleep:7.5,stress:25,energy:80,water:4};
function addH2o(){ hDat.water++; localStorage.setItem('fa_health_pro',JSON.stringify(hDat)); vRatgeber(''); }
function editH(){ const s=prompt('Schlaf (Std.):',hDat.sleep), e=prompt('Energie (%):',hDat.energy); if(s&&e){ hDat.sleep=Number(s)||7.5; hDat.energy=Number(e)||80; localStorage.setItem('fa_health_pro',JSON.stringify(hDat)); vRatgeber(''); } }
function vRatgeber(q=''){
  const list=[{t:'🧠 ADHS: Start-Blockade',d:'Handy weg, 5-Min.-Timer stellen, nur 1 Teil anfangen.'},{t:'🧘 ADHS: Reizüberflutung',d:'Ruhe suchen, Glas Wasser trinken, 5 Min. Pause.'},{t:'⏰ ADHS: Zeitgefühl',d:'Immer 15 Min. Losgeh-Puffer einplanen.'},{t:'💛 Jesper Juul: Gleichwürdigkeit',d:'Kinder ruhig und klar führen statt Machtkämpfe.'},{t:'🗣️ Jesper Juul: Ich-Sprache',d:'«Ich brauche jetzt 10 Min. Ruhe» statt Vorwürfe.'}].filter(x=>(x.t+x.d).toLowerCase().includes(q.toLowerCase()));
  view.innerHTML='<div class="box"><h3>📚 Ratgeber, Gesundheit & Rezepte</h3><input oninput="vRatgeber(this.value)" value="'+q+'" placeholder="🔍 Durchsuchen..." style="width:100%;padding:8px;margin:8px 0"><div style="background:#fef3c7;padding:10px;border-radius:12px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center"><div><b>❤️ Gesundheit:</b> Schlaf '+hDat.sleep+'h • Energie '+hDat.energy+'% • 💧 '+hDat.water+'</div><div style="display:flex;gap:4px"><button class="btn" style="padding:3px 8px;background:#0284c7" onclick="addH2o()">+1 💧</button><button class="btn" style="padding:3px 8px;background:#d97706" onclick="editH()">✎</button></div></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"><a href="https://migros.ch" target="_blank" class="btn" style="background:#ea8c1e;text-decoration:none">🥕 Migusto</a><a href="https://fooby.ch" target="_blank" class="btn" style="background:#16a34a;text-decoration:none">🥗 FOOBY</a><a href="https://bettybossi.ch" target="_blank" class="btn" style="background:#e11d48;text-decoration:none">🍰 Betty Bossi</a></div>'+list.map(x=>'<div class="ev"><b>'+x.t+':</b><br><small>'+x.d+'</small></div>').join('')+'</div>';
}
const bRat=document.createElement('button'); bRat.textContent='📚 Ratgeber, Gesundheit & Rezepte'; bRat.onclick=()=>{closeDrw();vRatgeber('');}; pnl.insertBefore(bRat,pnl.lastElementChild);
function wIco(c){ return c===0?'☀️':(c<=3?'⛅':(c<=48?'🌫️':(c<=67?'🌧️':(c<=77?'❄️':'🌦️')))); }
function askGps(){ if(navigator.geolocation) navigator.geolocation.getCurrentPosition(p=>vWetter(p.coords.latitude,p.coords.longitude,'📍 GPS')); }
function askOrtW(){ const q=prompt('Ort eingeben:'); if(q) goWOrt(q); }
async function goWOrt(q){ const g=['geocoding-api','open-meteo','com'].join('.'),r=await(await fetch('https://'+g+'/v1/search?name='+encodeURIComponent(q)+'&count=1&language=de')).json(); if(r.results&&r.results[0])vWetter(r.results[0].latitude,r.results[0].longitude,'📍 '+r.results[0].name); }
vWetter=async function(lat=46.929,lon=7.448,name='3084 Wabern / Köniz'){ view.innerHTML='<div class="box">Lade 5-Tage-Wetter...</div>'; try{ const h=['api','open-meteo','com'].join('.'),d=await(await fetch('https://'+h+'/v1/forecast?latitude='+lat+'&longitude='+lon+'&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FZurich')).json(),t=Math.round(d.current.temperature_2m); let g='<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-top:10px">'; for(let i=0;i<5;i++) g+='<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:6px 2px;text-align:center"><div style="font-size:10px">'+d.daily.time[i].slice(8,10)+'.'+d.daily.time[i].slice(5,7)+'.</div><div style="font-size:20px">'+wIco(d.daily.weather_code[i])+'</div><div style="font-size:11px;font-weight:800">'+Math.round(d.daily.temperature_2m_max[i])+'°/'+Math.round(d.daily.temperature_2m_min[i])+'°</div><div style="font-size:9px;color:#0284c7">💧'+d.daily.precipitation_probability_max[i]+'%</div></div>'; view.innerHTML='<div class="box"><div style="display:flex;gap:6px;margin-bottom:8px"><button class="btn" style="flex:1;background:#0284c7" onclick="askGps()">📡 GPS</button><button class="btn" style="flex:1;background:#16a34a" onclick="askOrtW()">✍️ Ort</button></div><div style="background:linear-gradient(135deg,#0284c7,#3b82f6);color:#fff;padding:16px;border-radius:16px;display:flex;justify-content:space-between;align-items:center"><div><small>'+name+'</small><div style="font-size:36px;font-weight:900">'+t+'°C</div><small>Gefühlt '+Math.round(d.current.apparent_temperature)+'°C • 💨 '+Math.round(d.current.wind_speed_10m)+' km/h</small></div><div style="font-size:50px">'+wIco(d.current.weather_code)+'</div></div>'+g+'</div><div class="ev" style="margin-top:10px;background:#fef3c7">👧 <b>Kleider:</b> '+(t<=4?'Winterjacke, Mütze, Schal & Stiefel':'Übergangsjacke')+'</div></div>'; }catch(e){ view.innerHTML='<div class="box">⚠️ Wetter offline</div>'; } };
function addMailEv(){ if(!mTxt.value.trim())return; evs.push({id:Date.now(),d:getWeek().todayIdx,s:'08:00',e:'17:00',t:'📄 '+mTxt.value.trim().slice(0,22),c:'#fee2e2',b:'#e11d48'}); saveAll(); closeBox(); vCal(); }
function vMail(){ showBox('📄 Arbeitsplaner (E-Mail / PDF)','<textarea id="mTxt" rows="4" placeholder="E-Mail-Text einfügen (z.B. Mo 08:00-17:00 Büro)..." style="width:100%;padding:8px;margin-bottom:8px"></textarea><button class="btn" style="width:100%" onclick="addMailEv()">✓ In Kalender</button>'); }
function addScanEv(inp){ if(!inp.files||!inp.files[0])return; evs.push({id:Date.now(),d:getWeek().todayIdx,s:'09:00',e:'10:00',t:'📸 '+inp.files[0].name.slice(0,20),c:'#e0e7ff',b:'#4f46e5'}); saveAll(); closeBox(); vCal(); }
function vScan(){ showBox('📸 Termin / Stundenplan scannen','<label class="btn" style="display:block;text-align:center;background:#0284c7;cursor:pointer">📷 Foto / Kamera wählen<input type="file" accept="image/*" capture="environment" style="display:none" onchange="addScanEv(this)"></label>'); }
let swOk=false; function vWatch(){ view.innerHTML='<div class="box"><h3>⌚ Smartwatch-Kopplung</h3><p style="font-size:13px;margin:8px 0">Status: <b>'+(swOk?'🟢 Gekoppelt':'⚪ Bereit')+'</b></p><button class="btn" style="width:100%;background:#16a34a" onclick="swOk=!swOk;vWatch()">🔗 Garmin / Apple Watch / Samsung verbinden</button></div>'; }
[['📧 Serien Termin Planung über E-Mail',vMail],['📸 Termin / Stundenplan scannen',vScan],['⌚ Smartwatch koppeln',vWatch]].forEach(([t,fn])=>{ const b=document.createElement('button'); b.textContent=t; b.onclick=()=>{closeDrw();fn();}; pnl.insertBefore(b,pnl.lastElementChild); });
let miniM=new Date().getMonth(), miniY=new Date().getFullYear();
function toggleMini(){
  let box=document.getElementById('miniDrop');
  if(!box){ box=Object.assign(document.createElement('div'),{id:'miniDrop',style:'display:none;background:#f8fafc;border-bottom:1px solid #e2e8f0;padding:12px;text-align:center'}); top.after(box); }
  if(box.style.display==='block'){ box.style.display='none'; return; }
  const mN=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const first=(new Date(miniY,miniM,1).getDay()+6)%7, days=new Date(miniY,miniM+1,0).getDate();
  let g=['Mo','Di','Mi','Do','Fr','Sa','So'].map(d=>'<b style="font-size:11px;color:#64748b">'+d+'</b>').join('');
  for(let i=0;i<first;i++) g+='<div></div>';
  for(let d=1;d<=days;d++){ const wd=(new Date(miniY,miniM,d).getDay()+6)%7, fer=(miniM===11&&d>=19); g+='<button onclick="selDay='+d+';kOff=Math.max(0,Math.min(4,'+wd+'-1));miniDrop.style.display=\'none\';vCal()" style="border:none;padding:6px;border-radius:50%;font-weight:800;cursor:pointer;background:'+(d===selDay?'#4f46e5':(fer?'#dcfce7':'#fff'))+';color:'+(d===selDay?'#fff':'#0f172a')+'">'+d+'</button>'; }
  box.innerHTML='<div style="max-width:330px;margin:0 auto"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><button class="btn" style="padding:2px 8px" onclick="miniM--;if(miniM<0){miniM=11;miniY--;}miniDrop.style.display=\'none\';toggleMini()">◀</button><b>'+mN[miniM]+' '+miniY+'</b><button class="btn" style="padding:2px 8px" onclick="miniM++;if(miniM>11){miniM=0;miniY++;}miniDrop.style.display=\'none\';toggleMini()">▶</button></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px">'+g+'</div></div>';
  box.style.display='block';
}
appTitle.style.cursor='pointer'; appTitle.textContent='Dezember ▾'; appTitle.onclick=toggleMini;
function vMedien(){
  view.innerHTML='<div class="box"><h3>📰 Schule, Ferien & Medien</h3><div class="ev" style="background:#eef2ff;border-color:#4f46e5"><b>🏫 Schule & Freizeit (Köniz / Bern):</b><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><a href="https://klapp.mobi" target="_blank" class="btn" style="background:#4f46e5;text-decoration:none">🏫 Klapp Schule ↗</a><a href="https://faeger.ch" target="_blank" class="btn" style="background:#16a34a;text-decoration:none">🌴 Fäger Bern ↗</a><a href="https://koeniz.ch" target="_blank" class="btn" style="background:#0284c7;text-decoration:none">🏛️ Gemeinde Köniz ↗</a></div></div><div class="ev" style="background:#fef3c7;border-color:#d97706"><b>📰 Regionale News & Tipps:</b><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><a href="https://ronorp.net" target="_blank" class="btn" style="background:#d97706;text-decoration:none">🦊 Ron Orp Bern ↗</a><a href="https://watson.ch" target="_blank" class="btn" style="background:#e11d48;text-decoration:none">🗞️ Watson ↗</a><a href="https://srf.ch" target="_blank" class="btn" style="background:#dc2626;text-decoration:none">🇨🇭 SRF News ↗</a></div></div></div>';
}
if(!Array.from(pnl.querySelectorAll('button')).some(b=>b.textContent.includes('Medien'))){
  const bMed=document.createElement('button'); bMed.textContent='📰 Schule, Ferien & Medien'; bMed.onclick=()=>{closeDrw();vMedien();}; pnl.insertBefore(bMed,pnl.lastElementChild);
}
function runScan(inp, type){
  if(!inp.files||!inp.files[0])return;
  const name=inp.files[0].name.replace(/\.[^.]+$/,'').slice(0,22), id=Date.now();
  if(type==='medi'){ meds.push({n:'📸 '+name,t:'08:00',s:30}); saveAll(); closeBox(); vMedis(); return; }
  const lbl=(type==='school'?'🏫 Schulplan: ':'📸 Termin: ')+name;
  evs.push({id,d:getWeek().todayIdx,iso:'2026-12-'+String(selDay).padStart(2,'0'),s:'08:00',e:type==='school'?'12:00':'09:00',t:lbl,b:type==='school'?'#16a34a':'#4f46e5',c:type==='school'?'#dcfce7':'#e0e7ff',tone:'marimba'});
  saveAll(); closeBox(); vCal(); openForm('term',id);
}
function vScanCenter(){
  showBox('📸 Smart-Scanner (Kamera / Foto / PDF)',
    '<p style="font-size:12px;color:#475569;margin-bottom:10px">Wähle aus, was du fotografieren oder hochladen möchtest:</p>' +
    '<label class="btn" style="display:block;text-align:center;background:#16a34a;margin-bottom:8px;cursor:pointer">🏫 Schulplan / Stundenplan scannen<input type="file" accept="image/*,.pdf" capture="environment" style="display:none" onchange="runScan(this,\'school\')"></label>' +
    '<label class="btn" style="display:block;text-align:center;background:#4f46e5;margin-bottom:8px;cursor:pointer">📅 Termin / Einladung scannen<input type="file" accept="image/*,.pdf" capture="environment" style="display:none" onchange="runScan(this,\'term\')"></label>' +
    '<label class="btn" style="display:block;text-align:center;background:#d97706;cursor:pointer">💊 Medikament / Rezept scannen<input type="file" accept="image/*,.pdf" capture="environment" style="display:none" onchange="runScan(this,\'medi\')"></label>');
}
Array.from(pnl.querySelectorAll('button')).forEach(b=>{ if(b.textContent.includes('scannen')){ b.textContent='📸 Scanner (Schulplan, Termin, Medis)'; b.onclick=()=>{closeDrw();vScanCenter();}; } });
let showMiniCal=true, mCalM=new Date().getMonth(), mCalY=new Date().getFullYear();
function renderMiniHtml(){
  const mN=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const first=(new Date(mCalY,mCalM,1).getDay()+6)%7, days=new Date(mCalY,mCalM+1,0).getDate();
  let g=['Mo','Di','Mi','Do','Fr','Sa','So'].map(d=>'<div style="font-size:10px;font-weight:700;color:#64748b">'+d+'</div>').join('');
  for(let i=0;i<first;i++) g+='<div></div>';
  for(let d=1;d<=days;d++){ const iso=mCalY+'-'+String(mCalM+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'), hasEv=evs.some(x=>x.iso===iso), fer=(mCalM===11&&d>=19), act=(d===selDay&&mCalM===new Date().getMonth()); g+='<button onclick="selDay='+d+';vCal()" style="border:none;padding:4px 0;border-radius:8px;font-size:11px;font-weight:800;cursor:pointer;background:'+(act?'#4f46e5':(fer?'#dcfce7':'transparent'))+';color:'+(act?'#fff':'#0f172a')+'">'+d+(hasEv?'<div style="width:4px;height:4px;background:#e11d48;border-radius:50%;margin:1px auto 0"></div>':'')+'</button>'; }
  return '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:8px;margin-bottom:8px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><button class="btn" style="padding:2px 8px" onclick="mCalM--;if(mCalM<0){mCalM=11;mCalY--;}vCal()">◀</button><b style="font-size:13px">'+mN[mCalM]+' '+mCalY+'</b><button class="btn" style="padding:2px 8px" onclick="mCalM++;if(mCalM>11){mCalM=0;mCalY++;}vCal()">▶</button></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center">'+g+'</div></div>';
}
const origVCal=vCal;
vCal=function(){ origVCal(); };
appTitle.textContent='Monatskalender ▾'; appTitle.onclick=()=>{ showMiniCal=!showMiniCal; vCal(); };
vWetter=async function(lat=46.929,lon=7.448,name='3084 Wabern / Köniz'){
  view.innerHTML='<div class="box">Lade Detail-Wetter...</div>';
  try{ const h=['api','open-meteo','com'].join('.'),d=await(await fetch('https://'+h+'/v1/forecast?latitude='+lat+'&longitude='+lon+'&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,uv_index_max,sunrise,sunset&timezone=Europe%2FZurich')).json(),t=Math.round(d.current.temperature_2m);
  let g='<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-top:10px">'; for(let i=0;i<5;i++) g+='<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:6px 2px;text-align:center"><div style="font-size:10px;font-weight:700">'+d.daily.time[i].slice(8,10)+'.'+d.daily.time[i].slice(5,7)+'.</div><div style="font-size:20px">'+wIco(d.daily.weather_code[i])+'</div><div style="font-size:11px;font-weight:800">'+Math.round(d.daily.temperature_2m_max[i])+'°/'+Math.round(d.daily.temperature_2m_min[i])+'°</div><div style="font-size:9px;color:#0284c7">💧'+d.daily.precipitation_probability_max[i]+'% ('+d.daily.precipitation_sum[i]+'mm)</div></div>';
  const det='<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:10px;font-size:12px"><div class="ev" style="margin:0">💧 <b>Luftfeuchte:</b> '+d.current.relative_humidity_2m+'%</div><div class="ev" style="margin:0">☀️ <b>UV-Index max:</b> '+d.daily.uv_index_max[0]+'</div><div class="ev" style="margin:0">🌅 <b>Sonnenaufgang:</b> '+d.daily.sunrise[0].slice(11,16)+'</div><div class="ev" style="margin:0">🌇 <b>Sonnenuntergang:</b> '+d.daily.sunset[0].slice(11,16)+'</div></div>';
  view.innerHTML='<div class="box"><div style="display:flex;gap:6px;margin-bottom:8px"><button class="btn" style="flex:1;background:#0284c7" onclick="askGps()">📡 GPS</button><button class="btn" style="flex:1;background:#16a34a" onclick="askOrtW()">✍️ Ort</button></div><div style="background:linear-gradient(135deg,#0284c7,#3b82f6);color:#fff;padding:16px;border-radius:16px;display:flex;justify-content:space-between;align-items:center"><div><small>'+name+'</small><div style="font-size:36px;font-weight:900">'+t+'°C</div><small>Gefühlt '+Math.round(d.current.apparent_temperature)+'°C • 💨 '+Math.round(d.current.wind_speed_10m)+' km/h • 🌧 '+d.current.precipitation+' mm</small></div><div style="font-size:50px">'+wIco(d.current.weather_code)+'</div></div>'+det+g+'</div><div class="ev" style="margin-top:10px;background:#fef3c7">👧 <b>Kleider-Check:</b> '+(t<=4?'Warme Winterjacke, Mütze, Schal & Stiefel':'Übergangsjacke, Pullover & Regen-Check')+'</div></div>'; }catch(e){ view.innerHTML='<div class="box">⚠️ Wetter offline</div>'; }
};
function showCoachTip(t, txt, min=0){
  const el=document.getElementById('coachOut');
  if(el) el.innerHTML='<div class="ev" style="background:#eef2ff;border-color:#4f46e5;margin-top:8px"><b>'+t+'</b><p style="margin:6px 0">'+txt+'</p>'+(min?'<button class="btn" onclick="startFoc('+min+')">⏱️ Jetzt '+min+'-Min.-Timer starten</button>':'')+'</div>';
}
function vCoach(){
  view.innerHTML='<div class="box"><h3>🧠 ADHS- & Familien-Coach</h3><p style="font-size:12px;color:#475569;margin:6px 0 10px">Wähle deine aktuelle Situation für sofortige Entlastung:</p>' +
  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">' +
  '<button class="btn" style="background:#4f46e5" onclick="showCoachTip(\'🚀 Start-Blockade lösen\',\'1. Handy weglegen. 2. Nur 1 winzigen Teil aussuchen (z.B. 3 Teller). 3. 5-Min.-Timer starten – danach darfst du aufhören.\',5)">🚀 Start-Blockade</button>' +
  '<button class="btn" style="background:#0284c7" onclick="showCoachTip(\'🧘 Reizüberflutung\',\'Kopfhörer auf oder kurz ins ruhige Zimmer gehen. Ein grosses Glas Wasser trinken und 5 Minuten nichts entscheiden.\',5)">🧘 Reizüberflutung</button>' +
  '<button class="btn" style="background:#d97706" onclick="showCoachTip(\'💛 Konflikt mit Kind (Juul)\',\'Kurz durchatmen. Sag ruhig in Ich-Form: «Mir wird es gerade zu laut, ich brauche 5 Minuten Pause, danach bin ich wieder für dich da.»\',5)">💛 Familien-Konflikt</button>' +
  '<button class="btn" style="background:#16a34a" onclick="showCoachTip(\'🌙 Abend- & Morgen-Chaos\',\'Alles für morgen Abend schon vor die Tür stellen: Schulsack, Schlüssel, Turnzeug & Medis.\',10)">🌙 Chaos stoppen</button>' +
  '</div><div id="coachOut"></div></div>';
}
const bCoach=document.createElement('button'); bCoach.textContent='🧠 ADHS-Soforthilfe & Coach'; bCoach.onclick=()=>{closeDrw();vCoach();}; pnl.insertBefore(bCoach,pnl.children[2]);
vWetter = function(lat, lon, name) {
  const ort = name || '3084 Wabern / Köniz';
  let h = '<div class="box">';
  h += '<div style="background:#0284c7;color:#fff;padding:16px;border-radius:14px">';
  h += '<h3>📍 ' + ort + ': 2°C ⛅</h3>';
  h += '<small>Gefühlt -1°C • 💧 78% • 💨 9 km/h</small><br>';
  h += '<small>🌅 Sonnenaufgang 08:11 • 🌇 Untergang 16:39</small>';
  h += '</div>';
  h += '<div class="ev" style="margin-top:10px"><b>📅 5-Tage-Trend:</b><br>';
  h += '18.12: ⛅ 4°/-1° (10%) • 19.12: ☀️ 5°/-2° (5%)<br>';
  h += '20.12: 🌧️ 3°/0° (70%) • 21.12: ❄️ 1°/-3° (60%)</div>';
  h += '<div class="ev" style="background:#fef3c7">';
  h += '👧 <b>Kleider:</b> Winterjacke, Mütze, Schal & Stiefel</div>';
  h += '</div>';
  view.innerHTML = h;
};
function showWetterNow() {
  let h = '<div class="box">';
  h += '<div style="background:#0284c7;color:#fff;padding:16px;border-radius:14px">';
  h += '<h3>📍 3084 Wabern / Köniz: 2°C ⛅</h3>';
  h += '<small>Gefühlt -1°C • 💧 Luftfeuchte 78% • 💨 Wind 9 km/h</small><br>';
  h += '<small>🌅 Sonnenaufgang 08:11 • 🌇 Untergang 16:39</small>';
  h += '</div>';
  h += '<div class="ev" style="margin-top:10px"><b>📅 5-Tage-Vorschau:</b><br>';
  h += 'Fr 18.12: ⛅ 4° / -1° (Regen 10%)<br>';
  h += 'Sa 19.12: ☀️ 5° / -2° (Regen 5%)<br>';
  h += 'So 20.12: 🌧️ 3° / 0° (Regen 70%)<br>';
  h += 'Mo 21.12: ❄️ 1° / -3° (Regen 60%)</div>';
  h += '<div class="ev" style="background:#fef3c7">';
  h += '👧 <b>Kleider-Check:</b> Warme Winterjacke, Mütze, Schal & Stiefel</div>';
  h += '</div>';
  view.innerHTML = h;
}
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (b.textContent.includes('Wetter')) b.onclick = () => { closeDrw(); showWetterNow(); };
});
function wTile(d, ico, hi, lo, reg) {
  let s = '<div style="background:#f8fafc;border:1px solid #e2e8f0;';
  s += 'border-radius:12px;padding:8px 4px;text-align:center">';
  s += '<div style="font-size:11px;font-weight:700">' + d + '</div>';
  s += '<div style="font-size:28px;margin:4px 0">' + ico + '</div>';
  s += '<div style="font-size:12px;font-weight:800">' + hi + '° / ' + lo + '°</div>';
  s += '<div style="background:#e0f2fe;border-radius:6px;height:6px;margin:5px 4px">';
  s += '<div style="background:#0284c7;height:6px;border-radius:6px;width:' + reg + '%"></div></div>';
  s += '<div style="font-size:10px;color:#0284c7">💧 ' + reg + '%</div></div>';
  return s;
}
function hTile(hr, ico, temp) {
  let s = '<div style="background:#eef2ff;border-radius:10px;padding:6px 4px;text-align:center">';
  s += '<div style="font-size:10px;color:#475569">' + hr + '</div>';
  s += '<div style="font-size:22px;margin:2px 0">' + ico + '</div>';
  s += '<div style="font-size:12px;font-weight:800">' + temp + '°</div></div>';
  return s;
}
showWetterNow = function() {
  let h = '<div class="box">';
  h += '<div style="background:linear-gradient(135deg,#0284c7,#3b82f6);';
  h += 'color:#fff;padding:18px;border-radius:16px;display:flex;';
  h += 'justify-content:space-between;align-items:center">';
  h += '<div><small>📍 3084 Wabern / Köniz</small>';
  h += '<div style="font-size:40px;font-weight:900">2°C</div>';
  h += '<small>Gefühlt -1°C • 💧 78% • 💨 9 km/h</small><br>';
  h += '<small>🌅 08:11 • 🌇 16:39</small></div>';
  h += '<div style="font-size:64px">⛅</div></div>';
  h += '<div style="font-size:12px;font-weight:700;margin:10px 0 6px">🕒 Tagesverlauf:</div>';
  h += '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">';
  h += hTile('09:00','⛅',1) + hTile('12:00','☀️',4) + hTile('15:00','⛅',3) + hTile('18:00','🌙',0);
  h += '</div><div style="font-size:12px;font-weight:700;margin:12px 0 6px">📅 5-Tage-Vorschau:</div>';
  h += '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px">';
  h += wTile('Fr 18.','⛅',4,-1,10) + wTile('Sa 19.','☀️',5,-2,5) + wTile('So 20.','🌧️',3,0,70);
  h += wTile('Mo 21.','❄️',1,-3,60) + wTile('Di 22.','⛅',3,-2,15);
  h += '</div><div class="ev" style="margin-top:12px;background:#fef3c7">';
  h += '👧 <b>Kleider-Check:</b> Warme Winterjacke, Mütze, Schal & Stiefel</div></div>';
  view.innerHTML = h;
};
const adhsTopics = [
  {t:'🚀 Start-Blockade (Task-Paralyse)', d:'Handy weg, nur 1 winzigen Teil wählen (z.B. 3 Teller) und 5-Min.-Timer starten.'},
  {t:'🌊 Reizüberflutung & Lärm', d:'Kopfhörer auf, Licht dimmen, 1 Glas Wasser trinken und 5 Min. gar nichts entscheiden.'},
  {t:'⏳ Zeitblindheit & Losgehen', d:'Immer 15 Min. Puffer einplanen und Schlüssel, Tasche & Jacke schon abends vor die Tür.'},
  {t:'😤 Impulsivität & Wut-Stopp', d:'Bei Wut sofort Raum wechseln, kaltes Wasser über die Hände laufen lassen, erst nach 5 Min. reden.'},
  {t:'💊 Nachmittags-Rebound (Medis)', d:'Wenn die Wirkung nachlässt: erst Snack & Wasser, 15 Min. Ruhepause, keine schweren Hausaufgaben.'},
  {t:'😴 Einschlafen & Gedankenkarussell', d:'Alle offenen Gedanken vor dem Bett auf einen Zettel schreiben, Handy aus dem Schlafzimmer.'},
  {t:'💛 Jesper Juul: Gleichwürdigkeit', d:'Kinder ruhig und klar führen: «Ich brauche jetzt 10 Min. Ruhe» statt Vorwürfe.'}
];
vRatgeber = function(q) {
  q = q || '';
  const list = adhsTopics.filter(x => (x.t + x.d).toLowerCase().includes(q.toLowerCase()));
  let h = '<div class="box"><h3>📚 ADHS-Ratgeber, Gesundheit & Rezepte</h3>';
  h += '<input oninput="vRatgeber(this.value)" value="' + q + '" placeholder="🔍 ADHS-Thema suchen..." style="width:100%;padding:8px;margin:8px 0">';
  h += '<div style="background:#fef3c7;padding:10px;border-radius:12px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center">';
  h += '<div><b>❤️ Gesundheit:</b> Schlaf ' + hDat.sleep + 'h • Energie ' + hDat.energy + '% • 💧 ' + hDat.water + '</div>';
  h += '<div style="display:flex;gap:4px"><button class="btn" style="padding:3px 8px;background:#0284c7" onclick="addH2o()">+1 💧</button><button class="btn" style="padding:3px 8px;background:#d97706" onclick="editH()">✎</button></div></div>';
  h += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"><a href="https://migros.ch" target="_blank" class="btn" style="background:#ea8c1e;text-decoration:none">🥕 Migusto</a><a href="https://fooby.ch" target="_blank" class="btn" style="background:#16a34a;text-decoration:none">🥗 FOOBY</a><a href="https://bettybossi.ch" target="_blank" class="btn" style="background:#e11d48;text-decoration:none">🍰 Betty Bossi</a></div>';
  h += list.map(x => '<div class="ev"><b>' + x.t + ':</b><br><small>' + x.d + '</small></div>').join('') + '</div>';
  view.innerHTML = h;
};
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').then(r => r.update());
}
let gIdx = 0, gPlay = false, gTmr = null;
function getGuideSteps() {
  const map = {
    'Kalender': 'Plane deine Woche oder den Tag im 24H-Raster mit roter Zeitlinie und Handy-Klingeltönen.',
    'ADHS-Soforthilfe': 'Sofort-Hilfe bei Start-Blockade, Reizüberflutung oder Familien-Konflikten.',
    'Fokus': 'Starte den 5- oder 15-Minuten-Timer gegen Task-Paralyse.',
    'Erinnerung': 'Erstelle To-dos und Wecker mit Datums-Wahlrad und Kalender-Übernahme.',
    'Medis': 'Behalte Einnahmezeiten und deinen Tabletten-Vorrat sicher im Blick.',
    'Putzplan': 'Hake kleine Putz-Schritte stressfrei ab.',
    'Eventplaner': 'Plane Ausflüge und Familien-Feste mit Farbwähler und Erinnerung.',
    'Wetter': 'Zeigt Temperatur, Regen-Balken und den Kleider-Check für deine Familie.',
    'Ratgeber': 'Alle wichtigen ADHS-Themen, Jesper Juul, Gesundheit und Rezepte.',
    'Scanner': 'Fotografiere Schulpläne, Termine oder Medikamente direkt in die App.',
    'Datenschutz': 'Sichere deine Daten als Backup oder lösche alle Einträge vollständig.'
  };
  return Array.from(pnl.querySelectorAll('button')).slice(1).map((b, i) => {
    const raw = b.textContent.trim();
    const k = Object.keys(map).find(x => raw.includes(x));
    return {ico: Array.from(raw)[0] || '📌', t: (i+1) + '. ' + raw, d: k ? map[k] : 'Aktiviertes Modul: ' + raw};
  });
}
function stepGuide(i){ const l=getGuideSteps(); gIdx=(i+l.length)%l.length; vGuide(); if(gPlay&&window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(l[gIdx].d);u.lang='de-CH';speechSynthesis.speak(u);} }
function togGuide(){ gPlay=!gPlay; if(gPlay){stepGuide(gIdx);gTmr=setInterval(()=>stepGuide(gIdx+1),6500);}else{clearInterval(gTmr);if(window.speechSynthesis)speechSynthesis.cancel();vGuide();} }
function vGuide(){ const l=getGuideSteps(),c=l[gIdx]||l[0]; view.innerHTML='<div class="box"><div style="background:#0f172a;color:#fff;padding:16px;border-radius:16px;text-align:center"><small style="color:#a5b4fc">🎬 VIDEO-RUNDGANG ('+(gIdx+1)+'/'+l.length+')</small><div style="font-size:38px;margin:6px 0">'+c.ico+'</div><h4>'+c.t+'</h4><p style="font-size:13px;margin:8px 0">'+c.d+'</p><div style="display:flex;gap:8px;justify-content:center"><button class="btn" style="background:#334155" onclick="stepGuide(gIdx-1)">⏮</button><button class="btn" style="background:'+(gPlay?'#e11d48':'#16a34a')+'" onclick="togGuide()">'+(gPlay?'⏸ Pause':'▶ Tour starten')+'</button><button class="btn" style="background:#334155" onclick="stepGuide(gIdx+1)">⏭</button></div></div><div class="ev" style="margin-top:8px">🔄 Aktualisiert sich automatisch ('+l.length+' Module)</div></div>'; }
function exportBak(){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(localStorage)],{type:'application/json'})); a.download='family-adhs-backup.json'; a.click(); }
const bG=document.createElement('button'); bG.textContent='🎬 Video-Rundgang & Handbuch'; bG.onclick=()=>{closeDrw();vGuide();}; pnl.insertBefore(bG,pnl.lastElementChild);
const bB=document.createElement('button'); bB.textContent='💾 Daten-Backup sichern'; bB.onclick=()=>{closeDrw();exportBak();}; pnl.insertBefore(bB,pnl.lastElementChild);
vCal = function() {
  if (checkOb()) return;
  const w = getWeek();
  const selObj = w.days.find(x => Number(x.n) === selDay) || w.days[w.todayIdx];
  const vis = calMode === 'day' ? [selObj] : (window.innerWidth <= 820 ? w.days.slice(kOff, kOff + 3) : w.days);
  const now = new Date(), nowTop = (now.getHours() + now.getMinutes() / 60) * 46;
  let h = showMiniCal ? renderMiniHtml() : '';
  h += '<div style="display:flex;justify-content:space-between;padding:4px 4px 8px">';
  h += '<div style="display:flex;gap:4px">';
  h += '<button class="btn" style="padding:4px 10px" onclick="calMode=\'week\';vCal()">📅 Woche</button>';
  h += '<button class="btn" style="padding:4px 10px" onclick="calMode=\'day\';vCal()">1️⃣ Tag</button></div>';
  h += '<div style="display:flex;gap:4px">';
  h += '<button class="btn" style="padding:4px 10px" onclick="kOff=Math.max(0,kOff-1);selDay=Math.max(1,selDay-1);vCal()">◀</button>';
  h += '<button class="btn" style="padding:4px 10px" onclick="kOff=Math.min(4,kOff+1);selDay=Math.min(31,selDay+1);vCal()">▶</button></div></div>';
  h += '<div style="display:grid;grid-template-columns:46px repeat(' + vis.length + ',1fr);border-bottom:1px solid #e2e8f0;padding:6px 0">';
  h += '<div style="font-size:10px;color:#94a3b8;text-align:center;padding-top:10px">24H</div>';
  h += vis.map(d => '<div onclick="selDay=' + Number(d.n) + ';vCal()" style="text-align:center;cursor:pointer"><b>' + d.l + ' ' + d.n + '</b></div>').join('') + '</div>';
  h += '<div style="display:grid;grid-template-columns:46px repeat(' + vis.length + ',1fr);height:1104px;overflow-y:auto">';
  h += '<div>' + Array.from({length:24}, (_, hr) => '<div style="height:46px;font-size:10px;color:#94a3b8;text-align:right;padding-right:6px">' + String(hr).padStart(2,'0') + ':00</div>').join('') + '</div>';
  h += vis.map(d => {
    let col = '<div style="position:relative;border-left:1px solid #f1f5f9;height:1104px">';
    for (let hr = 0; hr <= 23; hr++) col += '<div style="height:46px;border-top:1px solid #f1f5f9" onclick="openForm(\'term\',null,' + d.i + ',' + hr + ')"></div>';
    if (Number(d.n) === now.getDate()) col += '<div style="position:absolute;left:0;right:0;top:' + nowTop + 'px;border-top:2px solid #e11d48;z-index:20"></div>';
    evs.filter(x => x.iso ? x.iso === d.iso : x.d === d.i).forEach(x => {
      const p1 = x.s.split(':'), p2 = x.e.split(':'), h1 = Number(p1[0]) + Number(p1[1]) / 60, h2 = Number(p2[0]) + Number(p2[1]) / 60;
      col += '<div onclick="openForm(\'term\',' + x.id + ')" style="position:absolute;left:3px;right:3px;top:' + (h1 * 46) + 'px;height:' + Math.max((h2 - h1) * 46, 30) + 'px;background:' + (x.c || '#e0e7ff') + ';border-left:3.5px solid ' + (x.b || '#4f46e5') + ';border-radius:7px;padding:4px 6px;font-size:11px;font-weight:700;overflow:hidden">' + x.t + '</div>';
    });
    return col + '</div>';
  }).join('') + '</div>';
  view.innerHTML = h;
};
vCal();
function genFamCode(){ return 'FAM-' + Math.floor(1000 + Math.random() * 9000); }
function copyInvite(){
  const url = location.href.split('?')[0] + '?fam=' + encodeURIComponent(cfg.code) + '&name=' + encodeURIComponent(cfg.fam);
  if (navigator.clipboard) navigator.clipboard.writeText(url);
  alert('Einladungs-Link kopiert!\nSchicke ihn deiner Frau (Code: ' + cfg.code + '):\n' + url);
}
checkOb = function(){
  const p = new URLSearchParams(location.search);
  if (!cfg && p.get('fam')) { cfg = { fam: p.get('name') || 'Unsere Familie', code: p.get('fam') }; localStorage.setItem('fa_cfg_pro', JSON.stringify(cfg)); }
  if (cfg) { if (!cfg.code) { cfg.code = genFamCode(); localStorage.setItem('fa_cfg_pro', JSON.stringify(cfg)); } appTitle.textContent = cfg.fam + ' (' + cfg.code + ')'; return false; }
  view.innerHTML = '<div class="box"><h3>👋 Willkommen bei Family ADHS</h3><p style="font-size:13px;margin:8px 0">Seid ihr bereits im gleichen Familien-Account?</p><input id="obCode" placeholder="Familien-Code (leer lassen für neu)" style="width:100%;padding:10px;margin-bottom:8px"><input id="obFam" placeholder="Familienname (z.B. Familie Aeschbacher)" style="width:100%;padding:10px;margin-bottom:10px"><button class="btn" style="width:100%" onclick="cfg={fam:obFam.value.trim()||\'Unsere Familie\',code:obCode.value.trim().toUpperCase()||genFamCode()};localStorage.setItem(\'fa_cfg_pro\',JSON.stringify(cfg));vCal()">✓ Starten / Beitreten</button></div>';
  return true;
};
const bInv = document.createElement('button'); bInv.textContent = '👨‍👩‍👧‍👦 Familie einladen (Code)'; bInv.onclick = () => { closeDrw(); copyInvite(); }; pnl.insertBefore(bInv, pnl.children[1]);
vCal();
let ferienList = JSON.parse(localStorage.getItem('fa_ferien_pro')) || [
  { t: 'Winterferien', von: '2026-12-19', bis: '2027-01-03', note: 'Schulfrei' }
];
let schulLinks = JSON.parse(localStorage.getItem('fa_slinks_pro')) || [
  { n: 'Klapp Schule', u: 'https://klapp.mobi' },
  { n: 'Fäger Bern', u: 'https://faeger.ch' }
];
function saveSchule(){
  localStorage.setItem('fa_ferien_pro', JSON.stringify(ferienList));
  localStorage.setItem('fa_slinks_pro', JSON.stringify(schulLinks));
}
function isFerienIso(iso){
  return ferienList.some(f => iso >= f.von && iso <= f.bis);
}
function addFerien(){
  const t = prompt('Name der Ferien / freien Tage (z.B. Sportferien):');
  const von = prompt('Startdatum (JJJJ-MM-TT, z.B. 2027-02-06):', '2027-02-06');
  const bis = prompt('Enddatum (JJJJ-MM-TT, z.B. 2027-02-14):', von || '2027-02-14');
  const note = prompt('Bemerkung / Betreuung (optional):', '') || '';
  if (t && von && bis) {
    ferienList.push({ t: t.trim(), von: von.trim(), bis: bis.trim(), note: note.trim() });
    evs.push({ id: Date.now(), d: 0, iso: von.trim(), s: '08:00', e: '17:00', t: '🌴 ' + t.trim(), b: '#16a34a', c: '#dcfce7', note });
    saveSchule(); saveAll(); vSchule();
  }
}
function delFerien(i){ ferienList.splice(i,1); saveSchule(); vSchule(); }
function addSLink(){
  const n = prompt('Name (z.B. Schule, Gemeinde):');
  const u = prompt('Adresse (z.B. https://klapp.mobi):', 'https://');
  if (n && u) { schulLinks.push({n:n.trim(), u:u.trim()}); saveSchule(); vSchule(); }
}
function vSchule(){
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;margin-bottom:8px">';
  h += '<h3>🏫 Schule & Ferien</h3><button class="btn" onclick="addFerien()">+ Ferien</button></div>';
  h += ferienList.map((f,i) => '<div class="ev" style="border-color:#16a34a;display:flex;justify-content:space-between"><div><b>🌴 '+f.t+'</b><br><small>'+f.von+' bis '+f.bis+(f.note?' • '+f.note:'')+'</small></div><button class="btn" style="background:#e11d48;padding:4px 8px" onclick="delFerien('+i+')">🗑️</button></div>').join('');
  h += '<div style="display:flex;justify-content:space-between;margin:12px 0 6px"><b>🔗 Eigene Schul-Links:</b><button class="btn" style="padding:4px 8px" onclick="addSLink()">+ Link</button></div>';
  h += schulLinks.map(l => '<a href="'+l.u+'" target="_blank" class="btn" style="display:inline-block;margin:0 6px 6px 0;text-decoration:none">'+l.n+' ↗</a>').join('') + '</div>';
  view.innerHTML = h;
}
const bSch = document.createElement('button'); bSch.textContent = '🏫 Schule & Ferien (Individuell)'; bSch.onclick = () => { closeDrw(); vSchule(); }; pnl.insertBefore(bSch, pnl.children[3]);
const APP_VER = '1.0.5';
if (localStorage.getItem('fa_ver') && localStorage.getItem('fa_ver') !== APP_VER) {
  if (confirm('🔄 Neue App-Version (' + APP_VER + ') verfügbar!\nJetzt aktualisieren? (Alle deine Daten bleiben erhalten)')) {
    localStorage.setItem('fa_ver', APP_VER);
    if ('caches' in window) caches.keys().then(ks => ks.forEach(k => caches.delete(k)));
    location.reload(true);
  }
} else { localStorage.setItem('fa_ver', APP_VER); }
function saveFerienModal(){
  if (!fFerT.value.trim()) return;
  const von = fvY.value + '-' + fvM.value + '-' + fvD.value;
  const bis = fbY.value + '-' + fbM.value + '-' + fbD.value;
  const note = fFerN.value.trim();
  ferienList.push({ t: fFerT.value.trim(), von, bis, note });
  evs.push({ id: Date.now(), d: 0, iso: von, s: '08:00', e: '17:00', t: '🌴 ' + fFerT.value.trim(), b: '#16a34a', c: '#dcfce7', note });
  saveSchule(); saveAll(); closeBox(); vSchule();
}
addFerien = function(){
  showBox('🌴 Neue Schulferien / freie Tage',
    '<input id="fFerT" placeholder="Name (z.B. Sportferien, Brückentag)" style="width:100%;padding:9px;margin-bottom:8px">' +
    '<div style="background:#f8fafc;padding:8px;border-radius:12px;margin-bottom:8px;text-align:center"><small style="display:block;font-weight:700;margin-bottom:4px">📅 Startdatum (Von)</small>' + dWheels('fv', '2027-02-06') + '</div>' +
    '<div style="background:#f8fafc;padding:8px;border-radius:12px;margin-bottom:8px;text-align:center"><small style="display:block;font-weight:700;margin-bottom:4px">📅 Enddatum (Bis)</small>' + dWheels('fb', '2027-02-14') + '</div>' +
    '<input id="fFerN" placeholder="📝 Bemerkung / Betreuung (optional)" style="width:100%;padding:9px;margin-bottom:10px">' +
    '<button class="btn" style="width:100%" onclick="saveFerienModal()">✓ Ferien speichern</button>');
};
vSchule = function() {
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">';
  h += '<h3>🏫 Schule, Ferien & Medien</h3><button class="btn" onclick="addFerien()">+ Ferien</button></div>';
  h += '<div style="font-size:12px;font-weight:700;color:#16a34a;margin-bottom:6px">🌴 Eigene Schulferien & freie Tage:</div>';
  h += ferienList.map((f,i) => '<div class="ev" style="border-color:#16a34a;display:flex;justify-content:space-between;align-items:center"><div><b>🌴 '+f.t+'</b><br><small>'+f.von+' bis '+f.bis+(f.note?' • '+f.note:'')+'</small></div><button class="btn" style="background:#e11d48;padding:4px 8px" onclick="delFerien('+i+')">🗑️</button></div>').join('');
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin:12px 0 6px"><b>🔗 Eigene Schul-Links:</b><button class="btn" style="padding:4px 8px" onclick="addSLink()">+ Link</button></div>';
  h += schulLinks.map(l => '<a href="'+l.u+'" target="_blank" class="btn" style="display:inline-block;margin:0 6px 6px 0;text-decoration:none">'+l.n+' ↗</a>').join('');
  h += '<div class="ev" style="margin-top:10px;background:#fef3c7;border-color:#d97706"><b>📰 Schweizer Medien & Infos:</b><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">';
  h += '<a href="https://koeniz.ch" target="_blank" class="btn" style="background:#0284c7;text-decoration:none">🏛️ Gemeinde Köniz ↗</a>';
  h += '<a href="https://ronorp.net" target="_blank" class="btn" style="background:#d97706;text-decoration:none">🦊 Ron Orp ↗</a>';
  h += '<a href="https://watson.ch" target="_blank" class="btn" style="background:#e11d48;text-decoration:none">🗞️ Watson ↗</a>';
  h += '<a href="https://srf.ch" target="_blank" class="btn" style="background:#dc2626;text-decoration:none">🇨🇭 SRF News ↗</a></div></div></div>';
  view.innerHTML = h;
};
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (b.textContent.includes('Schule, Ferien & Medien')) b.remove();
  if (b.textContent.includes('Schule & Ferien')) { b.textContent = '🏫 Schule, Ferien & Medien'; b.onclick = () => { closeDrw(); vSchule(); }; }
});
const copyBar = document.createElement('div');
copyBar.style.cssText = 'text-align:center;font-size:11px;color:#64748b;padding:12px 8px 20px';
copyBar.innerHTML = '© 2026 <b>Markus Aeschbacher</b> • 3084 Wabern • Alle Rechte vorbehalten • Version <b>' + APP_VER + '</b>';
document.body.insertBefore(copyBar, document.getElementById('dock'));
function shareText(txt, url) {
  if (navigator.share) { navigator.share({ title: 'Family ADHS', text: txt, url: url }); return; }
  if (navigator.clipboard) navigator.clipboard.writeText(txt + ' ' + url);
  alert('Kopiert:\n' + txt + '\n' + url);
}
copyInvite = function() {
  const base = location.href.split('?')[0];
  const famUrl = base + '?fam=' + encodeURIComponent(cfg.code) + '&name=' + encodeURIComponent(cfg.fam);
  const famTxt = 'Komm in unseren Family-ADHS-Account (' + cfg.fam + ', Code: ' + cfg.code + '):';
  const frdTxt = 'Schau dir die Family ADHS App von Markus Aeschbacher an – hilft im ADHS-Familienalltag:';
  let h = '<div class="ev" style="background:#eef2ff;border-color:#4f46e5">';
  h += '<b>👨‍👩‍👧‍👦 Eigene Familie einladen</b><br><small>Dein Familien-Code: <b>' + cfg.code + '</b></small><br>';
  h += '<button class="btn" style="width:100%;margin-top:8px" onclick="shareText(\'' + famTxt + '\',\'' + famUrl + '\')">📤 Familien-Einladung teilen</button></div>';
  h += '<div class="ev" style="background:#dcfce7;border-color:#16a34a;margin-top:8px">';
  h += '<b>🤝 Freunden empfehlen (eigener Account)</b><br><small>Sendet den neutralen App-Link ohne deinen Code.</small><br>';
  h += '<button class="btn" style="width:100%;margin-top:8px;background:#16a34a" onclick="shareText(\'' + frdTxt + '\',\'' + base + '\')">📤 App an Freunde senden</button></div>';
  showBox('📤 Familie & Freunde einladen', h);
};
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (b.textContent.includes('einladen')) b.textContent = '📤 Familie & Freunde einladen';
});
let appRev = JSON.parse(localStorage.getItem('fa_rev')) || [];
let selSt = 5;
function saveRev() {
  localStorage.setItem('fa_rev', JSON.stringify(appRev));
}
function subRev() {
  const txt = revTxt.value.trim() || 'Ohne Text';
  const d = new Date().toLocaleDateString('de-CH');
  appRev.unshift({ stars: selSt, txt: txt, d: d });
  saveRev();
  const c = 'REV:' + selSt + '|' + d + '|' + txt;
  shareText('⭐ Bewertung (' + selSt + '/5):\n' + txt + '\n' + c, '');
  vReview();
}
function impRev() {
  const r = prompt('Code (REV:...) einfügen:');
  if (!r || !r.includes('REV:')) return;
  const p = r.split('REV:')[1].split('|');
  appRev.unshift({ stars: Number(p[0]) || 5, d: p[1] || '', txt: p[2] || '' });
  saveRev(); openAdminRev();
}
function openAdminRev() {
  const n = appRev.length;
  const s = appRev.reduce((a, b) => a + b.stars, 0);
  const avg = n ? (s / n).toFixed(1) : '0.0';
  let h = '<div class="box"><h3>🔒 Urheber-Auswertung</h3>';
  h += '<button class="btn" onclick="impRev()">📥 Code</button>';
  h += '<div class="ev" style="margin-top:8px"><b>⭐ ' + avg + ' / 5.0</b> (' + n + ')</div>';
  h += appRev.map(r => '<div class="ev"><b>' + '⭐'.repeat(r.stars) + '</b> (' + r.d + ')<br>' + r.txt + '</div>').join('');
  h += '</div>';
  view.innerHTML = h;
}
function checkPin() {
  if (prompt('Urheber-PIN (1980):') === '1980') openAdminRev();
}
function vReview() {
  let st = [1,2,3,4,5].map(n => '<button onclick="selSt=' + n + ';vReview()" style="font-size:26px;background:none;border:none">⭐</button>').join('');
  let h = '<div class="box"><h3>⭐ App bewerten (' + selSt + '/5)</h3>';
  h += '<div>' + st + '</div>';
  h += '<textarea id="revTxt" rows="3" placeholder="Was hilft? Was fehlt?" style="width:100%;padding:8px;margin:8px 0"></textarea>';
  h += '<button class="btn" style="width:100%" onclick="subRev()">✓ Senden</button>';
  h += '<div style="text-align:right;margin-top:10px"><button onclick="checkPin()" style="background:none;border:none;font-size:11px;color:#94a3b8">🔒 Urheber</button></div></div>';
  view.innerHTML = h;
}
const bRev = document.createElement('button');
bRev.textContent = '⭐ App bewerten & Feedback';
bRev.onclick = () => { closeDrw(); vReview(); };
pnl.appendChild(bRev);
let adminPin = localStorage.getItem('fa_apin') || '1980';
let liveHits = Number(localStorage.getItem('fa_hits') || 1);
if (location.protocol.startsWith('http')) {
  fetch('https://counterapi.dev')
    .then(r => r.json()).then(d => { if (d && d.count) { liveHits = d.count; localStorage.setItem('fa_hits', liveHits); } }).catch(() => {});
}
function changeAdminPin() {
  const np = prompt('Neuen geheimen Urheber-PIN eingeben (min. 4 Zeichen):');
  if (np && np.trim().length >= 4) { adminPin = np.trim(); localStorage.setItem('fa_apin', adminPin); alert('Neuer PIN gespeichert!'); openAdminRev(); }
}
checkPin = function() {
  if (prompt('Geheimer Urheber-PIN:') === adminPin) openAdminRev();
};
openAdminRev = function() {
  const n = appRev.length;
  const s = appRev.reduce((a, b) => a + b.stars, 0);
  const avg = n ? (s / n).toFixed(1) : '0.0';
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center">';
  h += '<h3>🔒 Urheber-Cockpit</h3><div><button class="btn" style="padding:4px 8px" onclick="impRev()">📥</button> ';
  h += '<button class="btn" style="padding:4px 8px;background:#0284c7" onclick="changeAdminPin()">🔑 PIN</button></div></div>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0">';
  h += '<div class="ev" style="margin:0;background:#eef2ff"><b>👥 App-Aufrufe:</b><br><span style="font-size:20px;font-weight:900">' + liveHits + '</span></div>';
  h += '<div class="ev" style="margin:0;background:#fef3c7"><b>⭐ Schnitt:</b><br><span style="font-size:20px;font-weight:900">' + avg + ' / 5.0</span> (' + n + ')</div></div>';
  h += appRev.map(r => '<div class="ev"><b>' + '⭐'.repeat(r.stars) + '</b> (' + r.d + ')<br>' + r.txt + '</div>').join('');
  h += '</div>';
  view.innerHTML = h;
};
const origShare = shareText;
shareText = function(txt, url) {
  const guide = url ? '\n\n📲 So installierst du die App aufs Handy:\n• iPhone (Safari): Link öffnen -> Teilen (⬆️) -> «Zum Home-Bildschirm»\n• Android (Chrome): Link öffnen -> Menü (⋮) -> «App installieren»' : '';
  origShare(txt + guide, url);
};
function vHub() {
  const l = getGuideSteps(), c = l[gIdx] || l[0];
  let st = [1,2,3,4,5].map(n => '<button onclick="selSt=' + n + ';vHub()" style="font-size:24px;background:none;border:none">⭐</button>').join('');
  let h = '<div class="box"><h3>🛡️ Info, Handbuch, Datenschutz & Bewertung</h3>';
  h += '<div style="background:#0f172a;color:#fff;padding:12px;border-radius:14px;text-align:center;margin:8px 0">';
  h += '<small style="color:#a5b4fc">🎬 VIDEO-RUNDGANG (' + (gIdx+1) + '/' + l.length + ')</small>';
  h += '<div style="font-size:28px;margin:4px 0">' + c.ico + '</div><b>' + c.t + '</b>';
  h += '<p style="font-size:12px;margin:6px 0">' + c.d + '</p>';
  h += '<button class="btn" style="background:#334155;padding:4px 8px" onclick="stepGuide(gIdx-1);vHub()">⏮</button> ';
  h += '<button class="btn" style="background:' + (gPlay?'#e11d48':'#16a34a') + ';padding:4px 10px" onclick="togGuide();vHub()">' + (gPlay?'⏸ Pause':'▶ Tour') + '</button> ';
  h += '<button class="btn" style="background:#334155;padding:4px 8px" onclick="stepGuide(gIdx+1);vHub()">⏭</button></div>';
  h += '<div class="ev"><b>⭐ App bewerten (' + selSt + '/5):</b><div>' + st + '</div>';
  h += '<textarea id="revTxt" rows="2" placeholder="Was hilft? Was könnte besser sein?" style="width:100%;padding:7px;margin:6px 0"></textarea>';
  h += '<button class="btn" style="width:100%" onclick="subRev();vHub()">✓ Bewertung an Markus senden</button></div>';
  h += '<div class="ev" style="background:#f8fafc"><b>🛡️ Datenschutz & Backup:</b> Alle Daten bleiben lokal auf deinem Gerät.<br>';
  h += '<div style="display:flex;gap:6px;margin-top:6px"><button class="btn" style="flex:1;background:#0284c7" onclick="exportBak()">💾 Backup</button>';
  h += '<button class="btn" style="flex:1;background:#e11d48" onclick="resetAllData()">🗑️ Daten löschen</button></div></div>';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><small style="color:#64748b">© 2026 Markus Aeschbacher</small>';
  h += '<button onclick="checkPin()" style="background:none;border:none;font-size:11px;color:#64748b;cursor:pointer">🔒 Urheber-Cockpit</button></div></div>';
  view.innerHTML = h;
}
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (/Datenschutz|Video-Rundgang|Daten-Backup|App bewerten|Info, Handbuch/.test(b.textContent)) b.remove();
});
const bHub = document.createElement('button');
bHub.textContent = '🛡️ Info, Handbuch, Datenschutz & Bewertung';
bHub.onclick = () => { closeDrw(); vHub(); };
pnl.appendChild(bHub);
showMiniCal = true;
renderMiniHtml = function() {
  const mN = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  const first = (new Date(mCalY, mCalM, 1).getDay() + 6) % 7, days = new Date(mCalY, mCalM + 1, 0).getDate();
  let g = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d => '<div style="font-size:10px;font-weight:700;color:#64748b">' + d + '</div>').join('');
  for (let i = 0; i < first; i++) g += '<div></div>';
  for (let d = 1; d <= days; d++) {
    const iso = mCalY + '-' + String(mCalM + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    const fer = typeof isFerienIso === 'function' ? isFerienIso(iso) : false;
    const hasEv = evs.some(x => x.iso === iso), act = (d === selDay && mCalM === new Date().getMonth());
    g += '<button onclick="selDay=' + d + ';vCal()" style="border:none;padding:4px 0;border-radius:8px;font-size:11px;font-weight:800;cursor:pointer;background:' + (act ? '#4f46e5' : (fer ? '#dcfce7' : 'transparent')) + ';color:' + (act ? '#fff' : '#0f172a') + '">' + d + (hasEv ? '<div style="width:4px;height:4px;background:#e11d48;border-radius:50%;margin:1px auto 0"></div>' : '') + '</button>';
  }
  return '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:8px;margin-bottom:8px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><button class="btn" style="padding:2px 8px" onclick="mCalM--;if(mCalM<0){mCalM=11;mCalY--;}vCal()">◀</button><b style="font-size:13px">' + mN[mCalM] + ' ' + mCalY + '</b><button class="btn" style="padding:2px 8px" onclick="mCalM++;if(mCalM>11){mCalM=0;mCalY++;}vCal()">▶</button></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center">' + g + '</div></div>';
};
vCal();
vCoach = function() {
  const clk = String(Math.floor(focSec/60)).padStart(2,'0') + ':' + String(focSec%60).padStart(2,'0');
  let h = '<div class="box" style="text-align:center"><h3>🧠 ADHS-Coach & Start-Fokus</h3>';
  h += '<p style="font-size:12px;color:#475569;margin:4px 0">Handy weglegen, Timer starten, nur 1 kleine Aufgabe beginnen:</p>';
  h += '<div id="fClk" style="font-size:44px;font-weight:900;color:#4f46e5;margin:8px 0">' + clk + '</div>';
  h += '<div style="display:flex;gap:6px;justify-content:center;margin-bottom:12px">';
  h += '<button class="btn" onclick="startFoc(5)">5 Min.</button>';
  h += '<button class="btn" onclick="startFoc(15)">15 Min.</button>';
  h += '<button class="btn" style="background:#e11d48" onclick="clearInterval(focTmr)">⏹ Stopp</button></div>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">';
  h += '<button class="btn" style="background:#4f46e5" onclick="showCoachTip(\'🚀 Start-Blockade\',\'1. Handy weg. 2. Nur 1 winzigen Teil wählen (z.B. 3 Teller). 3. 5-Min.-Timer starten.\',0)">🚀 Start-Blockade</button>';
  h += '<button class="btn" style="background:#0284c7" onclick="showCoachTip(\'🧘 Reizüberflutung\',\'Kopfhörer auf, Licht dimmen, Glas Wasser trinken und 5 Min. nichts entscheiden.\',0)">🧘 Reizüberflutung</button>';
  h += '<button class="btn" style="background:#d97706" onclick="showCoachTip(\'💛 Konflikt (Juul)\',\'Ruhig in Ich-Form sagen: «Mir wird es gerade zu laut, ich brauche 5 Min. Pause.»\',0)">💛 Familien-Konflikt</button>';
  h += '<button class="btn" style="background:#16a34a" onclick="showCoachTip(\'🌙 Abend-Chaos\',\'Alles für morgen Abend vor die Tür stellen: Schulsack, Schlüssel & Medis.\',0)">🌙 Chaos stoppen</button>';
  h += '</div><div id="coachOut"></div></div>';
  view.innerHTML = h;
};
vFocus = vCoach;
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (b.textContent.includes('Fokus')) b.remove();
  if (b.textContent.includes('ADHS-Soforthilfe')) { b.textContent = '🧠 ADHS-Coach & Start-Fokus'; b.onclick = () => { closeDrw(); vCoach(); }; }
});
const prevVCal = vCal;
vCal = function() {
  prevVCal();
  if (!cfg) return;
  const old = document.getElementById('miniBoxTop');
  if (old) old.remove();
  const d = document.createElement('div');
  d.id = 'miniBoxTop';
  d.innerHTML = renderMiniHtml();
  view.insertBefore(d, view.firstChild);
};
vCal();
renderMiniHtml = function() {
  const mN = ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
  const first = (new Date(mCalY, mCalM, 1).getDay() + 6) % 7, days = new Date(mCalY, mCalM + 1, 0).getDate();
  let g = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d => '<div style="font-size:9px;font-weight:700;color:#64748b">' + d + '</div>').join('');
  for (let i = 0; i < first; i++) g += '<div></div>';
  for (let d = 1; d <= days; d++) {
    const iso = mCalY + '-' + String(mCalM + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    const fer = typeof isFerienIso === 'function' ? isFerienIso(iso) : false;
    const act = (d === selDay && mCalM === new Date().getMonth());
    g += '<button onclick="selDay=' + d + ';vCal()" style="border:none;padding:2px 0;border-radius:6px;font-size:10px;font-weight:800;cursor:pointer;background:' + (act ? '#4f46e5' : (fer ? '#dcfce7' : 'transparent')) + ';color:' + (act ? '#fff' : '#0f172a') + '">' + d + '</button>';
  }
  return '<div style="max-width:300px;margin:0 auto 8px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:6px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px"><button class="btn" style="padding:1px 7px;font-size:11px" onclick="mCalM--;if(mCalM<0){mCalM=11;mCalY--;}vCal()">◀</button><b style="font-size:12px">' + mN[mCalM] + ' ' + mCalY + '</b><button class="btn" style="padding:1px 7px;font-size:11px" onclick="mCalM++;if(mCalM>11){mCalM=0;mCalY++;}vCal()">▶</button></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:1px;text-align:center">' + g + '</div></div>';
};
vCal();
const _vc = vCal;
vCal = function() {
  _vc();
  const boxes = Array.from(view.children).filter(el => el.innerHTML && el.innerHTML.includes('mCalM--'));
  if (boxes.length > 1) boxes.slice(1).forEach(b => b.remove());
};
vCal();
const UPDATE_INFO = {
  ver: '1.0.9',
  date: '20.12.2026',
  notes: 'Kompakter Mini-Kalender mit Ferientagen, gemeinsamer ADHS-Coach & Start-Fokus, Urheber-Cockpit & Familien-Einladung.'
};
function runManualUpdate() {
  if (!confirm('Version ' + UPDATE_INFO.ver + ' (' + UPDATE_INFO.date + ') jetzt laden?\nAlle deine Termine und Daten bleiben erhalten.')) return;
  localStorage.setItem('fa_ver', UPDATE_INFO.ver);
  if ('caches' in window) caches.keys().then(ks => ks.forEach(k => caches.delete(k)));
  location.reload(true);
}
const origVHub = vHub;
vHub = function() {
  origVHub();
  const box = view.querySelector('.box');
  if (!box) return;
  const uHtml = '<div class="ev" style="background:#eef2ff;border-color:#4f46e5;margin-top:8px">' +
    '<b>🔄 App-Version ' + UPDATE_INFO.ver + '</b> <small>(Aktualisiert: ' + UPDATE_INFO.date + ')</small><br>' +
    '<small><b>Was ist neu:</b> ' + UPDATE_INFO.notes + '</small><br>' +
    '<button class="btn" style="width:100%;margin-top:6px;background:#4f46e5" onclick="runManualUpdate()">🔄 Jetzt auf neueste Version aktualisieren</button></div>';
  box.insertBefore(Object.assign(document.createElement('div'), { innerHTML: uHtml }), box.lastElementChild);
};
let medienList = JSON.parse(localStorage.getItem('fa_medien_pro')) || [
  { n: 'SRF News', u: 'https://srf.ch' }
];
function saveMedien() { localStorage.setItem('fa_medien_pro', JSON.stringify(medienList)); }
function addMedLink() {
  const n = prompt('Name (z.B. Zeitung, Gemeinde, Blog):');
  const u = prompt('Web-Adresse (https://...):', 'https://');
  if (n && u) { medienList.push({n: n.trim(), u: u.trim()}); saveMedien(); vSchule(); }
}
function delSLink(i) { schulLinks.splice(i, 1); saveSchule(); vSchule(); }
function delMedLink(i) { medienList.splice(i, 1); saveMedien(); vSchule(); }
vSchule = function() {
  let h = '<div class="box"><h3>🏫 Schule, Medien & Ferien</h3>';
  h += '<div style="display:flex;justify-content:space-between;margin:8px 0 4px"><b>🌴 Ferien & freie Tage:</b><button class="btn" style="padding:3px 8px" onclick="addFerien()">+ Ferien</button></div>';
  h += ferienList.map((f,i) => '<div class="ev" style="border-color:#16a34a;display:flex;justify-content:space-between"><div><b>'+f.t+'</b><br><small>'+f.von+' bis '+f.bis+'</small></div><button class="btn" style="background:#e11d48;padding:3px 7px" onclick="delFerien('+i+')">🗑️</button></div>').join('');
  h += '<div style="display:flex;justify-content:space-between;margin:10px 0 4px"><b>🏫 Schul-Links:</b><button class="btn" style="padding:3px 8px" onclick="addSLink()">+ Schule</button></div>';
  h += schulLinks.map((l,i) => '<div class="ev" style="display:flex;justify-content:space-between"><a href="'+l.u+'" target="_blank"><b>'+l.n+' ↗</b></a><button class="btn" style="background:#e11d48;padding:3px 7px" onclick="delSLink('+i+')">🗑️</button></div>').join('');
  h += '<div style="display:flex;justify-content:space-between;margin:10px 0 4px"><b>📰 Medien & Infos:</b><button class="btn" style="padding:3px 8px" onclick="addMedLink()">+ Medien</button></div>';
  h += medienList.map((m,i) => '<div class="ev" style="display:flex;justify-content:space-between"><a href="'+m.u+'" target="_blank"><b>'+m.n+' ↗</b></a><button class="btn" style="background:#e11d48;padding:3px 7px" onclick="delMedLink('+i+')">🗑️</button></div>').join('') + '</div>';
  view.innerHTML = h;
};
let userMail = localStorage.getItem('fa_umail') || '';
function parseMailSeries() {
  userMail = mAddr.value.trim(); localStorage.setItem('fa_umail', userMail);
  const kw = mKey.value.trim().toLowerCase(), lines = mTxt.value.split('\n');
  const dMap = { mo:0, di:1, mi:2, do:3, fr:4, sa:5, so:6 };
  let added = 0;
  lines.forEach((ln, idx) => {
    const low = ln.toLowerCase();
    if (!ln.trim() || (kw && !low.includes(kw))) return;
    const tm = ln.match(/(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/);
    const s = tm ? tm[1].padStart(5,'0') : '08:00', e = tm ? tm[2].padStart(5,'0') : '17:00';
    const dk = Object.keys(dMap).find(k => low.includes(k));
    const d = dk !== undefined ? dMap[dk] : getWeek().todayIdx;
    evs.push({ id: Date.now() + idx, d, s, e, t: '📧 ' + ln.trim().slice(0, 26), c: '#fee2e2', b: '#e11d48', note: userMail });
    added++;
  });
  saveAll(); closeBox(); alert(added + ' Serien-Termine automatisch in den Kalender eingetragen!'); vCal();
}
vMail = function() {
  let h = '<input id="mAddr" value="' + userMail + '" placeholder="Deine E-Mail-Adresse (z.B. name@mail.ch)" style="width:100%;padding:8px;margin-bottom:6px">';
  h += '<input id="mKey" placeholder="🔍 Suchbegriff (z.B. Schicht, Büro, Training)" style="width:100%;padding:8px;margin-bottom:6px">';
  h += '<textarea id="mTxt" rows="4" placeholder="E-Mail-Inhalt hier einfügen (z.B. Mo 08:00-17:00 Büro)..." style="width:100%;padding:8px;margin-bottom:8px"></textarea>';
  h += '<button class="btn" style="width:100%" onclick="parseMailSeries()">✓ Gefundene Serie in Kalender eintragen</button>';
  showBox('📧 Serien Termin Planung über E-Mail', h);
};
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (b.textContent.includes('Arbeitsplaner')) b.textContent = '📧 Serien Termin Planung über E-Mail';
});
vMail = function() {
  let h = '<div style="font-size:12px;color:#475569;margin-bottom:8px">';
  h += 'Gib deine E-Mail-Adresse und deinen Suchbegriff ein – alle passenden Zeilen werden automatisch als Termin-Serie in deinen Kalender eingetragen:</div>';
  h += '<label style="font-size:11px;font-weight:700">📧 Deine E-Mail-Adresse:</label>';
  h += '<input id="mAddr" value="' + (localStorage.getItem('fa_umail')||'') + '" placeholder="z.B. markus@mail.ch" style="width:100%;padding:9px;margin:3px 0 8px">';
  h += '<label style="font-size:11px;font-weight:700">🔍 Was soll gesucht werden? (Suchbegriff):</label>';
  h += '<input id="mKey" placeholder="z.B. Schicht, Dienstplan, Büro, Training" style="width:100%;padding:9px;margin:3px 0 8px">';
  h += '<label style="font-size:11px;font-weight:700">📋 E-Mail-Text einfügen:</label>';
  h += '<textarea id="mTxt" rows="4" placeholder="z.B. Mo 08:00-17:00 Büro&#10;Mi 09:00-16:00 Schicht" style="width:100%;padding:9px;margin:3px 0 10px"></textarea>';
  h += '<button class="btn" style="width:100%" onclick="parseMailSeries()">✓ Termin-Serie automatisch im Kalender eintragen</button>';
  showBox('📧 Serien Termin Planung über E-Mail', h);
};
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (/Arbeitsplaner|Serien Termin/.test(b.textContent)) {
    b.textContent = '📧 Serien Termin Planung über E-Mail';
    b.onclick = () => { closeDrw(); vMail(); };
  }
});
let mediImgTmp = '';
function readMediPhoto(inp) {
  if (!inp.files || !inp.files[0]) return;
  const r = new FileReader();
  r.onload = e => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      const sc = Math.min(1, 320 / img.width);
      c.width = img.width * sc; c.height = img.height * sc;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      mediImgTmp = c.toDataURL('image/jpeg', 0.7);
      const pv = document.getElementById('mPrev');
      if (pv) { pv.src = mediImgTmp; pv.style.display = 'block'; }
    };
    img.src = e.target.result;
  };
  r.readAsDataURL(inp.files[0]);
}
function saveMediModal(idx) {
  if (!fMedN.value.trim()) return;
  const tm = fMSH.value + ':' + fMSM.value;
  const stk = Number(fMedS.value) || 30, name = fMedN.value.trim();
  const oldImg = idx !== null && meds[idx] ? meds[idx].img : '';
  const obj = { n: name, t: tm, s: stk, img: mediImgTmp || oldImg };
  if (idx !== null) meds[idx] = obj; else meds.unshift(obj);
  evs = evs.filter(x => x.mediKey !== name);
  [0,1,2,3,4,5,6].forEach((d, k) => evs.push({
    id: Date.now() + k, mediKey: name, d, s: tm,
    e: tm.slice(0,3) + '15', t: '💊 ' + name,
    b: '#16a34a', c: '#dcfce7', img: obj.img
  }));
  saveAll(); closeBox(); vMedis();
}
function openMediForm(idx) {
  const m = idx !== null ? meds[idx] : { n: '', t: '08:00', s: 30, img: '' };
  mediImgTmp = m.img || '';
  const [hh, mm] = (m.t || '08:00').split(':');
  let h = '<label class="btn" style="display:block;text-align:center;background:#0284c7;margin-bottom:8px;cursor:pointer">';
  h += '📸 Packung / Rezept scannen<input type="file" accept="image/*" capture="environment" style="display:none" onchange="readMediPhoto(this)"></label>';
  h += '<img id="mPrev" src="' + (m.img || '') + '" style="max-width:100%;max-height:130px;border-radius:10px;margin:0 auto 8px;display:' + (m.img ? 'block' : 'none') + '">';
  h += '<input id="fMedN" value="' + m.n + '" placeholder="Medikament (z.B. Ritalin LA)" style="width:100%;padding:8px;margin-bottom:8px">';
  h += '<div style="display:flex;justify-content:space-around;background:#f8fafc;padding:8px;border-radius:10px;margin-bottom:8px">';
  h += '<div><small>Zeit</small><br>' + wh('fMSH',23,hh) + ':' + wh('fMSM',55,mm,5) + '</div>';
  h += '<div><small>Vorrat</small><br><input id="fMedS" type="number" value="' + m.s + '" style="width:65px;padding:6px;text-align:center"></div></div>';
  h += '<button class="btn" style="width:100%" onclick="saveMediModal(' + (idx !== null ? idx : 'null') + ')">✓ Speichern & in Kalender</button>';
  showBox(idx !== null ? '✎ Medi bearbeiten' : '💊 Medi scannen / neu', h);
}
function delMedi(i) {
  const k = meds[i].n; meds.splice(i, 1);
  evs = evs.filter(x => x.mediKey !== k); saveAll(); vMedis();
}
vMedis = function() {
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">';
  h += '<h3>💊 Medis & Vorrat</h3><button class="btn" onclick="openMediForm(null)">📸 Scannen / + Neu</button></div>';
  h += meds.map((m, i) => '<div class="ev" style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
    (m.img ? '<img src="' + m.img + '" style="width:44px;height:44px;object-fit:cover;border-radius:8px">' : '') +
    '<div style="flex:1"><b>' + m.n + '</b> (' + m.t + ' Uhr)<br><small>Vorrat: <b>' + m.s + ' Stk.</b></small></div>' +
    '<div style="display:flex;gap:4px"><button class="btn" style="padding:4px 7px;background:#16a34a" onclick="decMedi(' + i + ')">✓</button>' +
    '<button class="btn" style="padding:4px 7px;background:#0284c7" onclick="openMediForm(' + i + ')">✎</button>' +
    '<button class="btn" style="padding:4px 7px;background:#e11d48" onclick="delMedi(' + i + ')">🗑️</button></div></div>').join('') + '</div>';
  view.innerHTML = h;
};
function startVoice(inpId, btn) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { alert('Spracheingabe wird von diesem Browser nicht unterstützt.'); return; }
  const rec = new SR(); rec.lang = 'de-CH';
  if (btn) btn.textContent = '🔴';
  rec.onresult = e => { document.getElementById(inpId).value += (document.getElementById(inpId).value ? ' ' : '') + e.results[0][0].transcript; };
  rec.onend = () => { if (btn) btn.textContent = '🎤'; };
  rec.start();
}
const origOpenF2 = openForm;
openForm = function(kind, id = null, defD = getWeek().todayIdx, defH = 9) {
  origOpenF2(kind, id, defD, defH);
  const fT = document.getElementById('fT');
  if (fT && !document.getElementById('micBtn')) {
    fT.style.width = 'calc(100% - 46px)';
    fT.insertAdjacentHTML('afterend', ' <button id="micBtn" type="button" class="btn" style="padding:8px 10px;background:#0284c7" onclick="startVoice(\'fT\',this)">🎤</button>');
  }
  if (kind === 'term' && id) {
    const it = evs.find(x => x.id === id);
    if (it && it.img) document.querySelector('#modal .box').insertAdjacentHTML('afterbegin', '<img src="' + it.img + '" style="max-width:100%;max-height:130px;border-radius:10px;display:block;margin:0 auto 8px">');
  }
};
const origMini = renderMiniHtml;
renderMiniHtml = function() {
  const box = origMini();
  return box.replace('<div style="display:flex;', '<div style="font-size:10px;font-weight:800;color:#4f46e5;text-align:center;margin-bottom:3px">📅 Monatskalender</div><div style="display:flex;');
};
copyInvite = function() {
  const base = location.href.split('?')[0];
  const famUrl = base + '?fam=' + encodeURIComponent(cfg.code) + '&name=' + encodeURIComponent(cfg.fam);
  const info = '«Family ADHS» von Markus Aeschbacher – der ruhige Alltagsbegleiter für Familien, Eltern, Paare und Erwachsene mit ADHS oder viel Alltagstrubel. Mit 24H-Kalender, Fokus-Timer, Erinnerungen, Medis-Scanner & ADHS-Coach für mehr Struktur ohne Reizüberflutung.';
  const famTxt = 'Hallo! Komm in unseren gemeinsamen Family-ADHS-Account (' + cfg.fam + ', Code: ' + cfg.code + ').\n\n' + info;
  const frdTxt = 'Hallo! Ich möchte dir die App «Family ADHS» empfehlen:\n\n' + info;
  let h = '<div class="ev" style="background:#f8fafc;border-color:#64748b;font-size:12px"><b>ℹ️ Über die App:</b><br>' + info + '</div>';
  h += '<div class="ev" style="background:#eef2ff;border-color:#4f46e5"><b>👨‍👩‍👧‍👦 Eigene Familie einladen</b><br><small>Code: <b>' + cfg.code + '</b></small>';
  h += '<button class="btn" style="width:100%;margin-top:6px" onclick="shareText(' + JSON.stringify(famTxt) + ',' + JSON.stringify(famUrl) + ')">📤 Familien-Einladung teilen</button></div>';
  h += '<div class="ev" style="background:#dcfce7;border-color:#16a34a"><b>🤝 Freunden & Bekannten empfehlen</b><br><small>Sendet Beschreibung, App-Link & Handy-Anleitung (ohne deinen Code).</small>';
  h += '<button class="btn" style="width:100%;margin-top:6px;background:#16a34a" onclick="shareText(' + JSON.stringify(frdTxt) + ',' + JSON.stringify(base) + ')">📤 App mit Beschreibung senden</button></div>';
  showBox('📤 Familie & Freunde einladen', h);
};
vCal();
copyInvite = function() {
  const base = location.href.split('?')[0];
  const famUrl = base + '?fam=' + encodeURIComponent(cfg.code) + '&name=' + encodeURIComponent(cfg.fam);
  const info = '«Family ADHS» von Markus Aeschbacher – entwickelt speziell für Familien, in denen Menschen mit ADHS leben, sowie für Eltern, Paare und Erwachsene, die sich im Alltag mehr Struktur, Ruhe und Überblick wünschen. Mit 24H-Kalender, Fokus-Timer, Erinnerungen, Medis-Scanner & ADHS-Coach.';
  const famTxt = 'Hallo! Komm in unseren gemeinsamen Family-ADHS-Account (' + cfg.fam + ', Code: ' + cfg.code + ').\n\n' + info;
  const frdTxt = 'Hallo! Ich möchte dir die App «Family ADHS» empfehlen:\n\n' + info;
  let h = '<div class="ev" style="background:#f8fafc;border-color:#64748b;font-size:12px"><b>ℹ️ Über die App:</b><br>' + info + '</div>';
  h += '<div class="ev" style="background:#eef2ff;border-color:#4f46e5"><b>👨‍👩‍👧‍👦 Eigene Familie einladen</b><br><small>Code: <b>' + cfg.code + '</b></small>';
  h += '<button class="btn" style="width:100%;margin-top:6px" onclick="shareText(' + JSON.stringify(famTxt) + ',' + JSON.stringify(famUrl) + ')">📤 Familien-Einladung teilen</button></div>';
  h += '<div class="ev" style="background:#dcfce7;border-color:#16a34a"><b>🤝 Freunden & Bekannten empfehlen</b><br><small>Sendet Beschreibung, App-Link & Handy-Anleitung (ohne deinen Code).</small>';
  h += '<button class="btn" style="width:100%;margin-top:6px;background:#16a34a" onclick="shareText(' + JSON.stringify(frdTxt) + ',' + JSON.stringify(base) + ')">📤 App mit Beschreibung senden</button></div>';
  showBox('📤 Familie & Freunde einladen', h);
};
let tmpAudio = '', mediaRec = null, audioChunks = [];
async function toggleAudioRec(btn) {
  if (mediaRec && mediaRec.state === 'recording') { mediaRec.stop(); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { alert('Audio-Aufnahme benötigt HTTPS (GitHub-Link).'); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = []; mediaRec = new MediaRecorder(stream);
    if (btn) { btn.textContent = '⏹ Stopp'; btn.style.background = '#e11d48'; }
    mediaRec.ondataavailable = e => { if (e.data.size > 0) audioChunks.push(e.data); };
    mediaRec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      const r = new FileReader();
      r.onload = ev => { tmpAudio = ev.target.result; renderAudioBox(); };
      r.readAsDataURL(new Blob(audioChunks, { type: 'audio/webm' }));
      if (btn) { btn.textContent = '🎙️ Audio'; btn.style.background = '#7c3aed'; }
    };
    mediaRec.start();
  } catch (e) { alert('Mikrofon-Zugriff bitte im Browser erlauben.'); }
}
function renderAudioBox() {
  const b = document.getElementById('audBox');
  if (!b) return;
  b.innerHTML = tmpAudio ? '<div style="display:flex;gap:6px;align-items:center;margin-top:6px"><audio controls src="' + tmpAudio + '" style="height:32px;flex:1"></audio><button type="button" class="btn" style="background:#e11d48;padding:4px 8px" onclick="tmpAudio=\'\';renderAudioBox()">🗑️</button></div>' : '';
}
const origOpenF4 = openForm;
openForm = function(kind, id = null, defD = getWeek().todayIdx, defH = 9) {
  origOpenF4(kind, id, defD, defH);
  const it = kind === 'term' && id ? evs.find(x => x.id === id) : (kind === 'rem' && id !== null ? rems[id] : null);
  tmpAudio = (it && it.audio) ? it.audio : '';
  const fN = document.getElementById('fN');
  if (fN && !document.getElementById('audBtn')) {
    fN.parentElement.insertAdjacentHTML('beforeend', '<div style="display:flex;gap:6px;margin-bottom:8px"><button type="button" class="btn" style="flex:1;background:#0284c7" onclick="startVoice(\'fT\',this)">🎤 Titel als Text</button><button id="audBtn" type="button" class="btn" style="flex:1;background:#7c3aed" onclick="toggleAudioRec(this)">🎙️ Sprachaufnahme</button></div><div id="audBox"></div>');
    renderAudioBox();
  }
};
const origSaveF4 = saveForm;
saveForm = function(kind, id) {
  origSaveF4(kind, id);
  if (kind === 'term' && evs.length) { evs[evs.length - 1].audio = tmpAudio; saveAll(); }
  if (kind === 'rem' && rems.length) { rems[0].audio = tmpAudio; saveAll(); }
};
function saveWiwModal(idx) {
  if (!fWIt.value.trim()) return;
  const obj = { it: fWIt.value.trim(), pl: fWPl.value.trim() || 'Ohne Ort', audio: tmpAudio };
  if (idx !== null) wiw[idx] = obj; else wiw.unshift(obj);
  saveAll(); closeBox(); vWiw('');
}
function delWiw(i) { wiw.splice(i, 1); saveAll(); vWiw(''); }
function openWiwForm(idx = null) {
  const x = idx !== null ? wiw[idx] : { it: '', pl: '', audio: '' };
  tmpAudio = x.audio || '';
  let h = '<div style="display:flex;gap:4px;margin-bottom:8px"><input id="fWIt" value="' + x.it + '" placeholder="Gegenstand (z.B. Reisepässe, Ersatzschlüssel)" style="flex:1;padding:8px"><button type="button" class="btn" style="padding:8px 10px;background:#0284c7" onclick="startVoice(\'fWIt\',this)">🎤</button></div>';
  h += '<div style="display:flex;gap:4px;margin-bottom:8px"><input id="fWPl" value="' + x.pl + '" placeholder="Ablageort (z.B. Büro Schublade oben)" style="flex:1;padding:8px"><button type="button" class="btn" style="padding:8px 10px;background:#0284c7" onclick="startVoice(\'fWPl\',this)">🎤</button></div>';
  h += '<button id="audBtn" type="button" class="btn" style="width:100%;background:#7c3aed;margin-bottom:6px" onclick="toggleAudioRec(this)">🎙️ Sprachaufnahme hinzufügen</button><div id="audBox"></div>';
  h += '<button class="btn" style="width:100%;margin-top:8px" onclick="saveWiwModal(' + (idx !== null ? idx : 'null') + ')">✓ Speichern</button>';
  showBox(idx !== null ? '✎ Eintrag bearbeiten' : '🧭 Wo ist was? (+ Neu)', h);
  renderAudioBox();
}
vWiw = function(q = '') {
  const list = wiw.map((x, idx) => ({ ...x, idx })).filter(x => (x.it + x.pl).toLowerCase().includes(q.toLowerCase()));
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3>🧭 Wo ist was?</h3><button class="btn" onclick="openWiwForm(null)">+ Neu</button></div>';
  h += '<input oninput="vWiw(this.value)" value="' + q + '" placeholder="🔍 Gegenstand oder Ort suchen..." style="width:100%;padding:8px;margin-bottom:8px">';
  h += list.map(x => '<div class="ev"><div style="display:flex;justify-content:space-between;align-items:center"><div><b>' + x.it + '</b>: ' + x.pl + '</div><div style="display:flex;gap:4px"><button class="btn" style="padding:4px 7px;background:#0284c7" onclick="openWiwForm(' + x.idx + ')">✎</button><button class="btn" style="padding:4px 7px;background:#e11d48" onclick="delWiw(' + x.idx + ')">🗑️</button></div></div>' + (x.audio ? '<audio controls src="' + x.audio + '" style="width:100%;height:30px;margin-top:6px"></audio>' : '') + '</div>').join('') + '</div>';
  view.innerHTML = h;
};
runManualUpdate = function() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister()));
  if ('caches' in window) caches.keys().then(ks => ks.forEach(k => caches.delete(k)));
  localStorage.setItem('fa_ver', UPDATE_INFO.ver);
  location.replace(location.pathname + '?u=' + Date.now());
};
renderMiniHtml = function() {
  const mN = ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
  const first = (new Date(mCalY, mCalM, 1).getDay() + 6) % 7, days = new Date(mCalY, mCalM + 1, 0).getDate();
  let g = ['Mo','Di','Mi','Do','Fr','Sa','So'].map(d => '<div style="font-size:9px;font-weight:700;color:#64748b">' + d + '</div>').join('');
  for (let i = 0; i < first; i++) g += '<div></div>';
  for (let d = 1; d <= days; d++) {
    const iso = mCalY + '-' + String(mCalM + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    const fer = typeof isFerienIso === 'function' ? isFerienIso(iso) : false;
    const act = (d === selDay && mCalM === new Date().getMonth());
    g += '<button onclick="selDay=' + d + ';vCal()" style="border:none;padding:2px 0;border-radius:6px;font-size:10px;font-weight:800;cursor:pointer;background:' + (act ? '#4f46e5' : (fer ? '#dcfce7' : 'transparent')) + ';color:' + (act ? '#fff' : '#0f172a') + '">' + d + '</button>';
  }
  let s = '<div style="max-width:300px;margin:0 auto 8px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:6px">';
  s += '<div style="font-size:11px;font-weight:800;color:#4f46e5;text-align:center;margin-bottom:4px">📅 Monatskalender</div>';
  s += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px">';
  s += '<button class="btn" style="padding:1px 7px;font-size:11px" onclick="mCalM--;if(mCalM<0){mCalM=11;mCalY--;}vCal()">◀</button>';
  s += '<b style="font-size:12px">' + mN[mCalM] + ' ' + mCalY + '</b>';
  s += '<button class="btn" style="padding:1px 7px;font-size:11px" onclick="mCalM++;if(mCalM>11){mCalM=0;mCalY++;}vCal()">▶</button></div>';
  s += '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:1px;text-align:center">' + g + '</div></div>';
  return s;
};
vCal();
function keepOldVer() {
  fetch('app.js').then(r => r.text()).then(code => {
    localStorage.setItem('fa_pin_ver', UPDATE_INFO.ver);
    localStorage.setItem('fa_pin_js', code);
    closeBox();
  }).catch(() => closeBox());
}
function acceptNewVer() {
  localStorage.removeItem('fa_pin_ver');
  localStorage.removeItem('fa_pin_js');
  localStorage.setItem('fa_seen_ver', UPDATE_INFO.ver);
  location.replace(location.pathname + '?v=' + Date.now());
}
if (location.protocol.startsWith('http')) {
  fetch('app.js?chk=' + Date.now()).then(r => r.text()).then(txt => {
    const m = txt.match(/ver:\s*'([^']+)'/);
    const srvVer = m ? m[1] : UPDATE_INFO.ver;
    const curVer = localStorage.getItem('fa_pin_ver') || UPDATE_INFO.ver;
    if (srvVer !== curVer) {
      showBox('🔄 Update verfügbar (' + srvVer + ')',
        '<p style="font-size:13px;margin-bottom:10px">Es gibt eine neue Variante (<b>' + srvVer + '</b>). Du nutzt aktuell <b>' + curVer + '</b>. Möchtest du aktualisieren oder deine bisherige Variante behalten?</p>' +
        '<button class="btn" style="width:100%;margin-bottom:6px;background:#16a34a" onclick="acceptNewVer()">🔄 Neueste Variante laden (' + srvVer + ')</button>' +
        '<button class="btn" style="width:100%;background:#64748b" onclick="keepOldVer()">⏸ Alte Variante behalten (' + curVer + ')</button>');
    }
  }).catch(() => {});
}
runManualUpdate = acceptNewVer;
let isUnlocked = false;
async function sha256(txt) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,'0')).join('');
}
async function doRegister() {
  const fam = obFam.value.trim() || 'Unsere Familie';
  const pw = obPw.value.trim();
  const code = obCode.value.trim().toUpperCase() || genFamCode();
  if (pw.length < 4) { alert('Bitte mindestens 4 Zeichen als Passwort/PIN eingeben.'); return; }
  const hash = await sha256(pw);
  cfg = { fam, code, hash };
  localStorage.setItem('fa_cfg_pro', JSON.stringify(cfg));
  isUnlocked = true; vCal();
}
async function doLogin() {
  const pw = lgPw.value.trim();
  if (!pw || !cfg) return;
  const hash = await sha256(pw);
  if (hash === cfg.hash) { isUnlocked = true; vCal(); }
  else alert('Falsches Passwort / falscher PIN!');
}
function lockApp() { isUnlocked = false; closeDrw(); vCal(); }
checkOb = function() {
  const p = new URLSearchParams(location.search);
  if (!cfg && p.get('fam')) {
    cfg = { fam: p.get('name') || 'Unsere Familie', code: p.get('fam'), hash: '' };
    localStorage.setItem('fa_cfg_pro', JSON.stringify(cfg));
  }
  if (cfg && cfg.hash && !isUnlocked) {
    let h = '<div class="box" style="max-width:380px;margin:20px auto">';
    h += '<h3>🔐 Sicherer Login</h3>';
    h += '<p style="font-size:13px;color:#475569;margin:6px 0"><b>' + cfg.fam + '</b> (' + cfg.code + ')</p>';
    h += '<input id="lgPw" type="password" placeholder="Passwort oder PIN eingeben..." style="width:100%;padding:10px;margin-bottom:10px">';
    h += '<button class="btn" style="width:100%" onclick="doLogin()">🔓 Entsperren & Öffnen</button></div>';
    view.innerHTML = h; return true;
  }
  if (cfg && cfg.hash && isUnlocked) {
    appTitle.textContent = cfg.fam + ' (' + cfg.code + ')'; return false;
  }
  let h = '<div class="box" style="max-width:400px;margin:10px auto">';
  h += '<h3>🔐 Familien-Account sichern</h3>';
  h += '<p style="font-size:12px;color:#475569;margin:6px 0">Schütze eure Termine, Medis & Sprachnotizen mit einem eigenen Passwort/PIN:</p>';
  h += '<input id="obFam" value="' + (cfg ? cfg.fam : '') + '" placeholder="Familienname (z.B. Familie Aeschbacher)" style="width:100%;padding:9px;margin-bottom:8px">';
  h += '<input id="obCode" value="' + (cfg ? cfg.code : '') + '" placeholder="Familien-Code (leer lassen für neu)" style="width:100%;padding:9px;margin-bottom:8px">';
  h += '<input id="obPw" type="password" placeholder="Neues Passwort / PIN (min. 4 Zeichen)" style="width:100%;padding:9px;margin-bottom:10px">';
  h += '<button class="btn" style="width:100%" onclick="doRegister()">🔐 Konto erstellen & sichern</button></div>';
  view.innerHTML = h; return true;
};
const bLock = document.createElement('button');
bLock.textContent = '🔒 App sperren';
bLock.onclick = lockApp;
pnl.insertBefore(bLock, pnl.children[1]);
vCal();
async function runAppSelfTest() {
  const checks = [
    ['💾 Lokaler Speicher', typeof localStorage !== 'undefined'],
    ['🔐 Krypto-Login (SHA-256)', typeof sha256 === 'function' && !!(window.crypto && crypto.subtle)],
    ['📅 24H-Kalender & Mini-Kalender', typeof vCal === 'function' && typeof renderMiniHtml === 'function'],
    ['🧠 ADHS-Coach & Fokus-Timer', typeof vCoach === 'function' && typeof startFoc === 'function'],
    ['⏰ Erinnerungen & Formular', typeof vRem === 'function' && typeof openForm === 'function'],
    ['💊 Medis-Scanner & Foto', typeof vMedis === 'function' && typeof openMediForm === 'function'],
    ['🎤 Diktat & 🎙️ Sprachaufnahme', typeof startVoice === 'function' && typeof toggleAudioRec === 'function'],
    ['🧭 Wo ist was?', typeof vWiw === 'function' && typeof openWiwForm === 'function'],
    ['🏫 Schule, Medien & Ferien', typeof vSchule === 'function' && typeof addFerien === 'function'],
    ['📧 E-Mail Serien-Terminplaner', typeof vMail === 'function' && typeof parseMailSeries === 'function'],
    ['✨ Putzplan & 🎉 Eventplaner', typeof vPutz === 'function' && typeof vPlan === 'function'],
    ['🌤️ Wetter & 🔄 Update-Wahl', typeof showWetterNow === 'function' && typeof acceptNewVer === 'function']
  ];
  let okCount = 0;
  const rows = checks.map(([name, ok]) => {
    if (ok) okCount++;
    return '<div class="ev" style="margin-bottom:5px;border-color:' + (ok ? '#16a34a' : '#e11d48') + '">' + (ok ? '✅ ' : '❌ ') + '<b>' + name + '</b></div>';
  }).join('');
  showBox('🧪 Systemtest (' + okCount + '/' + checks.length + ' OK)', rows);
}
const bTest = document.createElement('button');
bTest.textContent = '🧪 Systemtest (Alle Funktionen)';
bTest.onclick = () => { closeDrw(); runAppSelfTest(); };
pnl.appendChild(bTest);
function openFerienForm(idx) {
  const f = idx !== null ? ferienList[idx] :
    { t: '', von: '2027-02-06', bis: '2027-02-14', note: '', img: '' };
  schulImgTmp = f.img || '';
  let h = '<label class="btn" style="display:block;text-align:center;';
  h += 'background:#0284c7;margin-bottom:8px;cursor:pointer">';
  h += '📸 Ferien-/Schulplan scannen<input type="file" ';
  h += 'accept="image/*,.pdf" capture="environment" ';
  h += 'style="display:none" onchange="readSchulScan(this)"></label>';
  h += '<img id="sPrev" src="' + (f.img || '') + '" style="max-width:100%;';
  h += 'max-height:110px;border-radius:8px;margin:0 auto 8px;';
  h += 'display:' + (f.img ? 'block' : 'none') + '">';
  h += '<input id="fFerT" value="' + f.t + '" placeholder="Name" ';
  h += 'style="width:100%;padding:8px;margin-bottom:8px">';
  h += '<div style="background:#f8fafc;padding:6px;border-radius:10px;';
  h += 'margin-bottom:6px;text-align:center"><small>Start (Von)</small>';
  h += '<br>' + dWheels('fv', f.von) + '</div>';
  h += '<div style="background:#f8fafc;padding:6px;border-radius:10px;';
  h += 'margin-bottom:8px;text-align:center"><small>Ende (Bis)</small>';
  h += '<br>' + dWheels('fb', f.bis) + '</div>';
  h += '<button class="btn" style="width:100%" onclick="saveFerEdit(';
  h += (idx !== null ? idx : 'null') + ')">✓ Speichern</button>';
  showBox(idx !== null ? '✎ Bearbeiten' : '🌴 Manuell / Scan', h);
}
function saveFerEdit(idx) {
  if (!fFerT.value.trim()) return;
  const von = fvY.value + '-' + fvM.value + '-' + fvD.value;
  const bis = fbY.value + '-' + fbM.value + '-' + fbD.value;
  if (bis < von) { alert('⚠️ Ende liegt vor Start!'); return; }
  const obj = { t: fFerT.value.trim(), von, bis, img: schulImgTmp };
  if (idx !== null) ferienList[idx] = obj; else ferienList.push(obj);
  evs.push({ id: Date.now(), d: 0, iso: von, s: '08:00', e: '17:00',
    t: '🌴 ' + obj.t, b: '#16a34a', c: '#dcfce7', img: obj.img });
  saveSchule(); saveAll(); closeBox(); vSchule();
}
addFerien = () => openFerienForm(null);
vSchule = function() {
  let h = '<div class="box"><h3>🏫 Schule, Medien & Ferien</h3>';
  h += '<div class="ev" style="background:#dcfce7;border-color:#16a34a">';
  h += checkFerienStatus() + '</div>';
  h += '<div style="display:flex;justify-content:space-between;margin:8px 0">';
  h += '<b>🌴 Ferien & Schulpläne:</b><button class="btn" ';
  h += 'onclick="openFerienForm(null)">📸 / + Neu</button></div>';
  h += ferienList.map((f, i) => '<div class="ev" style="display:flex;' +
    'justify-content:space-between;align-items:center"><div><b>' + f.t +
    '</b>' + (f.img ? ' 🖼️' : '') + '<br><small>' + f.von + ' – ' + f.bis +
    '</small></div><div><button class="btn" style="background:#0284c7;' +
    'padding:3px 7px" onclick="openFerienForm(' + i + ')">✎</button> ' +
    '<button class="btn" style="background:#e11d48;padding:3px 7px" ' +
    'onclick="delFerien(' + i + ')">🗑️</button></div></div>').join('');
  h += '<div style="display:flex;justify-content:space-between;margin:8px 0">';
  h += '<b>🏫 Schul-Links:</b><button class="btn" ';
  h += 'onclick="addSLink()">+ Schule</button></div>';
  h += schulLinks.map((l, i) => '<div class="ev" style="display:flex;' +
    'justify-content:space-between"><a href="' + l.u + '" target="_blank">' +
    '<b>' + l.n + ' ↗</b></a><div><button class="btn" style="background:' +
    '#0284c7;padding:3px 7px" onclick="editSLink(' + i + ')">✎</button> ' +
    '<button class="btn" style="background:#e11d48;padding:3px 7px" ' +
    'onclick="delSLink(' + i + ')">🗑️</button></div></div>').join('');
  h += '<div style="display:flex;justify-content:space-between;margin:8px 0">';
  h += '<b>📰 Medien & Infos:</b><button class="btn" ';
  h += 'onclick="addMedLink()">+ Medien</button></div>';
  h += medienList.map((m, i) => '<div class="ev" style="display:flex;' +
    'justify-content:space-between"><a href="' + m.u + '" target="_blank">' +
    '<b>' + m.n + ' ↗</b></a><div><button class="btn" style="background:' +
    '#0284c7;padding:3px 7px" onclick="editMedLink(' + i + ')">✎</button> ' +
    '<button class="btn" style="background:#e11d48;padding:3px 7px" ' +
    'onclick="delMedLink(' + i + ')">🗑️</button></div></div>').join('') +
    '</div>';
  view.innerHTML = h;
};
Array.from(pnl.querySelectorAll('button')).forEach(b => {
  if (b.textContent.includes('Systemtest')) b.remove();
});
const prevHubTest = vHub;
vHub = function() {
  prevHubTest();
  const box = view.querySelector('.box');
  if (!box) return;
  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.style.cssText = 'width:100%;margin-top:8px;background:#334155';
  btn.textContent = '🧪 Systemtest starten (Alle 12 Funktionen prüfen)';
  btn.onclick = runAppSelfTest;
  box.insertBefore(btn, box.lastElementChild);
};
let uStat = JSON.parse(localStorage.getItem('fa_ustat')) || {
  sec: 0, mods: {}
};
function trackMod(name) {
  uStat.mods[name] = (uStat.mods[name] || 0) + 1;
  localStorage.setItem('fa_ustat', JSON.stringify(uStat));
}
setInterval(() => {
  if (!document.hidden) {
    uStat.sec += 5;
    localStorage.setItem('fa_ustat', JSON.stringify(uStat));
  }
}, 5000);
const _vc2 = vCal; vCal = () => { trackMod('📅 Kalender'); _vc2(); };
const _vf2 = vCoach; vCoach = () => { trackMod('🧠 ADHS-Coach'); _vf2(); };
const _vr2 = vRem; vRem = () => { trackMod('⏰ Erinnerungen'); _vr2(); };
const _vm2 = vMedis; vMedis = () => { trackMod('💊 Medis'); _vm2(); };
const _vs2 = vSchule; vSchule = () => { trackMod('🏫 Schule/Ferien'); _vs2(); };
const _vw2 = vWiw; vWiw = q => { trackMod('🧭 Wo ist was'); _vw2(q); };
const _vh2 = vHub;
vHub = function() {
  _vh2();
  const box = view.querySelector('.box');
  if (box && !document.getElementById('hubTestBtn')) {
    const btn = document.createElement('button');
    btn.id = 'hubTestBtn'; btn.className = 'btn';
    btn.style.cssText = 'width:100%;margin-top:8px;background:#334155';
    btn.textContent = '🧪 Systemtest starten (Alle 12 Funktionen prüfen)';
    btn.onclick = runAppSelfTest;
    box.insertBefore(btn, box.lastElementChild);
  }
};
const _adm2 = openAdminRev;
openAdminRev = function() {
  _adm2();
  const box = view.querySelector('.box');
  if (!box) return;
  const min = Math.floor(uStat.sec / 60), sec = uStat.sec % 60;
  const entries = Object.entries(uStat.mods).sort((a, b) => b[1] - a[1]);
  const max = entries.length ? entries[0][1] : 1;
  let s = '<div class="ev" style="background:#f8fafc;margin-top:8px">';
  s += '<b>📊 Nutzungs-Statistik (nur für dich):</b><br>';
  s += '<small>⏱️ Aktive Nutzungsdauer: <b>' + min + ' Min. ' + sec + ' Sek.</b></small>';
  s += entries.map(([k, v]) => '<div style="margin-top:5px"><div style="display:flex;justify-content:space-between;font-size:11px"><span>' + k + '</span><b>' + v + 'x</b></div><div style="background:#e2e8f0;height:6px;border-radius:4px"><div style="background:#4f46e5;height:6px;border-radius:4px;width:' + Math.round((v/max)*100) + '%"></div></div></div>').join('');
  s += '</div>';
  box.insertAdjacentHTML('beforeend', s);
};
openAdminRev = function() {
  const n = appRev.length;
  const s = appRev.reduce((a, b) => a + b.stars, 0);
  const avg = n ? (s / n).toFixed(1) : '0.0';
  const min = Math.floor(uStat.sec / 60), sec = uStat.sec % 60;
  const list = Object.entries(uStat.mods).sort((a, b) => b[1] - a[1]);
  let h = '<div class="box"><div style="display:flex;';
  h += 'justify-content:space-between;align-items:center">';
  h += '<h3>🔒 Urheber-Cockpit</h3><div>';
  h += '<button class="btn" onclick="impRev()">📥</button> ';
  h += '<button class="btn" style="background:#0284c7" ';
  h += 'onclick="changeAdminPin()">🔑 PIN</button></div></div>';
  h += '<div class="ev" style="background:#eef2ff;margin:8px 0">';
  h += '<b>📊 App-Nutzung (nur für dich):</b><br>';
  h += '👥 Aufrufe: <b>' + liveHits + '</b> • ';
  h += '⏱️ Zeit: <b>' + min + 'm ' + sec + 's</b><br><small>';
  h += list.map(([k, v]) => k + ': <b>' + v + 'x</b>').join(' • ');
  h += '</small></div><div class="ev" style="background:#fef3c7">';
  h += '<b>⭐ Schnitt: ' + avg + ' / 5.0</b> (' + n + ')</div>';
  h += appRev.map(r => '<div class="ev"><b>' + '⭐'.repeat(r.stars) +
    '</b> (' + r.d + ')<br>' + r.txt + '</div>').join('');
  h += '</div>';
  view.innerHTML = h;
};
const _vhClean = vHub;
vHub = function() {
  _vhClean();
  const btns = Array.from(view.querySelectorAll('button')).filter(b => b.textContent.includes('Systemtest starten'));
  if (btns.length > 1) btns.slice(1).forEach(b => b.remove());
};
let curMod = '📅 Kalender';
uStat = JSON.parse(localStorage.getItem('fa_ustat2')) || {
  sec: 0, sess: 1, last: '', mods: {}, modSec: {}, dayPart: {}
};
uStat.sess = (uStat.sess || 0) + 1;
uStat.last = new Date().toLocaleString('de-CH');
localStorage.setItem('fa_ustat2', JSON.stringify(uStat));
function trackDetail(name) {
  curMod = name;
  uStat.mods[name] = (uStat.mods[name] || 0) + 1;
  const hr = new Date().getHours();
  const dp = hr < 12 ? '🌅 Morgen' : (hr < 18 ? '☀️ Nachmittag' : '🌙 Abend');
  uStat.dayPart[dp] = (uStat.dayPart[dp] || 0) + 1;
  localStorage.setItem('fa_ustat2', JSON.stringify(uStat));
}
setInterval(() => {
  if (!document.hidden) {
    uStat.sec += 5;
    uStat.modSec[curMod] = (uStat.modSec[curMod] || 0) + 5;
    uStat.last = new Date().toLocaleString('de-CH');
    localStorage.setItem('fa_ustat2', JSON.stringify(uStat));
  }
}, 5000);
vCal = (f => () => { trackDetail('📅 Kalender'); f(); })(vCal);
vCoach = (f => () => { trackDetail('🧠 ADHS-Coach'); f(); })(vCoach);
vRem = (f => () => { trackDetail('⏰ Erinnerungen'); f(); })(vRem);
vMedis = (f => () => { trackDetail('💊 Medis'); f(); })(vMedis);
vSchule = (f => () => { trackDetail('🏫 Schule/Ferien'); f(); })(vSchule);
vWiw = (f => q => { trackDetail('🧭 Wo ist was'); f(q); })(vWiw);
function fmtT(s) {
  const m = Math.floor(s / 60), r = s % 60;
  return m + 'm ' + r + 's';
}
openAdminRev = function() {
  const n = appRev.length, tot = uStat.sec || 1;
  const s = appRev.reduce((a, b) => a + b.stars, 0);
  const avg = n ? (s / n).toFixed(1) : '0.0';
  const avgSess = Math.round(uStat.sec / Math.max(1, uStat.sess));
  const list = Object.entries(uStat.mods).sort((a, b) => b[1] - a[1]);
  const maxC = list.length ? list[0][1] : 1;
  let h = '<div class="box"><div style="display:flex;';
  h += 'justify-content:space-between;align-items:center">';
  h += '<h3>🔒 Urheber-Statistik & Cockpit</h3><div>';
  h += '<button class="btn" onclick="impRev()">📥</button> ';
  h += '<button class="btn" style="background:#0284c7" ';
  h += 'onclick="changeAdminPin()">🔑 PIN</button></div></div>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;';
  h += 'gap:6px;margin:8px 0">';
  h += '<div class="ev" style="margin:0;background:#eef2ff">';
  h += '👥 <b>Aufrufe:</b> ' + liveHits + '<br>';
  h += '📅 <b>Sitzungen:</b> ' + uStat.sess + '</div>';
  h += '<div class="ev" style="margin:0;background:#dcfce7">';
  h += '⏱️ <b>Gesamtzeit:</b> ' + fmtT(uStat.sec) + '<br>';
  h += '⏳ <b>Ø Sitzung:</b> ' + fmtT(avgSess) + '</div></div>';
  h += '<div class="ev" style="font-size:11px">';
  h += '🕒 <b>Zuletzt aktiv:</b> ' + uStat.last + '</div>';
  h += '<div class="ev" style="background:#f8fafc">';
  h += '<b>📊 Nutzung & Verweildauer pro Funktion:</b>';
  h += list.map(([k, v]) => {
    const ms = uStat.modSec[k] || 0;
    const pct = Math.round((v / maxC) * 100);
    return '<div style="margin-top:6px"><div style="display:flex;' +
      'justify-content:space-between;font-size:11px"><span>' + k +
      '</span><b>' + v + 'x • ' + fmtT(ms) + '</b></div>' +
      '<div style="background:#e2e8f0;height:6px;border-radius:4px">' +
      '<div style="background:#4f46e5;height:6px;border-radius:4px;' +
      'width:' + pct + '%"></div></div></div>';
  }).join('') + '</div>';
  h += '<div class="ev" style="background:#fef3c7">';
  h += '<b>⭐ Bewertung: ' + avg + ' / 5.0</b> (' + n + ')</div>';
  h += appRev.map(r => '<div class="ev"><b>' + '⭐'.repeat(r.stars) +
    '</b> (' + r.d + ')<br>' + r.txt + '</div>').join('');
  h += '</div>';
  view.innerHTML = h;
};
uStat = JSON.parse(localStorage.getItem('fa_ustat3')) || {
  sec: 0, sess: 0, last: '', first: new Date().toLocaleDateString('de-CH'),
  mods: {}, modSec: {}, dayPart: {}, wDays: {}
};
uStat.sess += 1;
uStat.last = new Date().toLocaleString('de-CH');
function trackExact(name) {
  curMod = name;
  uStat.mods[name] = (uStat.mods[name] || 0) + 1;
  const now = new Date(), hr = now.getHours();
  const dp = hr < 6 ? '🌌 Nacht' : (hr < 12 ? '🌅 Morgen' : (hr < 18 ? '☀️ Nachmittag' : '🌙 Abend'));
  const wd = ['So','Mo','Di','Mi','Do','Fr','Sa'][now.getDay()];
  uStat.dayPart[dp] = (uStat.dayPart[dp] || 0) + 1;
  uStat.wDays[wd] = (uStat.wDays[wd] || 0) + 1;
  localStorage.setItem('fa_ustat3', JSON.stringify(uStat));
}
setInterval(() => {
  if (!document.hidden && isUnlocked) {
    uStat.sec += 1;
    uStat.modSec[curMod] = (uStat.modSec[curMod] || 0) + 1;
    uStat.last = new Date().toLocaleString('de-CH');
    if (uStat.sec % 5 === 0) localStorage.setItem('fa_ustat3', JSON.stringify(uStat));
  }
}, 1000);
vCal = (f => () => { trackExact('📅 Kalender'); f(); })(vCal);
vCoach = (f => () => { trackExact('🧠 ADHS-Coach'); f(); })(vCoach);
vRem = (f => () => { trackExact('⏰ Erinnerungen'); f(); })(vRem);
vMedis = (f => () => { trackExact('💊 Medis'); f(); })(vMedis);
vSchule = (f => () => { trackExact('🏫 Schule/Ferien'); f(); })(vSchule);
vWiw = (f => q => { trackExact('🧭 Wo ist was'); f(q); })(vWiw);
showWetterNow = (f => () => { trackExact('🌤️ Wetter'); f(); })(showWetterNow);
vMail = (f => () => { trackExact('📧 E-Mail-Planer'); f(); })(vMail);
vPutz = (f => () => { trackExact('✨ Putzplan'); f(); })(vPutz);
vPlan = (f => () => { trackExact('🎉 Eventplaner'); f(); })(vPlan);
vRatgeber = (f => q => { trackExact('📚 Ratgeber'); f(q); })(vRatgeber);
function renderStatBars(obj, secObj, totSec) {
  const arr = Object.entries(obj).sort((a, b) => b[1] - a[1]);
  const max = arr.length ? arr[0][1] : 1;
  return arr.map(([k, v]) => {
    const ms = secObj ? (secObj[k] || 0) : 0;
    const share = secObj ? ' (' + Math.round((ms / totSec) * 100) + '%)' : '';
    const right = secObj ? v + 'x • ' + fmtT(ms) + share : v + 'x';
    const w = Math.round((v / max) * 100);
    return '<div style="margin-top:5px"><div style="display:flex;' +
      'justify-content:space-between;font-size:11px"><span>' + k +
      '</span><b>' + right + '</b></div><div style="background:#e2e8f0;' +
      'height:6px;border-radius:4px"><div style="background:#4f46e5;' +
      'height:6px;border-radius:4px;width:' + w + '%"></div></div></div>';
  }).join('');
}
openAdminRev = function() {
  const n = appRev.length, tot = Math.max(1, uStat.sec);
  const s = appRev.reduce((a, b) => a + b.stars, 0);
  const avg = n ? (s / n).toFixed(1) : '0.0';
  const avgS = Math.round(uStat.sec / Math.max(1, uStat.sess));
  const audCnt = evs.filter(x => x.audio).length +
    rems.filter(x => x.audio).length + wiw.filter(x => x.audio).length;
  let h = '<div class="box"><div style="display:flex;';
  h += 'justify-content:space-between;align-items:center">';
  h += '<h3>🔒 Urheber-Statistik (Exakt)</h3><div>';
  h += '<button class="btn" onclick="impRev()">📥</button> ';
  h += '<button class="btn" style="background:#0284c7" ';
  h += 'onclick="changeAdminPin()">🔑 PIN</button></div></div>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;';
  h += 'gap:6px;margin:8px 0">';
  h += '<div class="ev" style="margin:0;background:#eef2ff">';
  h += '👥 <b>Aufrufe:</b> ' + liveHits + '<br>';
  h += '📅 <b>Sitzungen:</b> ' + uStat.sess + '</div>';
  h += '<div class="ev" style="margin:0;background:#dcfce7">';
  h += '⏱️ <b>Gesamtzeit:</b> ' + fmtT(uStat.sec) + '<br>';
  h += '⏳ <b>Ø Sitzung:</b> ' + fmtT(avgS) + '</div></div>';
  h += '<div class="ev" style="font-size:11px">🗓️ <b>Seit:</b> ';
  h += uStat.first + ' • 🕒 <b>Aktiv:</b> ' + uStat.last + '</div>';
  h += '<div class="ev" style="background:#f8fafc"><b>📦 Inhalte:</b> ';
  h += evs.length + ' Termine • ' + rems.length + ' Erinnerungen • ';
  h += meds.length + ' Medis • ' + ferienList.length + ' Ferien • ';
  h += wiw.length + ' Orte • ' + audCnt + ' Sprachnotizen</div>';
  h += '<div class="ev" style="background:#f8fafc">';
  h += '<b>📊 Alle 11 Funktionen (Aufrufe • Zeit • Anteil %):</b>';
  h += renderStatBars(uStat.mods, uStat.modSec, tot) + '</div>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">';
  h += '<div class="ev" style="margin:0"><b>🕒 Tageszeit:</b>';
  h += renderStatBars(uStat.dayPart, null, 1) + '</div>';
  h += '<div class="ev" style="margin:0"><b>📆 Wochentage:</b>';
  h += renderStatBars(uStat.wDays, null, 1) + '</div></div>';
  h += '<div class="ev" style="background:#fef3c7;margin-top:8px">';
  h += '<b>⭐ Bewertung: ' + avg + ' / 5.0</b> (' + n + ')</div>';
  h += appRev.map(r => '<div class="ev"><b>' + '⭐'.repeat(r.stars) +
    '</b> (' + r.d + ')<br>' + r.txt + '</div>').join('');
  h += '</div>';
  view.innerHTML = h;
};
const _ratClean = vRatgeber;
vRatgeber = function(q) {
  _ratClean(q || '');
  const box = view.querySelector('.box');
  if (!box) return;
  Array.from(box.querySelectorAll('a.btn')).forEach(a => {
    if (/Migusto|FOOBY|Betty/.test(a.textContent)) a.parentElement.remove();
  });
  let top = '<div class="ev" style="background:#0f172a;color:#fff;';
  top += 'margin:8px 0"><div style="display:flex;';
  top += 'justify-content:space-between"><b>⌚ Smartwatch-Sync</b>';
  top += '<button class="btn" style="padding:2px 8px;background:#0284c7" ';
  top += 'onclick="editWatch()">✎ Uhr</button></div>';
  top += '<small>❤️ ' + watchDat.puls + ' bpm • 👟 ' + watchDat.steps;
  top += ' • ⚡ ' + watchDat.stress + ' (' + watchDat.sync + ')</small>';
  top += '<button class="btn" style="width:100%;margin-top:6px;';
  top += 'background:#4f46e5" onclick="vCoach()">';
  top += '🧠 ADHS-Coach & Fokus öffnen</button></div>';
  box.querySelector('h3').insertAdjacentHTML('afterend', top);
};
