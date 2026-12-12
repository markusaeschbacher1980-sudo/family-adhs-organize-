      const lbl = (userProfile.job || 'Schicht') + (userProfile.name ? ' (' + userProfile.name + ')' : '');
      const hrStart = Number(t1.split(':')[0]);
      evs.push({t: t1 + '–' + t2 + ' ' + lbl + ' 🔔', d: dIdx, h: hrStart, c: '#e2001a'});
      count++;
    }
  });

  if(count > 0){
    save();
    vCal();
    alert('✓ ' + count + ' Schichten grafisch ausgefüllt in den Kalender eingetragen!');
  } else {
    alert('Bitte Zeilen im Format «Mo 08:00-17:00, Mi 13:00-18:30» einfügen.');
  }
};

const origVMedisPro = window.vMedis;
window.vMedis = function(){
  origVMedisPro();
  const redBox = document.querySelector('#view div[style*="#ffe4e6"]');
  if(!redBox) return;
  const ok = userProfile.name && userProfile.mail.includes('@');
  redBox.innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
      '<b style="color:#be123c;font-size:13px">📧 Dienstplan & Mail-Import</b>' +
      '<button type="button" class="btn-g" style="padding:3px 8px;font-size:11px" onclick="showOnboarding(true)">👤 Profil & Filter</button>' +
    '</div>' +
    '<div style="font-size:11px;margin-bottom:6px">' + (ok ? '✓ Aktiv für <b>' + userProfile.name + '</b> (' + userProfile.mail + ') • Suchwort: «' + userProfile.kw + '»' : '⚠️ Bitte rechts auf «👤 Profil & Filter» klicken und Name & E-Mail eintragen.') + '</div>' +
    '<textarea id="vpMailTxt" rows="2" placeholder="Zeilen aus Dienstplan-Mail einfügen (z.B. Mo 08:00-17:00, Fr 13:00-18:30)..." style="width:100%;padding:7px;border:1px solid #fda4af;border-radius:8px;margin-bottom:6px;font-size:12px"></textarea>' +
    '<button type="button" class="btn" style="background:#e2001a;width:100%" onclick="runScheduleImport(vpMailTxt.value)">⚡ Schichten grafisch in Kalender + Wecker</button>';
};

const origSetPro = window.openSettingsModal;
window.openSettingsModal = function(){
  origSetPro();
  const box = document.querySelector('#modal .box');
  if(box) box.insertAdjacentHTML('beforeend', '<button type="button" class="btn" style="width:100%;margin-top:8px;background:#0284c7" onclick="closeM();showOnboarding(true)">👋 Einführung, Nutzer-Profil & Mail-Filter</button>');
};

vCal();
setTimeout(() => showOnboarding(false), 400);
