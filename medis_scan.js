let mList = JSON.parse(localStorage.getItem('fa_medis_v2')) || [
  {n:'ADHS-Medi (30mg)', v:24, d:1, t:'07:30'},
  {n:'Vitamin D3 Tropfen', v:5, d:1, t:'08:00'}
];
function saveM2(){ localStorage.setItem('fa_medis_v2', JSON.stringify(mList)); }

window.vMedis = function(){
  let h = '<div class="box" style="max-width:680px;margin:0 auto"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><h3>💊 Medis-Countdown & Scanner</h3><button class="btn" onclick="openAddMedi()">+ Neues Medi</button></div>';
  h += '<input id="scFile" type="file" accept="image/*" style="display:none" onchange="showScanResult(this)"><button class="btn" style="background:#2e6f40;width:100%;padding:11px;margin-bottom:12px" onclick="scFile.click()">📷 Rezept / Putzplan / Dokument scannen</button><div id="scBox"></div>';
  mList.forEach((m,i) => {
    const daysLeft = Math.floor(m.v / (m.d || 1));
    const low = daysLeft <= 5;
    h += '<div class="ev" style="padding:11px;display:flex;justify-content:space-between;align-items:center;'+(low?'background:#fee2e2;border-color:#e11d48':'')+'">';
    h += '<div><b>💊 '+m.n+'</b><div style="font-size:12px;margin-top:3px">⏰ '+m.t+' • Vorrat: <b>'+m.v+' Stk.</b> • ⏳ Reicht noch <b>'+daysLeft+' Tage</b> '+(low?'⚠️ Nachbestellen!':'')+'</div></div>';
    h += '<div style="display:flex;gap:5px"><button class="btn" onclick="if(mList['+i+'].v>0)mList['+i+'].v--;saveM2();vMedis()">✓ Genommen</button><button class="btn" style="background:#64748b" onclick="mList['+i+'].v+=30;saveM2();vMedis()">+30</button></div></div>';
  });
  document.getElementById('view').innerHTML = h + '</div>';
};

window.openAddMedi = function(){
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:340px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>💊 Neues Medikament</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div><input id="mn" placeholder="Name & Dosis..." style="width:100%;padding:8px;margin-bottom:8px"><input id="mv" type="number" value="30" placeholder="Packungsgrösse (Stk.)" style="width:100%;padding:8px;margin-bottom:8px"><input id="mt" type="time" value="07:30" style="width:100%;padding:8px;margin-bottom:10px"><div style="display:flex;gap:6px"><button class="btn" style="flex:1" onclick="if(mn.value){mList.push({n:mn.value,v:Number(mv.value)||30,d:1,t:mt.value});saveM2();modal.style.display=\'none\';vMedis()}">✓ Speichern</button><button class="btn" style="background:#94a3b8" onclick="modal.style.display=\'none\'">Abbrechen</button></div></div>';
};

window.showScanResult = function(inp){
  if(!inp.files || !inp.files[0]) return;
  const u = URL.createObjectURL(inp.files[0]);
  document.getElementById('scBox').innerHTML = '<div style="background:#faf3dd;padding:12px;border-radius:12px;margin-bottom:12px;text-align:center"><img src="'+u+'" style="max-height:130px;border-radius:8px;margin-bottom:8px"><br><b>Scan erfasst! Als was speichern?</b><div style="display:flex;gap:6px;justify-content:center;margin-top:8px"><button class="btn" onclick="openAddMedi()">💊 Medikament</button><button class="btn" style="background:#2e6f40" onclick="editEv()">📅 Termin</button><button class="btn" style="background:#94a3b8" onclick="scBox.innerHTML=\'\'">✕</button></div></div>';
};
