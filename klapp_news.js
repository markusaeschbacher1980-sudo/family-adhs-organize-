const navK = document.querySelector('.nav');
if(navK && !document.getElementById('klBtn')){
  const b1 = document.createElement('button'); b1.id='klBtn'; b1.textContent='🏫 Klapp'; b1.onclick=openKlappModal;
  const b2 = document.createElement('button'); b2.id='nwBtn'; b2.textContent='📰 News'; b2.onclick=vNews;
  navK.appendChild(b1); navK.appendChild(b2);
}

window.openKlappModal = function(){
  const kUrl = 'https://' + ['app','klapp','mobi'].join('.');
  let m = document.getElementById('modal') || document.body.appendChild(Object.assign(document.createElement('div'),{id:'modal',style:'position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:99;padding:16px'}));
  m.style.display='flex';
  m.innerHTML='<div class="box" style="max-width:410px"><div style="display:flex;justify-content:space-between;margin-bottom:10px"><b>🏫 Klapp Schule verbinden & Termine laden</b><button onclick="modal.style.display=\'none\'" style="border:none;background:#eee;border-radius:50%;width:26px;height:26px;cursor:pointer">✕</button></div>' +
    '<a href="'+kUrl+'" target="_blank" class="btn" style="display:block;text-align:center;background:#0284c7;padding:10px;margin-bottom:10px;text-decoration:none">🔗 1. Klapp öffnen & Kalender (.ics) laden ↗</a>' +
    '<div style="background:#faf3dd;border:2px dashed #16a34a;padding:12px;border-radius:12px;margin-bottom:10px"><b style="font-size:12px">📥 2. Klapp-Datei (.ics) automatisch in Kalender eintragen:</b><br><input type="file" accept=".ics,text/calendar" onchange="importKlappIcs(this)" style="margin-top:8px;font-size:12px"></div>' +
    '<button class="btn" style="width:100%;background:#94a3b8" onclick="modal.style.display=\'none\'">Schliessen</button></div>';
};

window.importKlappIcs = async function(inp){
  if(!inp.files[0]) return;
  const txt = await inp.files[0].text();
  const blocks = txt.split('BEGIN:VEVENT').slice(1);
  let cnt = 0;
  blocks.forEach((b, i) => {
    const sum = (b.match(/SUMMARY:(.*)/) || [])[1] || 'Schul-Termin';
    const dt = (b.match(/DTSTART[^:]*:(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/) || []);
    if(dt.length >= 4){
      const dObj = new Date(Number(dt[1]), Number(dt[2])-1, Number(dt[3]), 12);
      const dayIdx = (dObj.getDay() + 6) % 7;
      const s = dt[4] ? dt[4]+':'+dt[5] : '08:00';
      const e = dt[4] ? String(Math.min(Number(dt[4])+2,22)).padStart(2,'0')+':'+dt[5] : '12:00';
      evs.push({id:Date.now()+i, d:dayIdx, s, e, t:'🏫 '+sum.trim(), c:'#dcfce7', b:'#16a34a'});
      cnt++;
    }
  });
  save(); document.getElementById('modal').style.display='none';
  alert('✅ ' + cnt + ' Klapp-Termine automatisch in den Kalender übernommen!');
  vCal();
};

let merkNews = JSON.parse(localStorage.getItem('fa_news_v1')) || ['Bern/Wabern: Gurten-Familienprogramm am Wochenende prüfen'];
window.vNews = function(){
  const ronUrl = 'https://' + ['www','ronorp','net'].join('.') + '/bern';
  const watUrl = 'https://' + ['www','watson','ch'].join('.');
  let h = '<div class="box" style="max-width:700px;margin:0 auto"><h3>📰 Ron Orp Bern & Watson Nachrichten</h3><br>';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">';
  h += '<a href="'+ronUrl+'" target="_blank" style="background:#0f172a;color:#fff;padding:16px;border-radius:16px;text-decoration:none;display:block"><b style="font-size:15px;color:#fbbf24">🏙️ Ron Orp Bern ↗</b><div style="font-size:12px;margin-top:4px;opacity:.9">Stadtleben, Geheimtipps & Familien-Events für Bern & Wabern</div></a>';
  h += '<a href="'+watUrl+'" target="_blank" style="background:#e11d48;color:#fff;padding:16px;border-radius:16px;text-decoration:none;display:block"><b style="font-size:15px">🇨🇭 Watson News ↗</b><div style="font-size:12px;margin-top:4px;opacity:.9">Aktuelle Schweizer Nachrichten, Sport, Wissen & Leben</div></a></div>';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b>📌 Gespeicherte Tipps & Artikel-Ideen</b><button class="btn" onclick="let t=prompt(\'Tipp / Event merken:\');if(t){merkNews.unshift(t);localStorage.setItem(\'fa_news_v1\',JSON.stringify(merkNews));vNews()}">+ Merken</button></div>';
  h += merkNews.map((x,i)=>'<div class="ev" style="display:flex;justify-content:space-between"><span>'+x+'</span><button onclick="merkNews.splice('+i+',1);localStorage.setItem(\'fa_news_v1\',JSON.stringify(merkNews));vNews()" style="border:none;background:none;cursor:pointer">✓</button></div>').join('') + '</div>';
  document.getElementById('view').innerHTML = h;
};
