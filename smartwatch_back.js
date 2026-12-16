let swCfg = JSON.parse(localStorage.getItem('fa_watch_all')) || {linked:false, brand:'Garmin', model:'Venu / Forerunner', sleep:7.5, stress:25, bb:72};
function saveSw(){ localStorage.setItem('fa_watch_all', JSON.stringify(swCfg)); }

window.vSmartwatch = function(){
  const brands = ['Garmin','Apple Watch','Samsung Galaxy Watch','Fitbit','Polar','Suunto','Withings / Whoop'];
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>⌚ Smartwatch & Kopplung</h3><span style="padding:4px 10px;border-radius:12px;font-size:12px;font-weight:800;background:'+(swCfg.linked?'#dcfce7;color:#166534':'#fee2e2;color:#991b1b')+'">'+(swCfg.linked?'🟢 Gekoppelt ('+swCfg.brand+')':'⚪ Nicht gekoppelt')+'</span></div>';
  h += '<div class="ev" style="background:#f8fafc;padding:12px"><small><b>Smartwatch-Marke wählen:</b></small><select onchange="swCfg.brand=this.value;saveSw();vSmartwatch()" style="width:100%;padding:8px;margin:6px 0">' + brands.map(b=>'<option'+(b===swCfg.brand?' selected':'')+'>'+b+'</option>').join('') + '</select>';
  h += '<input value="'+swCfg.model+'" onchange="swCfg.model=this.value;saveSw()" placeholder="Modellname..." style="width:100%;padding:8px;margin-bottom:8px">';
  h += '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn" style="background:'+(swCfg.linked?'#e11d48':'#16a34a')+'" onclick="swCfg.linked=!swCfg.linked;saveSw();vSmartwatch()">'+(swCfg.linked?'🔌 Trennen':'🔗 Jetzt koppeln')+'</button>';
  h += '<button class="btn" style="background:#0284c7" onclick="if(navigator.bluetooth){navigator.bluetooth.requestDevice({acceptAllDevices:true}).then(d=>{swCfg.linked=true;swCfg.model=d.name||swCfg.model;saveSw();vSmartwatch()}).catch(()=>{})}else{swCfg.linked=true;saveSw();vSmartwatch()}">📡 Bluetooth-Uhr suchen</button></div></div>';
  h += '<div class="ev" style="background:#fef3c7;border-color:#d97706;padding:12px;margin-top:8px"><b>📊 Gesundheitsdaten:</b> 😴 <b>'+swCfg.sleep+'h</b> Schlaf • ⚡ <b>'+swCfg.stress+'/100</b> Stress • 🔋 <b>'+swCfg.bb+'%</b> Energie <button class="btn" style="padding:4px 9px;margin-left:6px" onclick="openSwEdit()">✎ Werte</button></div></div>';
  view.innerHTML = h;
};

window.openSwEdit = function(){
  showCard('⌚ Smartwatch-Werte bearbeiten', '<input id="swM" value="'+swCfg.model+'" placeholder="Modell..." style="width:100%;padding:9px;margin-bottom:8px"><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:12px"><div><small>Schlaf (h)</small><input id="swSl" type="number" step="0.5" value="'+swCfg.sleep+'" style="width:100%;padding:7px"></div><div><small>Stress</small><input id="swSt" type="number" value="'+swCfg.stress+'" style="width:100%;padding:7px"></div><div><small>Energie %</small><input id="swBb" type="number" value="'+swCfg.bb+'" style="width:100%;padding:7px"></div></div><button class="btn" style="width:100%" onclick="swCfg.model=swM.value;swCfg.sleep=Number(swSl.value)||7.5;swCfg.stress=Number(swSt.value)||25;swCfg.bb=Number(swBb.value)||70;saveSw();modal.style.display=\'none\';vSmartwatch()">✓ Speichern</button>');
};

(function(){
  const p = document.getElementById('pnl');
  if(p && !document.getElementById('swBackBtn')){
    const b = document.createElement('button'); b.id = 'swBackBtn'; b.textContent = '⌚ Smartwatch koppeln (Garmin, Apple...)';
    b.onclick = () => { drw.style.display = 'none'; vSmartwatch(); };
    p.insertBefore(b, p.lastElementChild);
  }
})();
