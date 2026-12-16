let mediaLinks = JSON.parse(localStorage.getItem('fa_media_v1')) || [
  {n:'🏙️ Ron Orp Bern', u:'https://ronorp.net', cat:'Lokal & Kultur'},
  {n:'🇨🇭 Watson News', u:'https://watson.ch', cat:'News & Wissen'},
  {n:'🚲 The Radavist', u:'https://theradavist.com', cat:'Bikepacking & Gravel'},
  {n:'🚵 Pinkbike', u:'https://pinkbike.com', cat:'MTB & Technik'}
];
function saveMedia(){ localStorage.setItem('fa_media_v1', JSON.stringify(mediaLinks)); }

window.vMedien = function(){
  let h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>📰 Medien & Magazine (frei wählbar)</h3><button class="btn" onclick="openAddMedia()">+ Medium</button></div>';
  mediaLinks.forEach((m, i) => {
    h += '<div class="ev" style="display:flex;justify-content:space-between;align-items:center"><a href="'+m.u+'" target="_blank" style="text-decoration:none;color:#0f172a;flex:1"><b>'+m.n+' ↗</b><div style="font-size:11px;color:#64748b">'+m.cat+' • '+m.u+'</div></a><button class="btn" style="background:#e11d48;padding:4px 8px" onclick="mediaLinks.splice('+i+',1);saveMedia();vMedien()">🗑️</button></div>';
  });
  view.innerHTML = h + '</div>';
};

window.openAddMedia = function(){
  showCard('📰 Neues Medium / Seite hinzufügen', '<input id="mdN" placeholder="Name (z.B. The Radavist, NZZ)..." style="width:100%;padding:9px;margin-bottom:8px"><input id="mdC" placeholder="Kategorie (z.B. Velo, News)..." style="width:100%;padding:9px;margin-bottom:8px"><input id="mdU" placeholder="Link (z.B. pinkbike.com)..." style="width:100%;padding:9px;margin-bottom:12px"><button class="btn" style="width:100%" onclick="if(mdN.value&&mdU.value){let u=mdU.value.trim();if(!u.startsWith(\'http\'))u=\'https://\'+u;mediaLinks.push({n:mdN.value.trim(),cat:mdC.value.trim()||\'Magazin\',u});saveMedia();modal.style.display=\'none\';vMedien()}">✓ Speichern</button>');
};

window.vFamilyShare = function(){
  const payload = btoa(unescape(encodeURIComponent(JSON.stringify({evs, rems: typeof rems !== 'undefined' ? rems : []}))));
  const url = location.origin + location.pathname + '?fam=' + payload;
  let h = '<div class="box"><h3>👨‍👩‍👧‍👦 Kalender innerhalb der Familie teilen</h3><p style="font-size:13px;color:#475569;margin:8px 0 12px">Sende euren aktuellen Familienkalender per WhatsApp, AirDrop oder SMS an deine Partnerin / Familie. Mit einem Tipp sind alle Termine synchron:</p>';
  h += '<button class="btn" style="width:100%;background:#16a34a;margin-bottom:8px" onclick="if(navigator.share){navigator.share({title:\'Unser Familien-Kalender\',text:\'Hier ist unser aktueller Familienkalender:\',url:\''+url+'\'});}else{navigator.clipboard.writeText(\''+url+'\');alert(\'✅ Familien-Link kopiert! Jetzt in WhatsApp einfügen.\')}">📲 Familien-Kalender jetzt teilen (WhatsApp / AirDrop)</button>';
  h += '<button class="btn" style="width:100%;background:#0284c7" onclick="exportAllWeekIcs()">📅 Ganze Woche an Apple-Kalender senden (.ics)</button></div>';
  view.innerHTML = h;
};

window.exportAllWeekIcs = function(){
  const w = getWeek();
  let lines = ['BEGIN:VCALENDAR','VERSION:2.0'];
  evs.forEach(x => {
    const dt = w.days[x.d].iso.replace(/-/g,'');
    lines.push('BEGIN:VEVENT','SUMMARY:'+x.t,'DTSTART:'+dt+'T'+x.s.replace(':','')+'00','DTEND:'+dt+'T'+x.e.replace(':','')+'00','END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar'})); a.download = 'Familienkalender.ics'; a.click();
};

(function(){
  const p = document.getElementById('pnl');
  if(!p) return;
  if(!document.getElementById('medBackBtn')){
    const b1 = document.createElement('button'); b1.id = 'medBackBtn'; b1.textContent = '📰 Medien (Ron Orp, Radavist, Pinkbike...)';
    b1.onclick = () => { drw.style.display = 'none'; vMedien(); };
    p.insertBefore(b1, p.lastElementChild);
  }
  if(!document.getElementById('famShareBtn')){
    const b2 = document.createElement('button'); b2.id = 'famShareBtn'; b2.textContent = '👨‍👩‍👧‍👦 Kalender mit Familie teilen';
    b2.onclick = () => { drw.style.display = 'none'; vFamilyShare(); };
    p.insertBefore(b2, p.children[2]);
  }
})();
