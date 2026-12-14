let mDay=14, mMonth=11, mYear=2026;
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const closeM=()=>{try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}document.getElementById("modal").style.display="none"};
let cfg=ld("o8_cfg",{name:"Markus",job:"Veloplus",mail:"",kw:"Einsatzplan, Ferien",theme:"#d97706",size:100});
let kats=ld("o8_kats",[{c:"#e2001a",n:"🔴 Einsatzplan",v:true},{c:"#16a34a",n:"🌴 Ferien & Frei",v:true},{c:"#0d9488",n:"👨‍👩‍👧 Familie",v:true},{c:"#d97706",n:"✨ Putzplan",v:true}]);
let evs=ld("o8_evs",[{d:0,h:8,dur:9,t:"08:00-17:00 VELOPLUS+ Schicht",c:"#e2001a"},{d:0,h:8,dur:3,t:"08:30-11:30 ✨ Putzplan 114m²",c:"#d97706"},{d:2,h:8,dur:9,t:"08:00-17:00 VELOPLUS+ Schicht",c:"#e2001a"},{d:4,h:8,dur:9,t:"08:00-17:00 VELOPLUS+ Schicht",c:"#e2001a"},{d:5,h:8,dur:10,t:"08:00-18:00 🌴 Ferien",c:"#16a34a"}]);

function vCal(){
  const mN=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  const dN=["Mo","Di","Mi","Do","Fr","Sa","So"],dow=(new Date(mYear,mMonth,mDay).getDay()+6)%7;
  const fDow=(new Date(mYear,mMonth,1).getDay()+6)%7,dInM=new Date(mYear,mMonth+1,0).getDate(),mon=new Date(mYear,mMonth,mDay-dow);
  let s='<div class="box"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><b>'+mN[mMonth]+' '+mYear+'</b><div><button class="btn-g" onclick="mMonth--;if(mMonth<0){mMonth=11;mYear--;}mDay=1;vCal()">◀</button> <button class="btn-g" onclick="mMonth++;if(mMonth>11){mMonth=0;mYear++;}mDay=1;vCal()">▶</button></div></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center;font-size:11px;margin-bottom:10px">';
  ["M","D","M","D","F","S","S"].forEach(x=>s+='<b>'+x+'</b>');
  for(let e=0;e<fDow;e++)s+='<span></span>';
  for(let d=1;d<=dInM;d++)s+='<div onclick="mDay='+d+';vCal()" style="padding:4px 0;cursor:pointer;border-radius:8px;'+(d===mDay?'background:#d97706;color:#fff;font-weight:800':'')+'">'+d+'</div>';
  s+='</div><b>Spalten</b><br><br>'+kats.map((k,i)=>'<div style="padding:5px;margin-bottom:4px;border-radius:8px;background:#faf3dd;border-left:4px solid '+k.c+';font-size:12px"><label><input type="checkbox" '+(k.v?'checked':'')+' onchange="kats['+i+'].v=!kats['+i+'].v;sv(\'o8_kats\',kats);vCal()"> '+k.n+'</label></div>').join('')+'</div>';

  let m='<div class="box"><div style="display:flex;justify-content:space-between;margin-bottom:8px;gap:5px;flex-wrap:wrap"><div><button class="btn" onclick="openNewEv('+dow+')">+ Termin</button> <button class="btn" style="background:#e2001a" onclick="syncMail()">🔴 Einsatzplan Sync</button></div><b>'+mN[mMonth]+' '+mYear+'</b></div><div class="wgrid"><div class="whdr">MEZ</div>';
  for(let i=0;i<7;i++){const cur=new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+i);m+='<div class="whdr" style="'+(i===dow?'background:#fef3c7;color:#b45309':'')+'">'+dN[i]+' '+cur.getDate()+'.</div>';}
  const off=kats.filter(k=>!k.v).map(k=>k.c);
  for(let hr=6;hr<=21;hr++){
    m+='<div class="cell" style="text-align:right;padding-right:4px;color:#78716c">'+hr+':00</div>';
    for(let d=0;d<7;d++){
      const inn=evs.filter(e=>e.d===d&&e.h===hr&&!off.includes(e.c)).map(e=>'<div style="position:absolute;left:2px;right:2px;top:2px;height:'+Math.max(e.dur*36-3,24)+'px;z-index:10;background:'+(e.c==='#e2001a'?'rgba(226,0,26,.18)':'rgba(217,119,6,.18)')+';border-left:4px solid '+e.c+';border-radius:6px;padding:3px;font-size:9px;font-weight:700;overflow:hidden">'+e.t+'</div>').join('');
      m+='<div class="cell" style="'+(d===dow?'background:rgba(254,243,199,.4)':'')+'">'+inn+'</div>';
    }
  }
  const dEvs=evs.filter(e=>e.d===dow&&!off.includes(e.c));
  let r='<div class="box"><b style="color:#d97706">✓ Mein Tag ('+dN[dow]+', '+mDay+'. '+mN[mMonth]+')</b><br><br>'+(dEvs.length?dEvs.map(e=>'<div class="ev" style="border-color:'+e.c+'"><b>'+e.t+'</b></div>').join(''):'<small>Keine Termine.</small>')+'</div>';
  document.getElementById("view").innerHTML='<div class="grid3">'+s+m+'</div></div>'+r+'</div>';
}

function openNewEv(d){
  const m=document.getElementById("modal"); m.style.display="flex";
  m.innerHTML='<div class="box" style="max-width:360px;width:100%"><button class="xbtn" onclick="closeM()">✕</button><b>Termin / Ferien</b><input id="nTit" placeholder="Titel..." style="width:100%;padding:7px;margin:8px 0"><div style="display:flex;gap:6px;margin-bottom:8px"><input id="nS" type="time" value="08:00"><input id="nE" type="time" value="17:00"></div><select id="nKat" style="width:100%;padding:7px;margin-bottom:8px">'+kats.map(k=>'<option value="'+k.c+'">'+k.n+'</option>').join('')+'</select><button class="btn" style="width:100%" onclick="if(nTit.value){const a=+nS.value.split(\':\')[0],b=+nE.value.split(\':\')[0];evs.push({d:'+d+',h:a,dur:Math.max(b-a,1),t:nS.value+\'–\'+nE.value+\' \'+nTit.value,c:nKat.value});sv(\'o8_evs\',evs);closeM();vCal()}">Speichern</button></div>';
}

function syncMail(){
  const t=prompt("Mail-Zeilen (z.B. Do 08:00-17:00, So Ferien):"); if(!t) return;
  const mp={mo:0,di:1,mi:2,do:3,fr:4,sa:5,so:6};
  t.split(",").forEach(x=>{const m=x.toLowerCase().match(/\b(mo|di|mi|do|fr|sa|so)\b/);if(m)evs.push({d:mp[m[1]],h:8,dur:9,t:x.trim(),c:x.toLowerCase().includes("ferien")?"#16a34a":"#e2001a"});});
  sv("o8_evs",evs); vCal();
}
