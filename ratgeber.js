window.vWissen = function(tab = "adhs", q = ""){
  const tabs = [
    ["adhs", "🧠 ADHS-Index"],
    ["eltern", "👨‍👩‍👧 Eltern & Familie"],
    ["ch", "🇨🇭 Anlaufstellen CH"],
    ["rezepte", "🛒 Rezepte"],
    ["garmin", "⌚ Garmin & Notizen"]
  ];
  const notes = ld("o7_gnotes", ["Abends 30 Min. vor dem Schlafen Bildschirme dimmen"]);
  const sw = ld("o7_sw", {ich:{ok:true,s:7.5,st:28}, frau:{ok:false,s:6.5,st:42}});

  let h = '<div class="box" style="max-width:760px;margin:0 auto"><h3>📚 Ratgeber & Familien-Wissen</h3><br>';
  h += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">';
  tabs.forEach(x => {
    h += '<button class="' + (tab === x[0] ? 'btn' : 'btn-g') + '" onclick="vWissen(\'' + x[0] + '\')">' + x[1] + '</button>';
  });
  h += '</div>';

  if(tab === "adhs" || tab === "eltern"){
    const rows = tab === "adhs" ? [
      ["⏱ 5-Minuten-Regel gegen Aufschieberitis", "Timer auf genau 5 Minuten stellen und nur 5 Teile wegräumen. Meistens bleibt man danach von selbst dran."],
      ["💊 Medikamente & Rebound am Abend", "30 Minuten vor Wirkungs-Ende einen proteinreichen Snack (Quark, Nüsse, Käse) essen und 15 Minuten Reizpause einplanen."],
      ["🌊 Gefühlssturm & Reizüberflutung", "Ruhig bleiben, Licht und Lautstärke senken, nicht diskutieren – erst wenn der Sturm vorbei ist, gemeinsam besprechen."],
      ["🍳 Dopamin-Frühstück für Fokus", "Eiweiss am Morgen (Eier, Joghurt, Haferflocken mit Nüssen) stabilisiert die Konzentration deutlich besser als Zucker."],
      ["👁️ Time Blindness (Zeitgefühl)", "Immer sichtbare Timer oder farbig ausgefüllte Kalender-Blöcke nutzen, damit Zeitspannen greifbar werden."]
    ] : [
      ["🌙 Abendroutine ohne Machtkampf", "Fester 3-Schritte-Ablauf: 1. Pyjama anziehen, 2. Zähneputzen, 3. Eine Geschichte lesen – jeden Abend gleich."],
      ["📱 Bildschirmzeit klar & fair regeln", "Dauer vor dem Start abmachen und den sichtbaren Wecker klingeln lassen, damit nicht die Eltern der «Bösewicht» sind."],
      ["🏫 Schule & Nachteilsausgleich (Schweiz)", "Bei diagnostiziertem ADHS besteht in der Schweiz Anspruch auf Nachteilsausgleich (z.B. mehr Prüfungszeit oder ruhiger Arbeitsplatz)."],
      ["💬 Entscheidungsmüdigkeit vermeiden", "Statt offener Fragen («Was willst du anziehen?») zwei klare Optionen geben («Zuerst Socken oder Pullover?»)."],
      ["🏆 Positives verstärken (Dopamin)", "Sofort loben, wenn ein Schritt klappt – das ADHS-Gehirn braucht unmittelbare Rückmeldung."]
    ];

    h += '<input id="rgSrch" value="' + q + '" oninput="vWissen(\'' + tab + '\',this.value)" placeholder="🔍 Suchhilfe: Stichwort eingeben (z.B. Schlaf, Rebound, Schule, Routine)..." style="width:100%;padding:9px;margin-bottom:12px;border:1px solid #d97706;border-radius:10px;background:#fff">';
    rows.filter(r => (r[0] + r[1]).toLowerCase().includes(q.toLowerCase())).forEach(r => {
      h += '<div class="ev" style="display:block;padding:11px"><b>' + r[0] + '</b><div style="font-size:12px;margin-top:4px;line-height:1.45">' + r[1] + '</div></div>';
    });
  } else if(tab === "ch"){
    h += '<div class="ev"><div><b>🇨🇭 elpos Schweiz (ADHS-Organisation)</b><div style="font-size:12px">Beratung für Eltern & Erwachsene, Kurse und Austauschgruppen</div></div><a class="btn" style="text-decoration:none" href="https://elpos.ch" target="_blank" rel="noopener">Öffnen ↗</a></div>';
    h += '<div class="ev"><div><b>🏥 UPD Bern – ADHS-Sprechstunde</b><div style="font-size:12px">Abklärung und Behandlung für Kinder, Jugendliche & Erwachsene (Region Bern / Köniz)</div></div><a class="btn" style="text-decoration:none" href="https://upd.ch" target="_blank" rel="noopener">Öffnen ↗</a></div>';
    h += '<div class="ev"><div><b>📞 Elternnotruf Schweiz (24h)</b><div style="font-size:12px">Kostenlose, vertrauliche Unterstützung rund um die Uhr: Tel. 0848 35 45 55</div></div><a class="btn" style="text-decoration:none" href="https://elternnotruf.ch" target="_blank" rel="noopener">Öffnen ↗</a></div>';
  } else if(tab === "rezepte"){
    h += '<div style="background:#faf3dd;padding:12px;border-radius:12px;margin-bottom:12px"><b>🔍 Zutat oder Rezept direkt suchen:</b>';
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><input id="rzIn" placeholder="z.B. Pasta, Rösti, Poulet, Suppe..." style="flex:1;min-width:160px;padding:8px;border:1px solid #d97706;border-radius:10px;background:#fff">';
    h += '<button class="btn" style="background:#ff6600" onclick="window.open(\'https://migros.ch(rzIn.value||\'schnell\'),\'_blank\')">🟠 Migusto ↗</button>';
    h += '<button class="btn" style="background:#e11d48" onclick="window.open(\'https://fooby.ch(rzIn.value||\'schnell\'),\'_blank\')">🔴 Fooby ↗</button>';
    h += '<button class="btn" style="background:#d97706" onclick="window.open(\'https://bettybossi.ch(rzIn.value||\'schnell\'),\'_blank\')">🟡 Betty Bossi ↗</button></div></div>';
    h += '<b>⚡ 15-Minuten-ADHS-Blitzrezepte (mit 1-Klick-Einkaufsliste):</b><br><br>';
    [
      ["🍝 One-Pot-Pasta (15 Min.)", "Teigwaren, Cherrytomaten, Mozzarella, Basilikum"],
      ["🧀 Schnelle Älplermagronen & Apfelmus (20 Min.)", "Hörnli, Kartoffeln, Reibkäse, Rahm, Apfelmus"],
      ["🍳 Rösti-Pfanne mit Spiegelei & Salat (15 Min.)", "Fertig-Rösti, Eier, Schnittlauch, grüner Salat"]
    ].forEach(r => {
      h += '<div class="ev"><div><b>' + r[0] + '</b><div style="font-size:12px">' + r[1] + '</div></div><button class="btn" onclick="td.push(\'Einkauf: ' + r[1] + '\');sv(\'o7_td\',td);alert(\'✓ Zutaten in To-dos / Einkauf übernommen!\')">+ Einkauf</button></div>';
    });
  } else {
    h += '<div class="ev"><div><b>⌚ Ich (' + (sw.ich.ok ? 'gekoppelt' : 'gesperrt') + ')</b><div style="font-size:12px">Schlaf: ' + sw.ich.s + ' Std. • Stresslevel: ' + sw.ich.st + '/100</div></div><button class="btn-g" onclick="const s=ld(\'o7_sw\',{ich:{ok:true,s:7.5,st:28},frau:{ok:false,s:6.5,st:42}});s.ich.ok=!s.ich.ok;sv(\'o7_sw\',s);vWissen(\'garmin\')">Umschalten</button></div>';
    h += '<div class="ev"><div><b>⌚ Frau (' + (sw.frau.ok ? 'gekoppelt' : 'gesperrt') + ')</b><div style="font-size:12px">Schlaf: ' + sw.frau.s + ' Std. • Stresslevel: ' + sw.frau.st + '/100</div></div><button class="btn-g" onclick="const s=ld(\'o7_sw\',{ich:{ok:true,s:7.5,st:28},frau:{ok:false,s:6.5,st:42}});s.frau.ok=!s.frau.ok;sv(\'o7_sw\',s);vWissen(\'garmin\')">Umschalten</button></div>';
    h += '<div style="display:flex;gap:6px;margin:12px 0"><input id="gnIn" placeholder="Familien-Kommentar hinterlassen..." style="flex:1;padding:8px;border:1px solid #d97706;border-radius:10px;background:#fff"><button class="btn" onclick="if(gnIn.value.trim()){const n=ld(\'o7_gnotes\',[]);n.unshift(gnIn.value.trim());sv(\'o7_gnotes\',n);vWissen(\'garmin\')}">Senden</button></div>';
    notes.forEach((n, i) => {
      h += '<div class="ev"><span>💬 ' + n + '</span><button class="btn-g" onclick="const a=ld(\'o7_gnotes\',[]);a.splice(' + i + ',1);sv(\'o7_gnotes\',a);vWissen(\'garmin\')">✕</button></div>';
    });
  }

  document.getElementById("view").innerHTML = h + '</div>';
  const inp = document.getElementById("rgSrch");
  if(inp && q){ inp.focus(); inp.setSelectionRange(q.length, q.length); }
};
