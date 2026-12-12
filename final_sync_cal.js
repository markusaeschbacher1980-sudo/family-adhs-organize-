let miniCalOpen = true;
let uCfg = JSON.parse(localStorage.getItem('o3_ucfg')) || {
  name: '', job: '', mail: '', provider: 'Gmail', kw: 'Einsatzplan', ignore: 'Ferien'
};
function saveUCfg(obj){
  uCfg = Object.assign({}, uCfg, obj);
  localStorage.setItem('o3_ucfg', JSON.stringify(uCfg));
  if(typeof userProfile !== 'undefined') userProfile = uCfg;
}

window.startGuidedTour = function(step = 1){
  const m = document.getElementById('modal');
  m.style.display = 'flex';
  let body = '';
  if(step === 1){
    body = '<b>Schritt 1 von 3: Dein Profil & deine E-Mail-Adresse</b>' +
      '<p style="font-size:12px;margin:6px 0">Damit deine Schichten und Kalender sauber zugeordnet werden, gib deinen Namen und deine E-Mail an:</p>' +
      '<input id="gtN" value="'+uCfg.name+'" placeholder="Dein Name im Dienstplan (z.B. Markus, Sarah)" style="width:100%;padding:8px;border:1px solid #e7d8b1;border-radius:8px;margin-bottom:6px">' +
      '<input id="gtJ" value="'+uCfg.job+'" placeholder="Arbeitgeber (z.B. Veloplus, Spital, Schule)" style="width:100%;padding:8px;border:1px solid #e7d8b1;border-radius:8px;margin-bottom:6px">' +
      '<input id="gtM" type="email" value="'+uCfg.mail+'" placeholder="Deine E-Mail (Gmail, iCloud, Outlook...)" style="width:100%;padding:8px;border:1px solid #e7d8b1;border-radius:8px;margin-bottom:10px">' +
      '<button class="btn" style="width:100%;padding:10px" onclick="saveUCfg({name:gtN.value.trim(),job:gtJ.value.trim(),mail:gtM.value.trim()});startGuidedTour(2)">Weiter zu Schritt 2 ➔</button>';
  } else if(step === 2){
    body = '<b>Schritt 2 von 3: Kalender- & Dienstplan-Filter</b>' +
      '<p style="font-size:12px;margin:6px 0">Nach welchem Betreff-Wort soll die App in deinen Mails suchen?</p>' +
      '<input id="gtKw" value="'+uCfg.kw+'" placeholder="Suchwort (z.B. Einsatzplan, Dienstplan)" style="width:100%;padding:8px;border:1px solid #e7d8b1;border-radius:8px;margin-bottom:6px">' +
      '<input id="gtIg" value="'+uCfg.ignore+'" placeholder="Ignorieren (z.B. Ferien, Frei)" style="width:100%;padding:8px;border:1px solid #e7d8b1;border-radius:8px;margin-bottom:10px">' +
      '<div style="display:flex;gap:6px"><button class="btn btn-g" style="flex:1" onclick="startGuidedTour(1)">← Zurück</button><button class="btn" style="flex:2" onclick="saveUCfg({kw:gtKw.value.trim(),ignore:gtIg.value.trim()});startGuidedTour(3)">Weiter zu Schritt 3 ➔</button></div>';
  } else {
    body = '<b>Schritt 3 von 3: Dein ADHS-Alltags-Cockpit</b>' +
      '<div style="background:#faf3dd;padding:10px;border-radius:10px;font-size:12px;margin:8px 0;line-height:1.45">' +
        '• <b>📅 Monatskalender:</b> Tippe auf jeden Tag – der Kalender bleibt offen und zeigt deine Schichten.<br>' +
        '• <b>✨ Putzplan:</b> Nutze den 1-Schritt-Fokus-Modus gegen Überforderung.<br>' +
        '• <b>⚙️ Zahnrad:</b> Dort findest du jederzeit deinen Mail- & Kalender-Sync.' +
      '</div>' +
      '<button class="btn" style="width:100%;padding:10px;background:#16a34a" onclick="localStorage.setItem(\'o3_tour_done\',\'1\');closeM();vCal()">✓ Fertig – App starten</button>';
  }
  m.innerHTML = '<div class="box" style="max-width:410px;border:2px solid #d97706">' +
    '<div style="display:flex;align-items:center;margin-bottom:10px"><button class="xbtn" onclick="localStorage.setItem(\'o3_tour_done\',\'1\');closeM()">✕</button><h3>👋 App-Begleitung ('+step+'/3)</h3></div>' + body + '</div>';
};

