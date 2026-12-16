let rCtx = null, rAlarmLoop = null;
function initRAudio(){ try{ if(!rCtx) rCtx=new(window.AudioContext||window.webkitAudioContext)(); if(rCtx.state==='suspended') rCtx.resume(); }catch(e){} }
document.addEventListener('touchstart', initRAudio, {passive:true});
document.addEventListener('click', initRAudio, {passive:true});

window.playRemSound = function(tone='marimba'){
  if(tone === 'none') return;
  initRAudio(); if(!rCtx) return;
  const map = { marimba:[523,659,784,1046], iphone:[587,784,659,880], gong:[440,554,659], alarm:[880,660,880,660] };
  (map[tone] || map.marimba).forEach((f, i) => {
    const o = rCtx.createOscillator(), g = rCtx.createGain();
    o.type = tone === 'alarm' ? 'square' : 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0.32, rCtx.currentTime + i * 0.2);
    g.gain.exponentialRampToValueAtTime(0.001, rCtx.currentTime + i * 0.2 + 0.18);
    o.connect(g); g.connect(rCtx.destination); o.start(rCtx.currentTime + i * 0.2); o.stop(rCtx.currentTime + i * 0.2 + 0.19);
  });
};

window.fireRemAlarm = function(title, time, tone){
  if(rAlarmLoop) clearInterval(rAlarmLoop);
  playRemSound(tone);
  rAlarmLoop = setInterval(() => playRemSound(tone), 3500);
  let p = document.getElementById('remPopBox') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'remPopBox',style:'position:fixed;top:14px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;border:2px solid #4f46e5;padding:14px;border-radius:16px;z-index:9999;box-shadow:0 12px 30px rgba(0,0,0,.4);width:92vw;max-width:390px'}));
  p.style.display = 'block';
  p.innerHTML = '<b style="color:#a5b4fc">⏰ Erinnerung ('+time+' Uhr)</b><div style="font-size:14px;margin:4px 0 10px">'+title+'</div><div style="display:flex;gap:8px"><button onclick="clearInterval(rAlarmLoop);rAlarmLoop=null;remPopBox.style.display=\'none\';setTimeout(()=>fireRemAlarm(\''+title.replace(/'/g,'')+'\',\''+time+'\',\''+tone+'\'),300000)" style="flex:1;background:#334155;color:#fff;border:none;padding:8px;border-radius:10px;font-weight:700">💤 +5 Min.</button><button onclick="clearInterval(rAlarmLoop);rAlarmLoop=null;remPopBox.style.display=\'none\'" style="flex:1;background:#e11d48;color:#fff;border:none;padding:8px;border-radius:10px;font-weight:700">⏹ Stopp</button></div>';
};

