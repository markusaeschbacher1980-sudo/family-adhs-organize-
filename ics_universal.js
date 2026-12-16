window.openKlappBox = function(){
  const uKlapp = ['https:/', 'app.klapp.mobi'].join('/');
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:420px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>🏫 Schule & Kalender-Import (.ics)</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div><a href="'+uKlapp+'" target="_blank" class="btn" style="display:block;text-align:center;background:#0284c7;padding:10px;margin-bottom:10px;text-decoration:none">🔗 Klapp Web-App öffnen ↗</a><div style="background:#f8fafc;border:2px dashed #4f46e5;padding:12px;border-radius:12px;margin-bottom:10px"><b style="font-size:12px">📥 Kalender-Datei (.ics / .ical) wählen:</b><input type="file" accept=".ics,.ical,text/calendar,text/plain" onchange="parseUniversalIcs(this)" style="margin-top:8px;width:100%"></div><div id="icsStatus" style="font-size:12px;font-weight:700;margin-bottom:8px"></div><button class="btn" style="width:100%;background:#94a3b8" onclick="modal.style.display=\'none\'">Schliessen</button></div>';
};

window.parseUniversalIcs = async function(inp){
  const st = document.getElementById('icsStatus'); if(!inp.files||!inp.files[0]) return;
  const raw = (await inp.files[0].text()).replace(/\r\n[ \t]/g,'').replace(/\n[ \t]/g,'');
  const blocks = raw.split('BEGIN:VEVENT').slice(1); let added = 0;
  blocks.forEach((b, i) => {
    const sumM = b.match(/SUMMARY(?:;[^:]*)?:([^\r\n]+)/), dtS = b.match(/DTSTART(?:;[^:]*)?:(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/);
    if(dtS){ const dObj=new Date(Number(dtS[1]),Number(dtS[2])-1,Number(dtS[3]),12); evs.push({id:Date.now()+i,d:(dObj.getDay()+6)%7,s:dtS[4]?dtS[4]+':'+dtS[5]:'08:00',e:dtS[4]?String(Math.min(Number(dtS[4])+2,23)).padStart(2,'0')+':'+dtS[5]:'17:00',t:'🏫 '+(sumM?sumM[1].trim():'Termin')+' ('+dtS[3]+'.'+dtS[2]+'.)',c:'#dcfce7',b:'#16a34a'}); added++; }
  });
  if(typeof save==='function') save(); st.style.color='#16a34a'; st.textContent='✅ '+added+' Termine importiert!';
  setTimeout(()=>{ document.getElementById('modal').style.display='none'; if(typeof vCal==='function')vCal(); }, 1000);
};