const origVCalStay = window.vCal;
window.vCal = function(){
  origVCalStay();
  if(window.innerWidth <= 820){
    const leftBox = document.querySelector('#view .box');
    if(leftBox){
      leftBox.style.display = 'block';
      const inner = leftBox.querySelector('div[style*="margin-top: 10px"], div[style*="margin-top:10px"]');
      const hdrBtn = leftBox.querySelector('span[style*="color:#d97706"]');
      if(inner && hdrBtn){
        inner.style.display = miniCalOpen ? 'block' : 'none';
        hdrBtn.textContent = miniCalOpen ? '▲ Einklappen' : '▼ Ausklappen';
        hdrBtn.parentElement.onclick = () => {
          miniCalOpen = !miniCalOpen;
          inner.style.display = miniCalOpen ? 'block' : 'none';
          hdrBtn.textContent = miniCalOpen ? '▲ Einklappen' : '▼ Ausklappen';
        };
      }
    }
  }
};

const origSetSync = window.openSettingsModal;
window.openSettingsModal = function(){
  origSetSync();
  const box = document.querySelector('#modal .box');
  if(!box) return;
  const syncCard =
    '<div style="background:#ffe4e6;border:1px solid #fda4af;padding:10px;border-radius:12px;margin:10px 0">' +
      '<b style="font-size:12px;color:#be123c">📧 Kalender- & Dienstplan-Synchronisation (Mail-Konto)</b>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:6px 0">' +
        '<input id="stName" value="'+uCfg.name+'" placeholder="Name im Plan (z.B. Markus)" style="padding:6px;border-radius:8px;border:1px solid #fda4af;background:#fff">' +
        '<input id="stJob" value="'+uCfg.job+'" placeholder="Arbeitgeber (z.B. Veloplus)" style="padding:6px;border-radius:8px;border:1px solid #fda4af;background:#fff">' +
      '</div>' +
      '<input id="stMail" type="email" value="'+uCfg.mail+'" placeholder="Deine E-Mail (Gmail, iCloud, Outlook...)" style="width:100%;padding:7px;border-radius:8px;border:1px solid #fda4af;background:#fff;margin-bottom:5px">' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px">' +
        '<input id="stKw" value="'+uCfg.kw+'" placeholder="Betreff-Filter (Einsatzplan)" style="padding:6px;border-radius:8px;border:1px solid #fda4af;background:#fff">' +
        '<input id="stIg" value="'+uCfg.ignore+'" placeholder="Ignorieren (Ferien)" style="padding:6px;border-radius:8px;border:1px solid #fda4af;background:#fff">' +
      '</div>' +
      '<button type="button" class="btn" style="width:100%;background:#e2001a" onclick="saveUCfg({name:stName.value.trim(),job:stJob.value.trim(),mail:stMail.value.trim(),kw:stKw.value.trim(),ignore:stIg.value.trim()});alert(\'✓ Mail- & Kalender-Sync gespeichert!\');openSettingsModal()">✓ Mail-Konto & Filter speichern</button>' +
    '</div>' +
    '<button type="button" class="btn" style="width:100%;margin-top:6px;background:#0284c7" onclick="closeM();startGuidedTour(1)">👋 Geführte 3-Schritte-Einführung starten</button>';
  box.insertAdjacentHTML('beforeend', syncCard);
};

if(!localStorage.getItem('o3_tour_done')){
  setTimeout(() => startGuidedTour(1), 500);
}
vCal();
