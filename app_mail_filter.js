let mailFilters = JSON.parse(localStorage.getItem('o3_mail_filters')) || [
  {id: 1, sender: 'Veloplus', subject: 'Einsatzplan', person: 'Markus', ignore: 'Ferien, Entwurf', active: true}
];

function saveMailFilters(){
  localStorage.setItem('o3_mail_filters', JSON.stringify(mailFilters));
}

window.openMailFilterModal = function(){
  const m = document.getElementById('modal');
  m.style.display = 'flex';
  let h = '<div class="box" style="max-width:450px;max-height:92vh;overflow-y:auto;border:2px solid #d97706">' +
    '<div style="display:flex;align-items:center;margin-bottom:10px"><button class="xbtn" onclick="closeM()">✕</button><h3>🔍 Mail- & Dienstplan-Filter in der App</h3></div>' +
    '<p style="font-size:12px;margin-bottom:10px;color:#6b5c3e">Lege hier fest, wonach die App in eingehenden Mails oder PDFs sucht und welche Zeilen übernommen werden:</p>' +

    '<div style="background:#faf3dd;padding:10px;border-radius:12px;margin-bottom:12px">' +
      '<b style="font-size:12px">+ Neue Filterregel erstellen</b>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px">' +
        '<input id="mfSender" placeholder="Absender (z.B. Veloplus)" style="padding:7px;border:1px solid #e7d8b1;border-radius:8px;background:#fff">' +
        '<input id="mfSubj" placeholder="Betreff-Wort (z.B. Einsatzplan)" style="padding:7px;border:1px solid #e7d8b1;border-radius:8px;background:#fff">' +
        '<input id="mfPers" placeholder="Mein Name/Kürzel (z.B. Markus)" style="padding:7px;border:1px solid #e7d8b1;border-radius:8px;background:#fff">' +
        '<input id="mfIgn" placeholder="Ignorieren (z.B. Ferien, Frei)" style="padding:7px;border:1px solid #e7d8b1;border-radius:8px;background:#fff">' +
      '</div>' +
      '<button type="button" class="btn" style="width:100%;margin-top:8px" onclick="addMailFilterRule()">✓ Filterregel speichern</button>' +
    '</div>' +

    '<b style="font-size:12px;display:block;margin-bottom:6px">📋 Aktive Filterregeln:</b>';

  mailFilters.forEach((f, i) => {
    h += '<div class="ev" style="display:block;padding:10px;margin-bottom:6px;opacity:'+(f.active?'1':'.55')+'">' +
      '<div style="display:flex;justify-content:space-between;align-items:center">' +
        '<label style="font-weight:800;font-size:12px;cursor:pointer"><input type="checkbox" '+(f.active?'checked':'')+' onchange="mailFilters['+i+'].active=!mailFilters['+i+'].active;saveMailFilters();openMailFilterModal()"> 🏢 '+(f.sender||'Alle')+' • 📧 «'+(f.subject||'Alle')+'»</label>' +
        '<button type="button" class="btn-g" style="padding:2px 7px" onclick="mailFilters.splice('+i+',1);saveMailFilters();openMailFilterModal()">✕</button>' +
      '</div>' +
      '<div style="font-size:11px;color:#6b5c3e;margin-top:4px">👤 Sucht nach: <b>'+(f.person||'Alle')+'</b>' + (f.ignore ? ' • 🚫 Ignoriert: <b>'+f.ignore+'</b>' : '') + '</div>' +
    '</div>';
  });

  h += '<button type="button" class="btn" style="width:100%;margin-top:8px" onclick="closeM()">✓ Fertig</button></div>';
  m.innerHTML = h;
};

window.addMailFilterRule = function(){
  const sender = document.getElementById('mfSender').value.trim();
  const subject = document.getElementById('mfSubj').value.trim();
  const person = document.getElementById('mfPers').value.trim();
  const ignore = document.getElementById('mfIgn').value.trim();
  if(!sender && !subject && !person){
    alert('Bitte mindestens ein Filterwort (Absender, Betreff oder Name) eingeben.');
    return;
  }
  mailFilters.unshift({id: Date.now(), sender, subject, person, ignore, active: true});
  saveMailFilters();
  openMailFilterModal();
};

window.importUniversalSchedule = function(raw){
  const activeRules = mailFilters.filter(r => r.active);
  const lines = String(raw || '').split(/[\r\n,;]+/);
  const dMap = {mo:0,montag:0,di:1,dienstag:1,mi:2,mittwoch:2,do:3,donnerstag:3,fr:4,freitag:4,sa:5,samstag:5,so:6,sonntag:6};
  let count = 0;

  lines.forEach(ln => {
    const low = ln.toLowerCase();
    const mDay = low.match(/\b(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|mo|di|mi|do|fr|sa|so)\b/);
    const mTime = ln.match(/(\d{1,2}[:.]\d{2})\s*[-–]\s*(\d{1,2}[:.]\d{2})/);
    if(!mDay || !mTime) return;

    let labelPrefix = (typeof userProfile !== 'undefined' && userProfile.job) ? userProfile.job : 'Schicht';
    if(activeRules.length > 0){
      const matchedRule = activeRules.find(r => {
        const ignWords = String(r.ignore || '').toLowerCase().split(',').map(x=>x.trim()).filter(Boolean);
        if(ignWords.some(w => low.includes(w))) return false;
        if(lines.length > 6 && r.person && !low.includes(r.person.toLowerCase())) return false;
        return true;
      });
      if(!matchedRule) return;
      if(matchedRule.sender) labelPrefix = matchedRule.sender;
    }

    const dIdx = dMap[mDay[1]];
    const t1 = mTime[1].replace('.', ':'), t2 = mTime[2].replace('.', ':');
    const whoTag = (typeof userProfile !== 'undefined' && userProfile.name) ? ' (' + userProfile.name + ')' : '';
    evs.push({t: t1 + '–' + t2 + ' ' + labelPrefix + whoTag + ' 🔔', d: dIdx, h: Number(t1.split(':')[0]), c: '#e2001a'});
    count++;
  });

  if(count > 0){
    save();
    vCal();
    alert('✓ ' + count + ' Schichten nach deinen App-Filterregeln eingetragen!');
  } else {
    alert('Keine passenden Schichten nach deinen aktiven Filterregeln gefunden. Prüfe unter «🔍 Mail-Filter» deinen Suchnamen oder die Ausschlusswörter.');
  }
};

const origSettingsFilter = window.openSettingsModal;
window.openSettingsModal = function(){
  origSettingsFilter();
  const box = document.querySelector('#modal .box');
  if(box){
    box.insertAdjacentHTML('beforeend', '<button type="button" class="btn" style="width:100%;margin-top:8px;background:#0284c7" onclick="closeM();openMailFilterModal()">🔍 Mail- & Dienstplan-Filter verwalten ('+mailFilters.filter(x=>x.active).length+' aktiv)</button>');
  }
};

const origVMedisFilter = window.vMedis;
window.vMedis = function(){
  origVMedisFilter();
  const redBox = document.querySelector('#view div[style*="#ffe4e6"]');
  if(redBox){
    redBox.insertAdjacentHTML('beforeend', '<button type="button" class="btn-g" style="width:100%;margin-top:6px" onclick="openMailFilterModal()">🔍 Filterregeln in der App anpassen ('+mailFilters.filter(x=>x.active).length+' aktiv)</button>');
  }
};
