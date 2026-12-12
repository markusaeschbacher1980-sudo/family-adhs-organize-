let userProfile = JSON.parse(localStorage.getItem('o3_profile')) || {
  name: localStorage.getItem('o3_vp_name') || '',
  job: localStorage.getItem('o3_vp_job') || 'Arbeitgeber / Schichtplan',
  mail: localStorage.getItem('o3_gmail') || ''
};

function saveUserProfile(name, job, mail){
  userProfile = {
    name: String(name || '').trim(),
    job: String(job || 'Schichtplan').trim(),
    mail: String(mail || '').trim()
  };
  localStorage.setItem('o3_profile', JSON.stringify(userProfile));
  localStorage.setItem('o3_vp_name', userProfile.name);
  localStorage.setItem('o3_gmail', userProfile.mail);
  if(typeof myGmail !== 'undefined') myGmail = userProfile.mail;
  if(typeof kats !== 'undefined' && kats[0]){
    kats[0].name = '👤 ' + (userProfile.name || 'Ich') + ' / ' + userProfile.job;
    save();
  }
}

const origVMedisUniv = window.vMedis;
window.vMedis = function(){
  origVMedisUniv();
  const redBox = document.querySelector('#view div[style*="#ffe4e6"]');
  if(!redBox) return;

  const ready = userProfile.name.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userProfile.mail);
  if(!ready){
    redBox.innerHTML =
      '<b style="color:#be123c;font-size:13px">👤 Eigenes Schichtplan- & Mail-Profil einrichten</b>' +
      '<p style="font-size:12px;margin:5px 0 8px">Gib deinen Namen (wie er im Dienstplan steht), deinen Arbeitgeber und deine E-Mail-Adresse ein:</p>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px">' +
        '<input id="upName" value="'+userProfile.name+'" placeholder="Dein Name im Plan (z.B. Sarah)" style="padding:7px;border:1px solid #fda4af;border-radius:8px;background:#fff">' +
        '<input id="upJob" value="'+(userProfile.job==='Arbeitgeber / Schichtplan'?'':userProfile.job)+'" placeholder="Arbeitgeber (z.B. Veloplus, Spital)" style="padding:7px;border:1px solid #fda4af;border-radius:8px;background:#fff">' +
      '</div>' +
      '<div style="display:flex;gap:6px">' +
        '<input id="upMail" type="email" value="'+userProfile.mail+'" placeholder="Deine E-Mail (Gmail, iCloud, Outlook...)" style="flex:1;padding:7px;border:1px solid #fda4af;border-radius:8px;background:#fff">' +
        '<button type="button" class="btn" style="background:#e2001a" onclick="if(!upName.value.trim()||!upMail.value.includes(\'@\')){alert(\'Bitte Name und gültige E-Mail eingeben.\');return;}saveUserProfile(upName.value,upJob.value||\'Schichtplan\',upMail.value);vMedis()">✓ Speichern</button>' +
      '</div>';
  } else {
    redBox.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;background:#ecfdf5;border:1px solid #16a34a;padding:6px 10px;border-radius:10px">' +
        '<span style="font-size:12px;color:#15803d">✓ Profil: <b>'+userProfile.name+'</b> ('+userProfile.job+') • <b>'+userProfile.mail+'</b></span>' +
        '<button type="button" class="btn-g" style="padding:3px 8px;font-size:11px" onclick="saveUserProfile(\'\',userProfile.job,\'\');vMedis()">✎ Ändern</button>' +
      '</div>' +
      '<b style="color:#be123c;font-size:13px">📧 '+userProfile.job+'-Einsatzplan aus Mail oder PDF einlesen</b>' +
      '<textarea id="vpMailTxt" rows="2" placeholder="Zeilen aus deiner Dienstplan-Mail hier einfügen (z.B. Mo 08:00-17:00, Mi 13:00-18:30)..." style="width:100%;padding:8px;border:1px solid #fda4af;border-radius:10px;margin:6px 0;font-size:12px"></textarea>' +
      '<div style="display:flex;gap:6px">' +
        '<button type="button" class="btn" style="background:#e2001a;flex:1" onclick="importUniversalSchedule(vpMailTxt.value)">⚡ Schichten in Kalender + Wecker</button>' +
        '<button type="button" class="btn btn-g" onclick="showUniversalMailGuide()">⚙️ Mail-Auto-Sync</button>' +
      '</div>';
  }
};

window.importUniversalSchedule = function(raw){
  const who = userProfile.name.toLowerCase();
  const job = userProfile.job || 'Schicht';
  const lines = String(raw || '').split(/[\r\n,;]+/);
  const dMap = {mo:0,montag:0,di:1,dienstag:1,mi:2,mittwoch:2,do:3,donnerstag:3,fr:4,freitag:4,sa:5,samstag:5,so:6,sonntag:6};
  let count = 0;

  lines.forEach(ln => {
    const low = ln.toLowerCase();
    if(lines.length > 8 && who && !low.includes(who) && !low.match(/\b(mo|di|mi|do|fr|sa|so|montag|dienstag|mittwoch|donnerstag|freitag|samstag)\b/)) return;
    const mDay = low.match(/\b(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|mo|di|mi|do|fr|sa|so)\b/);
    const mTime = ln.match(/(\d{1,2}[:.]\d{2})\s*[-–]\s*(\d{1,2}[:.]\d{2})/);
    if(mDay && mTime){
      const dIdx = dMap[mDay[1]];
      const t1 = mTime[1].replace('.', ':'), t2 = mTime[2].replace('.', ':');
      evs.push({t: t1 + '–' + t2 + ' ' + job + ' (' + userProfile.name + ') 🔔', d: dIdx, h: Number(t1.split(':')[0]), c: '#e2001a'});
      count++;
    }
  });

  if(count > 0){ save(); vCal(); alert('✓ ' + count + ' Schichten für ' + userProfile.name + ' eingetragen!'); }
  else { alert('Bitte Zeilen mit Wochentag und Uhrzeit einfügen (z.B. Mo 08:00-17:00).'); }
};

window.showUniversalMailGuide = function(){
  const m = document.getElementById('modal');
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="max-width:440px">' +
    '<div style="display:flex;align-items:center;margin-bottom:10px"><button class="xbtn" onclick="closeM()">✕</button><h3>⚙️ Auto-Sync für ' + userProfile.mail + '</h3></div>' +
    '<p style="font-size:12px;line-height:1.45;margin-bottom:8px">Funktioniert mit <b>Gmail, iCloud, Outlook & jedem Postfach</b>: Erstelle auf dem Smartphone in <b>Apple Kurzbefehle</b> (oder Google Apps Script) eine Regel: <i>«Wenn Mail von ' + userProfile.job + ' an ' + userProfile.mail + ' eingeht -> Link öffnen»</i>:</p>' +
    '<input readonly value="' + window.location.origin + window.location.pathname + '?vp=" style="width:100%;padding:8px;font-size:11px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;margin-bottom:10px">' +
    '<button class="btn" style="width:100%" onclick="navigator.clipboard.writeText(this.previousElementSibling.value);alert(\'✓ Universeller Sync-Link kopiert!\')">📋 Sync-Link kopieren</button></div>';
};
