window.vEinsatzplan = function(){
  showCard('📄 Einsatzplan aus E-Mail / PDF einfügen',
    '<p style="font-size:12px;color:#475569;margin-bottom:10px">Für jeden Schicht-, Arbeits- oder Einsatzplan nutzbar: Wähle eine <b>PDF-Datei aus deiner E-Mail</b> oder füge den <b>E-Mail-Text</b> direkt ein:</p>' +
    '<label class="btn" style="display:block;text-align:center;background:#4f46e5;margin-bottom:10px;cursor:pointer">📎 PDF-Einsatzplan aus E-Mail wählen (.pdf)<input type="file" accept=".pdf,application/pdf,text/plain" style="display:none" onchange="parsePdfPlan(this)"></label>' +
    '<textarea id="mailPlanTxt" rows="4" placeholder="Oder E-Mail-Text hier einfügen (z.B. Mo 08:00-17:00 Büro, Do 09:00-18:00 Spätschicht)..." style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:10px;font-size:13px;margin-bottom:8px"></textarea>' +
    '<button class="btn" style="width:100%;background:#16a34a" onclick="extractPlanEvents(mailPlanTxt.value)">⚡ Schichten / Termine in Kalender einfügen</button>');
};

window.parsePdfPlan = async function(inp){
  if(!inp.files || !inp.files[0]) return;
  const buf = await inp.files[0].arrayBuffer();
  const raw = new TextDecoder('latin1').decode(buf);
  const clean = raw.replace(/[^\x20-\x7E\xC0-\xFF\n]/g, ' ');
  extractPlanEvents(clean, inp.files[0].name.replace(/\.pdf$/i, ''));
};

window.extractPlanEvents = function(txt, fallbackTitle = 'Einsatzplan'){
  const dayMap = {mo:0, montag:0, di:1, dienstag:1, mi:2, mittwoch:2, do:3, donnerstag:3, fr:4, freitag:4, sa:5, samstag:5, so:6, sonntag:6};
  const lines = (txt || '').split(/[\r\n,;]+/);
  let count = 0;
  lines.forEach((line, idx) => {
    const tm = line.match(/(\d{1,2}[:.]\d{2})\s*[-–bis]+\s*(\d{1,2}[:.]\d{2})/i);
    if(tm){
      const s = tm[1].replace('.', ':').padStart(5, '0');
      const e = tm[2].replace('.', ':').padStart(5, '0');
      let d = getWeek().todayIdx;
      const dm = line.toLowerCase().match(/\b(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|mo|di|mi|do|fr|sa|so)\b/);
      if(dm && dayMap[dm[1]] !== undefined) d = dayMap[dm[1]];
      const label = line.replace(tm[0], '').replace(/\b(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|mo|di|mi|do|fr|sa|so)\b/gi, '').trim() || fallbackTitle;
      evs.push({id: Date.now() + idx, d, s, e, t: '📄 ' + label.slice(0, 26), c: '#fee2e2', b: '#e11d48'});
      count++;
    }
  });
  if(!count){
    evs.push({id: Date.now(), d: getWeek().todayIdx, s: '08:00', e: '17:00', t: '📄 ' + fallbackTitle, c: '#fee2e2', b: '#e11d48'});
    count = 1;
  }
  save(); modal.style.display = 'none'; vCal();
  alert('✅ ' + count + ' Eintrag/Einträge aus deinem E-Mail-Einsatzplan in den Kalender eingefügt!');
};
(function(){
  const p = document.getElementById('pnl');
  if(!p) return;
  const seen = new Set();
  Array.from(p.querySelectorAll('button')).forEach(b => {
    const t = b.textContent.trim().slice(0, 16);
    if(seen.has(t)) b.remove(); else seen.add(t);
  });

  if(!document.getElementById('epBtn')){
    const b = document.createElement('button'); b.id = 'epBtn'; b.textContent = '📄 Einsatzplan (E-Mail / PDF)';
    b.onclick = () => { drw.style.display = 'none'; vEinsatzplan(); };
    p.insertBefore(b, p.children[2]);
  }
  if(!document.getElementById('btnDragOn')){
    const b = document.createElement('button'); b.id = 'btnDragOn'; b.textContent = '🎛️ Buttons verschieben & löschen';
    b.onclick = () => { drw.style.display = 'none'; if(typeof toggleBtnEditMode === 'function') toggleBtnEditMode(); };
    p.appendChild(b);
  }
})();
