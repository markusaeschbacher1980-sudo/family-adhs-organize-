let appCfg = JSON.parse(localStorage.getItem('o3_cfg')) || {
  lang: 'de', theme: '#d97706', font: '-apple-system, sans-serif',
  size: 100, txtCol: '#3d3522',
  sync: {apple: true, google: false, outlook: true, veloplus: true}
};

const dict = {
  de: {cal:'📅 Kalender', putz:'✨ Putzplan', ev:'🎉 Events', td:'✅ To-dos', find:'🔍 Wo ist was', bd:'🎂 Geburtstage', wis:'📚 Ratgeber', med:'💊 Medis', wck:'⏰ Wecker', wet:'🌤️ Köniz 3°C', set:'⚙️ Einstellungen'},
  fr: {cal:'📅 Calendrier', putz:'✨ Ménage', ev:'🎉 Événements', td:'✅ Tâches', find:'🔍 Où est quoi', bd:'🎂 Anniversaires', wis:'📚 Guide TDAH', med:'💊 Médicaments', wck:'⏰ Réveil', wet:'🌤️ Köniz 3°C', set:'⚙️ Paramètres'},
  it: {cal:'📅 Calendario', putz:'✨ Pulizie', ev:'🎉 Eventi', td:'✅ Compiti', find:'🔍 Dov’è cosa', bd:'🎂 Compleanni', wis:'📚 Guida ADHD', med:'💊 Farmaci', wck:'⏰ Sveglia', wet:'🌤️ Köniz 3°C', set:'⚙️ Impostazioni'},
  en: {cal:'📅 Calendar', putz:'✨ Cleaning', ev:'🎉 Events', td:'✅ To-dos', find:'🔍 Where is it', bd:'🎂 Birthdays', wis:'📚 ADHD Guide', med:'💊 Meds', wck:'⏰ Alarm', wet:'🌤️ Köniz 3°C', set:'⚙️ Settings'}
};

function applyAppCfg(){
  localStorage.setItem('o3_cfg', JSON.stringify(appCfg));
  let st = document.getElementById('dynTheme') || document.head.appendChild(Object.assign(document.createElement('style'),{id:'dynTheme'}));
  const dark = appCfg.theme === '#1e293b';
  st.textContent =
    'body{font-family:'+appCfg.font+' !important;color:'+appCfg.txtCol+' !important;background:'+(dark?'#0f172a':'#fbf7eb')+' !important}' +
    'html{font-size:'+appCfg.size+'% !important}' +
    '.nav{background:'+appCfg.theme+' !important}' +
    '.btn{background:'+appCfg.theme+' !important}' +
    '.box,.ev{color:'+appCfg.txtCol+' !important;'+(dark?'background:#1e293b !important;border-color:#334155 !important':'')+'}';

  const t = dict[appCfg.lang] || dict.de;
  const map = {'vCal()':t.cal,'vPutz()':t.putz,'vEvents()':t.ev,'vTodo()':t.td,'vFind()':t.find,'vBday()':t.bd,'vWissen()':t.wis,'vMedis()':t.med,'vWecker()':t.wck,'vWetter()':t.wet};
  document.querySelectorAll('.nav button').forEach(b => {
    const oc = b.getAttribute('onclick');
    if(map[oc]) b.textContent = map[oc];
  });
}

