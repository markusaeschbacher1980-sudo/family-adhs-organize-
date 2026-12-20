window.skipRecs = [];
window.skipTips = [];
window.smartRecipes = [
  { id: 1, t: '🍝 Rahm-Erbsen-Pasta (12 Min.)',
    tags: 'pasta teigwaren erbsen rahm käse',
    z: '250g Pasta, 150g Erbsen, 150g Frischkäse',
    s: '1. Pasta & Erbsen 10 Min. kochen.\n2. Abgiessen, Frischkäse unterrühren.' },
  { id: 2, t: '🍳 Schweizer Rührei-Rösti (10 Min.)',
    tags: 'eier rösti kartoffeln tomaten käse',
    z: '1 Pack Rösti, 4 Eier, Tomaten, Reibkäse',
    s: '1. Rösti 5 Min. anbraten.\n2. Eier & Tomaten darüber, 4 Min. stocken.' },
  { id: 3, t: '🌯 Knusper-Wraps (10 Min.)',
    tags: 'wraps poulet mais gurke salat käse',
    z: '4 Wraps, Poulet/Hummus, Mais, Gurke, Käse',
    s: '1. Poulet braten, Gemüse in Schälchen.\n2. Jeder füllt & rollt seinen Wrap selbst.' },
  { id: 4, t: '🧀 Käse-Toast-Schnitten (8 Min.)',
    tags: 'brot toast käse schinken eier apfel',
    z: '4 Vollkornbrote, 150g Käse, 1 Ei, 2 EL Milch',
    s: '1. Käse, Ei & Milch verrühren.\n2. Auf Brot streichen, 7 Min. bei 200 °C backen.' }
];
const fullGuide = [
  { g: 'kind', t: '🧒 ADHS Kind: Hausaufgaben-Start',
    d: 'Erst 20 Min. Pause & Snack, dann 15-Min.-Timer.' },
  { g: 'kind', t: '🧒 ADHS Kind: Ruhiger Morgen',
    d: 'Kleider & Schulsack abends bereitstellen.' },
  { g: 'kind', t: '🧒 ADHS Kind: Übergänge ankündigen',
    d: '5 Min. vor Spiel-Ende kurz vorwarnen.' },
  { g: 'erw', t: '🧑 ADHS Erwachsene: 5-Minuten-Regel',
    d: 'Aufgabe nur 5 Min. starten – danach darf Stopp.' },
  { g: 'erw', t: '🧑 ADHS Erwachsene: Gedanken-Parkplatz',
    d: 'Neue Ideen sofort auf Zettel notieren.' },
  { g: 'erw', t: '🧑 ADHS Erwachsene: Nur 3 Tagesziele',
    d: 'Maximal 3 Hauptaufgaben pro Tag wählen.' },
  { g: 'all', t: '💛 Jesper Juul: Persönliche Sprache',
    d: '«Ich möchte...» statt «Du musst...».' },
  { g: 'all', t: '💛 Jesper Juul: Kooperation',
    d: 'Bei Widerstand fragen, was gerade zu viel ist.' },
  { g: 'all', t: '🇨🇭 Elternnotruf & Pro Juventute CH',
    d: 'Elternnotruf: 0848 35 45 55 • Pro Juventute: 058 261 61 61 • ELPOS ADHS.' }
];
function shareItem(title, body) {
  const txt = title + '\n\n' + body;
  if (navigator.share)
    navigator.share({ title, text: txt }).catch(() => {});
  else if (navigator.clipboard) {
    navigator.clipboard.writeText(txt);
    alert('📋 Kopiert zum Teilen!');
  }
}
function openSmartRec(id) {
  const r = smartRecipes.find(x => x.id === id);
  if (!r) return;
  let h = '<div class="ev"><b>🛒 Zutaten:</b><br>' +
    r.z + '</div><div class="ev" style="white-space:' +
    'pre-line"><b>👨‍🍳 Zubereitung:</b><br>' + r.s +
    '</div><button class="btn" style="width:100%" ' +
    'onclick="shareItem(' + JSON.stringify(r.t) + ',' +
    JSON.stringify(r.z + '\n' + r.s) + ')">' +
    '📤 Rezept teilen</button>';
  showBox(r.t, h);
}
vRatgeber = function(q) {
  q = q || '';
  const w = q.toLowerCase().split(/[\s,]+/).filter(Boolean);
  const cur = smartRecipes.filter(r =>
    !skipRecs.includes(r.id) && (!w.length ||
    w.some(k => (r.t+r.tags+r.z).toLowerCase().includes(k))))[0];
  const tips = fullGuide.filter((x, i) =>
    !skipTips.includes(i) && (x.g === 'all' ||
    x.g === ratGroup) && (!w.length ||
    w.some(k => (x.t+x.d).toLowerCase().includes(k))));
  let h = '<div class="box" style="border-top:4px solid #d97706">';
  h += '<h3>🍳 Küchen- & Rezept-Finder</h3>';
  h += '<input id="ratQ" oninput="vRatgeber(this.value)" ' +
    'value="' + q + '" placeholder="🥕 Was ist in der Küche?" ' +
    'style="width:100%;padding:8px;margin:6px 0">';
  if (cur) {
    h += '<div class="ev" style="background:#fffbeb">' +
      '<b>' + cur.t + '</b><br><small>' + cur.z + '</small>' +
      '<div style="display:flex;gap:5px;margin-top:6px">' +
      '<button class="btn" style="flex:2" onclick="' +
      'openSmartRec(' + cur.id + ')">📖 Zubereitung</button>' +
      '<button class="btn" style="flex:1" onclick="shareItem(' +
      JSON.stringify(cur.t) + ',' + JSON.stringify(cur.z) +
      ')">📤</button><button class="btn" style="flex:1;' +
      'background:#e11d48 !important" onclick="skipRecs.push(' +
      cur.id + ');vRatgeber(ratQ.value)">✕</button></div></div>';
  } else {
    h += '<div class="ev">Alle angesehen! <button class="btn" ' +
      'onclick="skipRecs=[];vRatgeber(\'\')">↺ Neu</button></div>';
  }
  h += '<div style="display:flex;gap:4px;flex-wrap:wrap">' +
    [['bb','Betty Bossi'],['fb','FOOBY'],['jo','Jamie Oliver'],
     ['mg','Migros'],['cp','Coop']].map(([k, l]) =>
    '<button class="btn" style="flex:1;font-size:11px;padding:6px 3px" ' +
    'onclick="openRecipe(\'' + k + '\',ratQ.value)">' + l +
    '</button>').join('') + '</div></div>';
  h += '<div class="box" style="border-top:4px solid #4f46e5;margin-top:10px">';
  h += '<h3>🧠 ADHS- & Eltern-Ratgeber</h3>';
  h += '<div style="display:flex;gap:6px;margin:6px 0">' +
    '<button class="btn" style="flex:1;opacity:' +
    (ratGroup==='kind'?1:0.5) + '" onclick="ratGroup=\'kind\';' +
    'vRatgeber(ratQ.value)">🧒 ADHS Kind</button>' +
    '<button class="btn" style="flex:1;opacity:' +
    (ratGroup==='erw'?1:0.5) + '" onclick="ratGroup=\'erw\';' +
    'vRatgeber(ratQ.value)">🧑 ADHS Erwachsene</button></div>';
  if (!tips.length) {
    h += '<div class="ev">Alle gelesen! <button class="btn" ' +
      'onclick="skipTips=[];vRatgeber(\'\')">↺ Reset</button></div>';
  } else {
    h += tips.slice(0, 2).map(x => {
      const idx = fullGuide.indexOf(x);
      return '<div class="ev" style="display:flex;justify-' +
        'content:space-between;gap:6px"><div><b>' + x.t +
        '</b><br><small>' + x.d + '</small></div><div style="' +
        'display:flex;gap:4px"><button onclick="shareItem(' +
        JSON.stringify(x.t) + ',' + JSON.stringify(x.d) +
        ')" style="border:none;border-radius:50%;width:26px;' +
        'height:26px">📤</button><button onclick="skipTips.push(' +
        idx + ');vRatgeber(ratQ.value)" style="border:none;' +
        'border-radius:50%;width:26px;height:26px">✕</button></div></div>';
    }).join('');
  }
  h += '</div>';
  view.innerHTML = h;
};
function shareItem(title, body) {
  const txt = title + '\n\n' + body;
  if (navigator.share)
    navigator.share({ title, text: txt }).catch(() => {});
  else if (navigator.clipboard) {
    navigator.clipboard.writeText(txt);
    alert('📋 Kopiert zum Teilen!');
  }
}
function openSmartRec(id) {
  const r = smartRecipes.find(x => x.id === id);
  if (!r) return;
  let h = '<div class="ev"><b>🛒 Zutaten:</b><br>' +
    r.z + '</div><div class="ev" style="white-space:' +
    'pre-line"><b>👨‍🍳 Zubereitung:</b><br>' + r.s +
    '</div><button class="btn" style="width:100%" ' +
    'onclick="shareItem(' + JSON.stringify(r.t) + ',' +
    JSON.stringify(r.z + '\n' + r.s) + ')">' +
    '📤 Rezept teilen</button>';
  showBox(r.t, h);
}
vRatgeber = function(q) {
  q = q || '';
  const w = q.toLowerCase().split(/[\s,]+/).filter(Boolean);
  const cur = smartRecipes.filter(r =>
    !skipRecs.includes(r.id) && (!w.length ||
    w.some(k => (r.t+r.tags+r.z).toLowerCase().includes(k))))[0];
  const tips = fullGuide.filter((x, i) =>
    !skipTips.includes(i) && (x.g === 'all' ||
    x.g === ratGroup) && (!w.length ||
    w.some(k => (x.t+x.d).toLowerCase().includes(k))));
  let h = '<div class="box" style="border-top:4px solid #d97706">';
  h += '<h3>🍳 Küchen- & Rezept-Finder</h3>';
  h += '<input id="ratQ" oninput="vRatgeber(this.value)" ' +
    'value="' + q + '" placeholder="🥕 Was ist in der Küche?" ' +
    'style="width:100%;padding:8px;margin:6px 0">';
  if (cur) {
    h += '<div class="ev" style="background:#fffbeb">' +
      '<b>' + cur.t + '</b><br><small>' + cur.z + '</small>' +
      '<div style="display:flex;gap:5px;margin-top:6px">' +
      '<button class="btn" style="flex:2" onclick="' +
      'openSmartRec(' + cur.id + ')">📖 Zubereitung</button>' +
      '<button class="btn" style="flex:1" onclick="shareItem(' +
      JSON.stringify(cur.t) + ',' + JSON.stringify(cur.z) +
      ')">📤</button><button class="btn" style="flex:1;' +
      'background:#e11d48 !important" onclick="skipRecs.push(' +
      cur.id + ');vRatgeber(ratQ.value)">✕</button></div></div>';
  } else {
    h += '<div class="ev">Alle angesehen! <button class="btn" ' +
      'onclick="skipRecs=[];vRatgeber(\'\')">↺ Neu</button></div>';
  }
  h += '<div style="display:flex;gap:4px;flex-wrap:wrap">' +
    [['bb','Betty Bossi'],['fb','FOOBY'],['jo','Jamie Oliver'],
     ['mg','Migros'],['cp','Coop']].map(([k, l]) =>
    '<button class="btn" style="flex:1;font-size:11px;padding:6px 3px" ' +
    'onclick="openRecipe(\'' + k + '\',ratQ.value)">' + l +
    '</button>').join('') + '</div></div>';
  h += '<div class="box" style="border-top:4px solid #4f46e5;margin-top:10px">';
  h += '<h3>🧠 ADHS- & Eltern-Ratgeber</h3>';
  h += '<div style="display:flex;gap:6px;margin:6px 0">' +
    '<button class="btn" style="flex:1;opacity:' +
    (ratGroup==='kind'?1:0.5) + '" onclick="ratGroup=\'kind\';' +
    'vRatgeber(ratQ.value)">🧒 ADHS Kind</button>' +
    '<button class="btn" style="flex:1;opacity:' +
    (ratGroup==='erw'?1:0.5) + '" onclick="ratGroup=\'erw\';' +
    'vRatgeber(ratQ.value)">🧑 ADHS Erwachsene</button></div>';
  if (!tips.length) {
    h += '<div class="ev">Alle gelesen! <button class="btn" ' +
      'onclick="skipTips=[];vRatgeber(\'\')">↺ Reset</button></div>';
  } else {
    h += tips.slice(0, 2).map(x => {
      const idx = fullGuide.indexOf(x);
      return '<div class="ev" style="display:flex;justify-' +
        'content:space-between;gap:6px"><div><b>' + x.t +
        '</b><br><small>' + x.d + '</small></div><div style="' +
        'display:flex;gap:4px"><button onclick="shareItem(' +
        JSON.stringify(x.t) + ',' + JSON.stringify(x.d) +
        ')" style="border:none;border-radius:50%;width:26px;' +
        'height:26px">📤</button><button onclick="skipTips.push(' +
        idx + ');vRatgeber(ratQ.value)" style="border:none;' +
        'border-radius:50%;width:26px;height:26px">✕</button></div></div>';
    }).join('');
  }
  h += '</div>';
  view.innerHTML = h;
};
window.ratFolder = null;
function iosRow(ico, bg, title, sub, onclickStr) {
  return '<div onclick="' + onclickStr + '" style="display:flex;align-items:center;gap:12px;padding:11px 12px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer">' +
    '<div style="width:34px;height:34px;border-radius:8px;background:' + bg + ';color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px">' + ico + '</div>' +
    '<div style="flex:1"><b style="font-size:14px">' + title + '</b><br><small style="color:#64748b">' + sub + '</small></div>' +
    '<span style="color:#cbd5e1;font-size:20px;font-weight:700">›</span></div>';
}
vRatgeber = function(q) {
  q = q || '';
  const w = q.toLowerCase().split(/[\s,]+/).filter(Boolean);
  let h = '<div class="box" style="background:transparent !important;box-shadow:none;padding:0">';
  if (ratFolder && !q) {
    h += '<button onclick="ratFolder=null;vRatgeber(\'\')" style="background:none;border:none;color:#0284c7;font-size:15px;font-weight:700;padding:4px 0 8px;cursor:pointer">‹ Ratgeber-Ordner</button>';
  } else {
    h += '<h3 style="margin:4px 0 8px">📚 Ratgeber</h3>';
  }
  h += '<input id="ratQ" oninput="vRatgeber(this.value)" value="' + q + '" placeholder="🔍 Suche (Eier, Pasta, Juul, Fokus...)" style="width:100%;padding:9px;border-radius:10px;border:1px solid #cbd5e1;margin-bottom:10px;background:#fff">';
  if (!ratFolder && !q) {
    h += '<div style="border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;margin-bottom:10px">';
    h += iosRow('🍳', '#d97706', 'Küchen- & Rezept-Finder', 'Was ist im Kühlschrank? • Rezepte & Portale', 'ratFolder=\'cook\';vRatgeber(\'\')');
    h += iosRow('🧒', '#4f46e5', 'ADHS Kind & Alltag', 'Hausaufgaben, Morgen-Start & Übergänge', 'ratFolder=\'kind\';ratGroup=\'kind\';vRatgeber(\'\')');
    h += iosRow('🧑', '#0284c7', 'ADHS Erwachsene & Fokus', '5-Minuten-Regel, Struktur & Reiz-Stopp', 'ratFolder=\'erw\';ratGroup=\'erw\';vRatgeber(\'\')');
    h += iosRow('💛', '#16a34a', 'Jesper Juul & Elternratgeber CH', 'Gleichwürdigkeit, Elternnotruf & ELPOS', 'ratFolder=\'juul\';vRatgeber(\'\')');
    h += '</div>';
  }
  if (ratFolder === 'cook' || q) {
    const cur = smartRecipes.filter(r => !skipRecs.includes(r.id) && (!w.length || w.some(k => (r.t+r.tags+r.z).toLowerCase().includes(k))))[0];
    h += '<div class="box" style="border-radius:14px;margin-bottom:10px"><b>🍳 Rezept-Vorschlag</b>';
    if (cur) {
      h += '<div class="ev" style="background:#fffbeb;margin-top:6px"><b>' + cur.t + '</b><br><small>' + cur.z + '</small>';
      h += '<div style="display:flex;gap:5px;margin-top:8px"><button class="btn" style="flex:2" onclick="openSmartRec(' + cur.id + ')">📖 Zubereitung</button>';
      h += '<button class="btn" style="flex:1" onclick="shareItem(' + JSON.stringify(cur.t) + ',' + JSON.stringify(cur.z) + ')">📤</button>';
      h += '<button class="btn" style="flex:1;background:#e11d48 !important" onclick="skipRecs.push(' + cur.id + ');vRatgeber(ratQ.value)">✕</button></div></div>';
    } else {
      h += '<div class="ev" style="margin-top:6px">Alle angesehen! <button class="btn" onclick="skipRecs=[];vRatgeber(\'\')">↺ Neu</button></div>';
    }
    h += '<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px">' + [['bb','Betty Bossi'],['fb','FOOBY'],['jo','Jamie Oliver'],['mg','Migros'],['cp','Coop']]
      .map(([k, l]) => '<button class="btn" style="flex:1;font-size:11px;padding:6px 3px" onclick="openRecipe(\'' + k + '\',ratQ.value)">' + l + '</button>').join('') + '</div></div>';
  }
  if (ratFolder === 'kind' || ratFolder === 'erw' || ratFolder === 'juul' || q) {
    const grp = ratFolder === 'juul' ? 'all' : ratFolder;
    const tips = fullGuide.filter((x, i) => !skipTips.includes(i) && (q || x.g === grp) && (!w.length || w.some(k => (x.t+x.d).toLowerCase().includes(k))));
    h += '<div class="box" style="border-radius:14px">';
    if (!tips.length) {
      h += '<div class="ev">Alle gelesen! <button class="btn" onclick="skipTips=[];vRatgeber(\'\')">↺ Reset</button></div>';
    } else {
      h += tips.slice(0, 2).map(x => {
        const idx = fullGuide.indexOf(x);
        return '<div class="ev" style="display:flex;justify-content:space-between;gap:6px"><div><b>' + x.t + '</b><br><small>' + x.d + '</small></div>' +
          '<div style="display:flex;gap:4px"><button onclick="shareItem(' + JSON.stringify(x.t) + ',' + JSON.stringify(x.d) + ')" style="border:none;border-radius:50%;width:26px;height:26px">📤</button>' +
          '<button onclick="skipTips.push(' + idx + ');vRatgeber(ratQ.value)" style="border:none;border-radius:50%;width:26px;height:26px">✕</button></div></div>';
      }).join('');
    }
    h += '</div>';
  }
  h += '</div>';
  view.innerHTML = h;
};
window.ratFolder = null;
function iosRow(ico, bg, title, sub, onclickStr) {
  return '<div onclick="' + onclickStr + '" style="display:flex;align-items:center;gap:12px;padding:11px 12px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer">' +
    '<div style="width:34px;height:34px;border-radius:8px;background:' + bg + ';color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px">' + ico + '</div>' +
    '<div style="flex:1"><b style="font-size:14px">' + title + '</b><br><small style="color:#64748b">' + sub + '</small></div>' +
    '<span style="color:#cbd5e1;font-size:20px;font-weight:700">›</span></div>';
}
vRatgeber = function(q) {
  q = q || '';
  const w = q.toLowerCase().split(/[\s,]+/).filter(Boolean);
  let h = '<div class="box" style="background:transparent !important;box-shadow:none;padding:0">';
  if (ratFolder && !q) {
    h += '<button onclick="ratFolder=null;vRatgeber(\'\')" style="background:none;border:none;color:#0284c7;font-size:15px;font-weight:700;padding:4px 0 8px;cursor:pointer">‹ Ratgeber-Ordner</button>';
  } else {
    h += '<h3 style="margin:4px 0 8px">📚 Ratgeber</h3>';
  }
  h += '<input id="ratQ" oninput="vRatgeber(this.value)" value="' + q + '" placeholder="🔍 Suche (Eier, Pasta, Juul, Fokus...)" style="width:100%;padding:9px;border-radius:10px;border:1px solid #cbd5e1;margin-bottom:10px;background:#fff">';
  if (!ratFolder && !q) {
    h += '<div style="border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;margin-bottom:10px">';
    h += iosRow('🍳', '#d97706', 'Küchen- & Rezept-Finder', 'Was ist im Kühlschrank? • Rezepte & Portale', 'ratFolder=\'cook\';vRatgeber(\'\')');
    h += iosRow('🧒', '#4f46e5', 'ADHS Kind & Alltag', 'Hausaufgaben, Morgen-Start & Übergänge', 'ratFolder=\'kind\';ratGroup=\'kind\';vRatgeber(\'\')');
    h += iosRow('🧑', '#0284c7', 'ADHS Erwachsene & Fokus', '5-Minuten-Regel, Struktur & Reiz-Stopp', 'ratFolder=\'erw\';ratGroup=\'erw\';vRatgeber(\'\')');
    h += iosRow('💛', '#16a34a', 'Jesper Juul & Elternratgeber CH', 'Gleichwürdigkeit, Elternnotruf & ELPOS', 'ratFolder=\'juul\';vRatgeber(\'\')');
    h += '</div>';
  }
  if (ratFolder === 'cook' || q) {
    const cur = smartRecipes.filter(r => !skipRecs.includes(r.id) && (!w.length || w.some(k => (r.t+r.tags+r.z).toLowerCase().includes(k))))[0];
    h += '<div class="box" style="border-radius:14px;margin-bottom:10px"><b>🍳 Rezept-Vorschlag</b>';
    if (cur) {
      h += '<div class="ev" style="background:#fffbeb;margin-top:6px"><b>' + cur.t + '</b><br><small>' + cur.z + '</small>';
      h += '<div style="display:flex;gap:5px;margin-top:8px"><button class="btn" style="flex:2" onclick="openSmartRec(' + cur.id + ')">📖 Zubereitung</button>';
      h += '<button class="btn" style="flex:1" onclick="shareItem(' + JSON.stringify(cur.t) + ',' + JSON.stringify(cur.z) + ')">📤</button>';
      h += '<button class="btn" style="flex:1;background:#e11d48 !important" onclick="skipRecs.push(' + cur.id + ');vRatgeber(ratQ.value)">✕</button></div></div>';
    } else {
      h += '<div class="ev" style="margin-top:6px">Alle angesehen! <button class="btn" onclick="skipRecs=[];vRatgeber(\'\')">↺ Neu</button></div>';
    }
    h += '<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px">' + [['bb','Betty Bossi'],['fb','FOOBY'],['jo','Jamie Oliver'],['mg','Migros'],['cp','Coop']]
      .map(([k, l]) => '<button class="btn" style="flex:1;font-size:11px;padding:6px 3px" onclick="openRecipe(\'' + k + '\',ratQ.value)">' + l + '</button>').join('') + '</div></div>';
  }
  if (ratFolder === 'kind' || ratFolder === 'erw' || ratFolder === 'juul' || q) {
    const grp = ratFolder === 'juul' ? 'all' : ratFolder;
    const tips = fullGuide.filter((x, i) => !skipTips.includes(i) && (q || x.g === grp) && (!w.length || w.some(k => (x.t+x.d).toLowerCase().includes(k))));
    h += '<div class="box" style="border-radius:14px">';
    if (!tips.length) {
      h += '<div class="ev">Alle gelesen! <button class="btn" onclick="skipTips=[];vRatgeber(\'\')">↺ Reset</button></div>';
    } else {
      h += tips.slice(0, 2).map(x => {
        const idx = fullGuide.indexOf(x);
        return '<div class="ev" style="display:flex;justify-content:space-between;gap:6px"><div><b>' + x.t + '</b><br><small>' + x.d + '</small></div>' +
          '<div style="display:flex;gap:4px"><button onclick="shareItem(' + JSON.stringify(x.t) + ',' + JSON.stringify(x.d) + ')" style="border:none;border-radius:50%;width:26px;height:26px">📤</button>' +
          '<button onclick="skipTips.push(' + idx + ');vRatgeber(ratQ.value)" style="border:none;border-radius:50%;width:26px;height:26px">✕</button></div></div>';
      }).join('');
    }
    h += '</div>';
  }
  h += '</div>';
  view.innerHTML = h;
};
if (localStorage.getItem('fa_unlocked') === '1') {
  isUnlocked = true;
}
const _origLogin = doLogin;
doLogin = async function() {
  await _origLogin();
  if (isUnlocked) localStorage.setItem('fa_unlocked', '1');
};
const _origReg = doRegister;
doRegister = async function() {
  await _origReg();
  if (isUnlocked) localStorage.setItem('fa_unlocked', '1');
};
lockApp = function() {
  isUnlocked = false;
  localStorage.removeItem('fa_unlocked');
  closeDrw(); vCal();
};
const _vhOut = vHub;
vHub = function() {
  _vhOut();
  Array.from(view.querySelectorAll('button')).forEach(b => {
    if (b.textContent.includes('sperren')) b.textContent = '🚪 Ausloggen & App sperren';
  });
};
vCal();
applyProDesign = function() {
  const old = document.getElementById('usrCss');
  if (old) old.remove();
  let st = document.getElementById('proCss');
  if (!st) {
    st = document.createElement('style');
    st.id = 'proCss';
    document.head.appendChild(st);
  }
  const s = proCfg.side === 'right' ?
    'left:auto;right:0;' : 'left:0;right:auto;';
  st.textContent =
    'body{background:' + proCfg.bg + ' !important;}' +
    '.box{background:' + proCfg.card + ' !important;}' +
    '.btn{background:' + proCfg.btn + ' !important;color:#fff !important;}' +
    '#pnl{position:fixed;top:0;bottom:0;' + s + 'width:260px;overflow-y:auto;}' +
    '#pnl button{background:' + proCfg.mBg + ' !important;' +
    'color:' + proCfg.mFg + ' !important;' +
    'border:1.5px solid ' + proCfg.mBd + ' !important;}';
  if (typeof syncMenuOrder === 'function') syncMenuOrder();
};
applyProDesign();
function liveColor(key, val) {
  proCfg[key] = val;
  if (key === 'btn') proCfg.mBd = val;
  if (key === 'card') proCfg.mBg = val;
  saveProCfg();
}
const _origApply = applyProDesign;
applyProDesign = function() {
  _origApply();
  const st = document.getElementById('proCss');
  if (st) st.textContent +=
    '#fab{background:' + proCfg.btn + ' !important;}' +
    'html,body,#view{background:' + proCfg.bg + ' !important;}';
};
const _vhCol = vHub;
vHub = function() {
  _vhCol();
  const ins = view.querySelectorAll('input[type="color"]');
  const keys = ['bg', 'card', 'btn'];
  ins.forEach((el, i) => {
    if (keys[i]) {
      el.oninput = function() { liveColor(keys[i], this.value); };
      el.onchange = function() { liveColor(keys[i], this.value); };
    }
  });
};
applyProDesign();
applyProDesign = function() {
  let st = document.getElementById('proCss');
  if (!st) {
    st = document.createElement('style');
    st.id = 'proCss';
    document.head.appendChild(st);
  }
  const s = proCfg.side === 'right' ?
    'left:auto !important;right:0 !important;' :
    'left:0 !important;right:auto !important;';
  const topDir = proCfg.side === 'right' ?
    'flex-direction:row-reverse;' : '';
  st.textContent =
    'html,body,#view,.main{background:' + proCfg.bg + ' !important;}' +
    '.box,#top,#dock{background:' + proCfg.card + ' !important;}' +
    '.btn,#fab{background:' + proCfg.btn + ' !important;color:#fff !important;}' +
    '#dock button{color:' + proCfg.btn + ' !important;}' +
    '#top{' + topDir + '}' +
    '#pnl{position:fixed !important;top:0;bottom:0;' + s + 'width:260px;overflow-y:auto;}' +
    '#pnl button{background:' + proCfg.mBg + ' !important;' +
    'color:' + proCfg.mFg + ' !important;' +
    'border:1.5px solid ' + proCfg.mBd + ' !important;}';
  if (typeof syncMenuOrder === 'function') syncMenuOrder();
};
applyProDesign();
function setBtnColor(col) {
  proCfg.btn = col;
  proCfg.mBd = col;
  localStorage.setItem('fa_procfg', JSON.stringify(proCfg));
  document.querySelectorAll('.btn,#fab').forEach(b => {
    if (!b.closest('#hubC')) b.style.setProperty('background', col, 'important');
  });
  applyProDesign();
}
const _vhPick = vHub;
vHub = function() {
  _vhPick();
  const ins = view.querySelectorAll('input[type="color"]');
  if (ins[0]) ins[0].addEventListener('input', e => {
    proCfg.bg = e.target.value; saveProCfg();
  });
  if (ins[1]) ins[1].addEventListener('input', e => {
    proCfg.card = e.target.value; saveProCfg();
  });
  if (ins[2]) ins[2].addEventListener('input', e => {
    setBtnColor(e.target.value);
  });
  const cols = ['#4f46e5','#0284c7','#16a34a','#d97706','#e11d48','#7c3aed','#0f172a','#db2777'];
  const bar = '<div id="hubC" style="display:flex;gap:6px;justify-content:center;margin:8px 0">' +
    cols.map(c => '<button onclick="setBtnColor(\'' + c + '\')" style="width:26px;height:26px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #94a3b8;background:' + c + ';cursor:pointer"></button>').join('') + '</div>';
  if (ins[2]) ins[2].parentElement.parentElement.insertAdjacentHTML('afterend', bar);
};
