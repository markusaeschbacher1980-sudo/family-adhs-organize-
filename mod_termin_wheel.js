function buildWheel(id, arr, selVal){
  return '<select id="' + id + '" size="3" style="padding:3px 6px;border-radius:8px;border:1px solid #d97706;background:#fff;font-weight:800;font-size:13px;text-align:center">' +
    arr.map(v => '<option value="' + v + '" ' + (String(v)===String(selVal) ? 'selected' : '') + '>' + v + '</option>').join('') +
  '</select>';
}

window.openNewEv = function(d){
  const days = ["Mo","Di","Mi","Do","Fr","Sa","So"];
  const dList = Array.from({length:31}, (_,i) => String(i+1).padStart(2,"0"));
  const mList = ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
  const hList = Array.from({length:24}, (_,i) => String(i).padStart(2,"0"));
  const minList = ["00","15","30","45"];

  const m = document.getElementById("modal"); m.style.display = "flex";
  m.innerHTML = '<div class="box" style="max-width:420px;width:100%;max-height:92vh;overflow-y:auto">' +
    '<div style="display:flex;align-items:center;margin-bottom:8px"><button class="xbtn" onclick="closeM()">✕</button><h3>⚙️ Termin, Drehrad-Zeit & Serie</h3></div>' +
    '<input id="nTit" placeholder="Titel (z.B. Veloplus Schicht, Arzt, Schule)..." style="width:100%;padding:8px;margin-bottom:8px;border:1px solid #e7d8b1;border-radius:8px">' +

    '<div style="background:#faf3dd;padding:8px;border-radius:10px;margin-bottom:8px;text-align:center">' +
      '<small><b>🎡 Datum & Uhrzeiten drehen (Von – Bis):</b></small>' +
      '<div style="display:flex;justify-content:center;align-items:center;gap:4px;margin-top:5px;flex-wrap:wrap">' +
        buildWheel("wDay", dList, String(mDay).padStart(2,"0")) +
        buildWheel("wMon", mList, mList[mMonth]) +
        '<span style="margin:0 4px;font-weight:800">|</span>' +
        buildWheel("wH1", hList, "08") + '<b>:</b>' + buildWheel("wM1", minList, "00") +
        '<b style="margin:0 3px">–</b>' +
        buildWheel("wH2", hList, "17") + '<b>:</b>' + buildWheel("wM2", minList, "00") +
      '</div>' +
    '</div>' +

    '<div style="background:#faf3dd;padding:8px;border-radius:10px;margin-bottom:8px">' +
      '<small><b>📆 Arbeitstage wählen:</b></small><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px">' +
      days.map((lb, ix) => '<label style="background:#fff;padding:4px 6px;border-radius:6px;font-size:11px;font-weight:700;border:1px solid #e7d8b1"><input type="checkbox" class="wdC" value="' + ix + '" ' + (ix===d?"checked":"") + '> ' + lb + '</label>').join("") +
    '</div></div>' +

    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">' +
      '<select id="nRep" style="padding:7px;border-radius:8px;border:1px solid #e7d8b1;font-weight:700"><option value="">Einmalig</option><option value=" 🔁 Wöchentlich">🔁 Jede Woche</option><option value=" 🔁 2-Wöchentlich">🔁 Alle 2 Wochen</option><option value=" 🔁 Monatlich">🔁 Monatlich</option></select>' +
      '<select id="nKat" style="padding:7px;border-radius:8px;border:1px solid #e7d8b1;font-weight:700">' + kats.map(k => '<option value="' + k.c + '">' + k.n + '</option>').join("") + '</select>' +
    '</div>' +

    '<textarea id="nNote" rows="2" placeholder="📝 Bemerkungen / Notiz zum Termin (optional)..." style="width:100%;padding:7px;border:1px solid #e7d8b1;border-radius:8px;margin-bottom:8px;font-size:12px"></textarea>' +
    '<label style="font-size:12px;font-weight:700;display:block;margin-bottom:10px"><input id="nBell" type="checkbox" checked> 🔔 Mit Erinnerungs-Wecker speichern</label>' +
    '<button class="btn" style="width:100%;padding:10px" onclick="saveWheelTermin(' + d + ')">✓ Termin & Serie speichern</button>' +
  '</div>';
};

window.saveWheelTermin = function(defD){
  const tit = document.getElementById("nTit").value.trim();
  if(!tit) return;
  const h1 = document.getElementById("wH1").value, m1 = document.getElementById("wM1").value;
  const h2 = document.getElementById("wH2").value, m2 = document.getElementById("wM2").value;
  const startF = Number(h1) + Number(m1)/60;
  const endF = Number(h2) + Number(m2)/60;
  const dur = Math.max(endF - startF, 0.5);
  const rep = document.getElementById("nRep").value;
  const bell = document.getElementById("nBell").checked ? " 🔔" : "";
  const note = document.getElementById("nNote").value.trim();
  const noteTxt = note ? " (" + note + ")" : "";
  const col = document.getElementById("nKat").value;

  const chks = document.querySelectorAll(".wdC:checked");
  const list = chks.length ? Array.from(chks).map(x => Number(x.value)) : [defD];
  list.forEach(ix => {
    evs.push({d:ix, h:Number(h1), dur:dur, t:h1 + ":" + m1 + "-" + h2 + ":" + m2 + " " + tit + noteTxt + rep + bell, c:col});
  });
  sv("o8_evs", evs); closeM(); vCal();
};