function exportFullCalendar(){
  let lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Family ADHS Organizer//CH//DE'];
  evs.forEach((e, i) => {
    const hr = String(e.h || 9).padStart(2,'0');
    lines.push('BEGIN:VEVENT','UID:oase-'+i+'@family.ch','DTSTART:20261214T'+hr+'0000','DTEND:20261214T'+hr+'4500','SUMMARY:'+e.t,'END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], {type:'text/calendar'}));
  a.download = 'Family_ADHS_Kalender.ics';
  a.click();
}

window.openSettingsModal = function(){
  const t = dict[appCfg.lang] || dict.de;
  const cols = [
    {n:'Honig-Gold', c:'#d97706'}, {n:'Salbeigrün', c:'#2e6f40'},
    {n:'Himmelblau', c:'#0284c7'}, {n:'Lavendel', c:'#7e22ce'}, {n:'Nachtmodus', c:'#1e293b'}
  ];
  const m = document.getElementById('modal');
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="max-width:440px;max-height:92vh;overflow-y:auto;border:2px solid '+appCfg.theme+'">' +
    '<div style="display:flex;align-items:center;margin-bottom:12px"><button class="xbtn" onclick="closeM()">✕</button><h3>'+t.set+'</h3></div>' +

    '<div style="background:#faf3dd;padding:10px;border-radius:12px;margin-bottom:10px">' +
      '<b style="font-size:12px">🌍 Sprache / Langue / Lingua / Language</b>' +
      '<select onchange="appCfg.lang=this.value;applyAppCfg();openSettingsModal()" style="width:100%;padding:8px;border-radius:8px;border:1px solid #e7d8b1;margin-top:5px;font-weight:700">' +
        '<option value="de" '+(appCfg.lang==='de'?'selected':'')+'>🇨🇭 Deutsch (Schweiz)</option>' +
        '<option value="fr" '+(appCfg.lang==='fr'?'selected':'')+'>🇫🇷 Français</option>' +
        '<option value="it" '+(appCfg.lang==='it'?'selected':'')+'>🇮🇹 Italiano</option>' +
        '<option value="en" '+(appCfg.lang==='en'?'selected':'')+'>🇬🇧 English</option>' +
      '</select>' +
    '</div>' +

    '<div style="background:#faf3dd;padding:10px;border-radius:12px;margin-bottom:10px">' +
      '<b style="font-size:12px">🎨 App-Farbe wählen</b>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">' +
        cols.map(x => '<button type="button" onclick="appCfg.theme=\''+x.c+'\';if(this.dataset.dark===\'1\')appCfg.txtCol=\'#f8fafc\';else if(appCfg.txtCol===\'#f8fafc\')appCfg.txtCol=\'#3d3522\';applyAppCfg();openSettingsModal()" data-dark="'+(x.c==='#1e293b'?'1':'0')+'" style="background:'+x.c+';color:#fff;border:2px solid '+(appCfg.theme===x.c?'#000':'transparent')+';padding:6px 10px;border-radius:10px;font-size:11px;font-weight:700;cursor:pointer">'+x.n+'</button>').join('') +
      '</div>' +
    '</div>' +

    '<div style="background:#faf3dd;padding:10px;border-radius:12px;margin-bottom:10px">' +
      '<b style="font-size:12px">✍️ Schriftart, Schriftgrösse & Schriftfarbe</b>' +
      '<select onchange="appCfg.font=this.value;applyAppCfg()" style="width:100%;padding:7px;border-radius:8px;border:1px solid #e7d8b1;margin:6px 0">' +
        '<option value="-apple-system, sans-serif" '+(appCfg.font.includes('apple')?'selected':'')+'>Standard (Apple / Klar)</option>' +
        '<option value="Verdana, Geneva, sans-serif" '+(appCfg.font.includes('Verdana')?'selected':'')+'>ADHS-Lesefreundlich (Breit & Klar)</option>' +
        '<option value="Georgia, serif" '+(appCfg.font.includes('Georgia')?'selected':'')+'>Klassisch (Serif)</option>' +
      '</select>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:4px">' +
        '<small>Grösse: <b>'+appCfg.size+'%</b></small>' +
        '<input type="range" min="85" max="130" step="5" value="'+appCfg.size+'" oninput="appCfg.size=Number(this.value);applyAppCfg()" style="flex:1">' +
        '<input type="color" value="'+appCfg.txtCol+'" onchange="appCfg.txtCol=this.value;applyAppCfg()" title="Schriftfarbe wählen" style="width:34px;height:28px;border:none;background:none;cursor:pointer">' +
      '</div>' +
    '</div>' +

    '<div style="background:#faf3dd;padding:10px;border-radius:12px;margin-bottom:12px">' +
      '<b style="font-size:12px">🔄 Smartphone-Kalender-Synchronisation</b>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:6px 0;font-size:12px">' +
        '<label><input type="checkbox" '+(appCfg.sync.apple?'checked':'')+' onchange="appCfg.sync.apple=this.checked;applyAppCfg()">  Apple iCloud</label>' +
        '<label><input type="checkbox" '+(appCfg.sync.google?'checked':'')+' onchange="appCfg.sync.google=this.checked;applyAppCfg()"> 📅 Google Kalender</label>' +
        '<label><input type="checkbox" '+(appCfg.sync.outlook?'checked':'')+' onchange="appCfg.sync.outlook=this.checked;applyAppCfg()"> 📘 Outlook</label>' +
        '<label><input type="checkbox" '+(appCfg.sync.veloplus?'checked':'')+' onchange="appCfg.sync.veloplus=this.checked;applyAppCfg()"> 🔴 Veloplus Plan</label>' +
      '</div>' +
      '<button class="btn" style="width:100%;margin-top:4px" onclick="exportFullCalendar()">📲 Alle Termine an Smartphone-Kalender senden (.ics)</button>' +
    '</div>' +

    '<button class="btn" style="width:100%;padding:11px" onclick="closeM()">✓ Einstellungen übernehmen</button>' +
  '</div>';
};

document.querySelector('.nav').insertAdjacentHTML('beforeend', '<button id="gearBtn" onclick="openSettingsModal()" title="Einstellungen" style="font-size:15px;padding:6px 10px">⚙️</button>');
if(window.openMobileMenu){
  const origMobMenu = window.openMobileMenu;
  window.openMobileMenu = function(){
    origMobMenu();
    const grid = document.querySelector('#modal div[style*="grid-template-columns"]');
    if(grid) grid.insertAdjacentHTML('beforeend', '<button class="btn" style="padding:14px;grid-column:span 2" onclick="closeM();openSettingsModal()">⚙️ Einstellungen (Sprache, Farbe, Schrift & Sync)</button>');
  };
}
applyAppCfg();
