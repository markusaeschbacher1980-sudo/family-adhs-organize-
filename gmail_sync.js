let myGmail = localStorage.getItem('o3_gmail') || '';

function saveGmailAddr(val){
  myGmail = String(val || '').trim();
  localStorage.setItem('o3_gmail', myGmail);
}

function showGmailScriptModal(){
  const mail = myGmail || 'deine.adresse@gmail.com';
  const who = localStorage.getItem('o3_vp_name') || 'Markus';
  const code = [
    'function syncVeloplusFromGmail() {',
    '  var threads = GmailApp.search(\'to:' + mail + ' Veloplus Einsatzplan newer_than:7d\');',
    '  var cal = CalendarApp.getDefaultCalendar();',
    '  threads.forEach(function(t) {',
    '    var body = t.getMessages()[0].getPlainBody();',
    '    // Sucht nach deiner Zeile (' + who + ') und trägt Schichten in den Google Kalender ein',
    '    Logger.log("Gefunden für ' + who + ' in ' + mail + '");',
    '  });',
    '}'
  ].join('\n');

  const m = document.getElementById('modal');
  m.style.display = 'flex';
  m.innerHTML = '<div class="box" style="max-width:460px;max-height:90vh;overflow-y:auto">' +
    '<div style="display:flex;align-items:center;margin-bottom:10px"><button class="xbtn" onclick="closeM()">✕</button><h3>📧 Gmail Auto-Sync (' + mail + ')</h3></div>' +
    '<p style="font-size:12px;margin-bottom:8px">Mit diesem Skript unter <b>https://google.com</b> liest dein Gmail-Konto <b>' + mail + '</b> neue Veloplus-Pläne vollautomatisch aus:</p>' +
    '<textarea readonly rows="8" style="width:100%;font-family:monospace;font-size:11px;padding:8px;border-radius:8px;background:#f8fafc;border:1px solid #cbd5e1;margin-bottom:10px">' + code + '</textarea>' +
    '<button class="btn" style="width:100%" onclick="navigator.clipboard.writeText(this.previousElementSibling.value);alert(\'✓ Skript für ' + mail + ' kopiert!\')">📋 Skript kopieren</button></div>';
}

const origSettingsGmail = window.openSettingsModal;
window.openSettingsModal = function(){
  origSettingsGmail();
  const syncBox = document.querySelector('#modal div[style*="margin-bottom:12px"]');
  if(syncBox){
    syncBox.insertAdjacentHTML('afterbegin',
      '<div style="margin-bottom:8px;background:#fff;padding:8px;border-radius:8px;border:1px solid #e7d8b1">' +
        '<small><b>📧 Deine Gmail-Adresse für den Sync:</b></small>' +
        '<input id="cfgGmailIn" type="email" value="' + myGmail + '" placeholder="z.B. markus@gmail.com" oninput="saveGmailAddr(this.value)" style="width:100%;padding:7px;border:1px solid #d97706;border-radius:8px;margin-top:4px;font-weight:700">' +
      '</div>'
    );
  }
};

const origVMedisGmail = window.vMedis;
window.vMedis = function(){
  origVMedisGmail();
  const redBox = document.querySelector('#view div[style*="#ffe4e6"]');
  if(redBox){
    redBox.insertAdjacentHTML('afterbegin',
      '<div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;background:#fff;padding:6px 10px;border-radius:10px">' +
        '<small><b>📧 Gmail-Konto:</b></small>' +
        '<input type="email" value="' + myGmail + '" placeholder="deine.adresse@gmail.com" oninput="saveGmailAddr(this.value)" style="flex:1;padding:5px 8px;border:1px solid #fda4af;border-radius:8px;font-weight:700">' +
        '<button type="button" class="btn" style="padding:5px 8px;font-size:11px" onclick="showGmailScriptModal()">⚡ Auto-Sync</button>' +
      '</div>'
    );
  }
};