window.vRem = function(){
  const tNames = {marimba:'🎶 Marimba', iphone:'📱 iPhone-Ton', gong:'🎵 Gong', alarm:'⏰ Wecker', none:'🔕 Stumm'};
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>⏰ Erinnerungen & Wecker</h3><button class="btn" onclick="openRemToneCard()">+ Erinnerung</button></div>';
  rems.forEach((x, i) => {
    const tn = x.tone || 'marimba';
    h += '<div class="ev" style="display:block;padding:10px;margin-bottom:8px;opacity:'+(x.ok?.55:1)+'"><div style="display:flex;justify-content:space-between;align-items:center"><label style="display:flex;gap:8px;flex:1;cursor:pointer"><input type="checkbox" '+(x.ok?'checked':'')+' onchange="rems['+i+'].ok=!rems['+i+'].ok;localStorage.setItem(\'fa_remlist_v1\',JSON.stringify(rems));vRem()"><b>'+x.t+'</b></label><div style="display:flex;gap:4px"><button class="btn" style="padding:3px 7px;background:#0284c7" onclick="openRemToneCard('+i+')">✎</button><button class="btn" style="padding:3px 7px;background:#e11d48" onclick="rems.splice('+i+',1);localStorage.setItem(\'fa_remlist_v1\',JSON.stringify(rems));vRem()">🗑️</button></div></div>';
    h += '<div style="font-size:11px;margin-top:6px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:5px"><span>⏰ <b>'+x.time+'</b> • '+(tNames[tn]||'🎶 Marimba')+'</span><div style="display:flex;gap:4px"><button class="btn" style="padding:3px 8px;background:#16a34a" onclick="fireRemAlarm(\''+x.t.replace(/'/g,'')+'\',\''+x.time+'\',\''+tn+'\')">🔊 Test</button><button class="btn" style="padding:3px 8px;background:#4f46e5" onclick="evs.push({id:Date.now(),d:getWeek().todayIdx,s:\''+x.time+'\',e:\'18:00\',t:\'⏰ '+x.t+'\'});save();vCal()">📅</button></div></div></div>';
  });
  view.innerHTML = h + '</div>';
};

window.openRemToneCard = function(idx = null){
  const it = idx !== null ? rems[idx] : {id:Date.now(), t:'', time:'08:30', mode:'0', tone:'marimba', ok:false};
  showCard(idx !== null ? '✎ Erinnerung & Wecker bearbeiten' : '⏰ Neue Erinnerung mit Wecker',
    '<input id="rtTxt" value="'+it.t+'" placeholder="Erinnerung / Aufgabe..." style="width:100%;padding:9px;margin-bottom:8px">' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px"><div><small>Uhrzeit</small><input id="rtTime" type="time" value="'+it.time+'" style="width:100%;padding:7px"></div><div><small>Wann erinnern?</small><select id="rtMode" style="width:100%;padding:8px"><option value="0"'+(it.mode==='0'?' selected':'')+'>⏰ Pünktlich</option><option value="15"'+(it.mode==='15'?' selected':'')+'>⏰ 15 Min. vorher</option><option value="allday"'+(it.mode==='allday'?' selected':'')+'>☀️ Ganztägig (08:00)</option></select></div></div>' +
    '<div style="display:flex;gap:6px;margin-bottom:12px"><select id="rtTone" onchange="playRemSound(this.value)" style="flex:1;padding:8px"><option value="marimba"'+(it.tone==='marimba'?' selected':'')+'>🎶 Marimba-Melodie</option><option value="iphone"'+(it.tone==='iphone'?' selected':'')+'>📱 iPhone-Dreiklang</option><option value="gong"'+(it.tone==='gong'?' selected':'')+'>🎵 Sanfter Gong</option><option value="alarm"'+(it.tone==='alarm'?' selected':'')+'>⏰ Lauter Wecker</option><option value="none"'+(it.tone==='none'?' selected':'')+'>🔕 Stumm (nur Banner)</option></select><button type="button" class="btn" style="background:#16a34a" onclick="playRemSound(rtTone.value)">🔊</button></div>' +
    '<button class="btn" style="width:100%" onclick="if(rtTxt.value.trim()){const o={id:'+it.id+',t:rtTxt.value.trim(),time:rtTime.value,mode:rtMode.value,tone:rtTone.value,ok:false};if('+idx+'!==null)rems['+idx+']=o;else rems.unshift(o);localStorage.setItem(\'fa_remlist_v1\',JSON.stringify(rems));modal.style.display=\'none\';vRem()}">✓ Speichern & Wecker aktivieren</button>');
};

setInterval(() => {
  const now = new Date(), dStr = now.toISOString().split('T')[0], cMin = now.getHours()*60 + now.getMinutes();
  const fired = JSON.parse(localStorage.getItem('fa_rt_fired') || '{}');
  rems.filter(x => !x.ok && x.time).forEach(x => {
    const [hh, mm] = x.time.split(':').map(Number), sMin = hh*60 + mm;
    const trs = x.mode === 'allday' ? [480, sMin] : (x.mode === '15' ? [sMin - 15] : [sMin]);
    trs.forEach((tr, ti) => {
      const k = dStr + '_' + x.id + '_' + ti;
      if(cMin === tr && !fired[k]){ fired[k] = 1; localStorage.setItem('fa_rt_fired', JSON.stringify(fired)); fireRemAlarm(x.t, x.time, x.tone || 'marimba'); }
    });
  });
}, 5000);
