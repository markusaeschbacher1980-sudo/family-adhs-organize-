let evs = JSON.parse(localStorage.getItem('fa_evs_v1')) || [
  {id:1, d:1, h:9, s:'09:00', e:'18:00', t:'VELOPLUS+ Clinic Normal', c:'#fee2e2', b:'#e11d48'},
  {id:2, d:2, h:8, s:'08:00', e:'17:00', t:'🌴 Ferien', c:'#dcfce7', b:'#16a34a'},
  {id:3, d:3, h:8, s:'08:00', e:'17:00', t:'🌴 Ferien', c:'#dcfce7', b:'#16a34a'},
  {id:4, d:4, h:9, s:'09:00', e:'13:00', t:'VELOPLUS+ Clinic Vormittag', c:'#fee2e2', b:'#e11d48'}
];
function save(){ localStorage.setItem('fa_evs_v1', JSON.stringify(evs)); }

function vCal(){
  const tage = ['Mo 14.','Di 15.','Mi 16.','Do 17.','Fr 18.','Sa 19.','So 20.'];
  let h = '<div class="box"><div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn" onclick="editEv()">+ Termin</button><button class="btn" style="background:#e11d48" onclick="openPdfSync()">📄 Timetool PDF Sync</button></div>';
  h += '<div style="display:grid;grid-template-columns:48px repeat(7,1fr);min-width:600px"><div><b>MEZ</b></div>';
  tage.forEach((t,i) => h += '<div style="font-weight:700;padding:5px;text-align:center;'+(i===1?'background:#fef3c7;color:#b45309;border-radius:8px':'')+'">'+t+'</div>');
  for(let hr=7; hr<=19; hr++){
    h += '<div style="border-top:1px solid #eee;padding:4px;font-size:11px">'+String(hr).padStart(2,'0')+':00</div>';
    for(let d=0; d<7; d++){
      const hits = evs.filter(x => x.d===d && x.h===hr);
      h += '<div style="border-top:1px solid #eee;border-left:1px solid #eee;height:44px;padding:2px;cursor:pointer" onclick="if(event.target===this)editEv(null,'+d+','+hr+')">' +
        hits.map(x => '<div class="ev" onclick="editEv('+x.id+')" style="background:'+(x.c||'#fef3c7')+';border-color:'+(x.b||'#ea8c1e')+'">'+x.s+'–'+x.e+' '+x.t+'</div>').join('') + '</div>';
    }
  }
  document.getElementById('view').innerHTML = h + '</div>';
}
