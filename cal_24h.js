window.vCal = function(){
  const tage=['Mo 14.','Di 15.','Mi 16.','Do 17.','Fr 18.','Sa 19.','So 20.'], list=[...evs];
  if(sortF) list.sort((a,b)=>(a.b||'').localeCompare(b.b||''));
  let h='<div class="box"><div style="display:flex;gap:6px;margin-bottom:10px"><button class="btn" onclick="editEv()">+ Termin</button><button class="btn" style="background:#7c3aed" onclick="sortF=!sortF;vCal()">🎨 Farbe</button></div><div style="display:grid;grid-template-columns:48px repeat(7,1fr);min-width:600px"><div><b>24H</b></div>';
  tage.forEach((t,i)=>h+='<div style="font-weight:700;padding:5px;text-align:center;'+(i===1?'background:#fef3c7;color:#b45309;border-radius:8px':'')+'">'+t+'</div>');
  h+='<div>'; for(let hr=0;hr<=23;hr++) h+='<div style="height:40px;border-top:1px solid #eee;padding:4px;font-size:11px">'+String(hr).padStart(2,'0')+':00</div>'; h+='</div>';
  for(let d=0;d<7;d++){
    h+='<div style="position:relative;border-left:1px solid #eee;height:960px">';
    for(let hr=0;hr<=23;hr++) h+='<div style="height:40px;border-top:1px solid #eee;cursor:pointer" onclick="editEv(null,'+d+','+hr+')"></div>';
    list.filter(x=>x.d===d).forEach(x=>{ const p1=x.s.split(':'),p2=x.e.split(':'),h1=Number(p1[0])+Number(p1[1])/60,h2=Number(p2[0])+Number(p2[1])/60; h+='<div onclick="editEv('+x.id+')" style="position:absolute;left:3px;right:3px;top:'+(h1*40)+'px;height:'+Math.max((h2-h1)*40,22)+'px;background:'+(x.c||'#fef3c7')+';border-left:4px solid '+(x.b||'#ea8c1e')+';border-radius:8px;padding:3px 6px;font-size:11px;font-weight:700;cursor:pointer;overflow:hidden">'+x.s+'–'+x.e+'<br>'+x.t+'</div>'; });
    h+='</div>';
  }
  document.getElementById('view').innerHTML=h+'</div></div>';
};
vCal();
