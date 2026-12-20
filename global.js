'use strict';
/* Milr Global Tools (2026-12-20): additive module, no existing feature
   removed. World clock/timezone, unit + currency, languages, writing/code
   templates, local CSV/text data analysis, tasks/notes, preferences.
   Everything here runs in the browser; currency uses a public rate API
   with source + update time. No keys, no fake features. */
(function () {
  var LANGS = [['en','English'],['bn','বাংলা (Bengali)'],['hi','हिन्दी (Hindi)'],['ur','اردو (Urdu)'],['ar','العربية (Arabic)'],['ja','日本語 (Japanese)'],['zh','中文 (Chinese)'],['es','Español (Spanish)'],['fr','Français (French)'],['de','Deutsch (German)'],['pt','Português (Portuguese)'],['ru','Русский (Russian)'],['ko','한국어 (Korean)'],['tr','Türkçe (Turkish)'],['id','Bahasa Indonesia'],['ms','Bahasa Melayu (Malay)'],['th','ไทย (Thai)'],['vi','Tiếng Việt (Vietnamese)'],['it','Italiano (Italian)'],['nl','Nederlands (Dutch)'],['fa','فارسی (Persian)'],['ne','नेपाली (Nepali)'],['ta','தமிழ் (Tamil)'],['te','తెలుగు (Telugu)'],['mr','मराठी (Marathi)'],['pa','ਪੰਜਾਬੀ (Punjabi)'],['sw','Kiswahili (Swahili)'],['pl','Polski (Polish)'],['uk','Українська (Ukrainian)'],['el','Ελληνικά (Greek)'],['he','עברית (Hebrew)'],['sv','Svenska (Swedish)'],['da','Dansk (Danish)'],['no','Norsk (Norwegian)'],['fi','Suomi (Finnish)'],['ro','Română (Romanian)'],['cs','Čeština (Czech)'],['hu','Magyar (Hungarian)'],['fil','Filipino']];
  var CITIES = [['Dhaka','Asia/Dhaka'],['Kolkata','Asia/Kolkata'],['Karachi','Asia/Karachi'],['Dubai','Asia/Dubai'],['Riyadh','Asia/Riyadh'],['Tokyo','Asia/Tokyo'],['Singapore','Asia/Singapore'],['Kuala Lumpur','Asia/Kuala_Lumpur'],['London','Europe/London'],['Paris','Europe/Paris'],['New York','America/New_York'],['Los Angeles','America/Los_Angeles'],['Toronto','America/Toronto'],['Sydney','Australia/Sydney'],['UTC','UTC']];
  var UNITS = {
    length: { km:1000, m:1, cm:0.01, mm:0.001, mile:1609.344, yard:0.9144, foot:0.3048, inch:0.0254 },
    weight: { kg:1, g:0.001, tonne:1000, pound:0.45359237, ounce:0.028349523125 },
    area: { sqm:1, sqft:0.09290304, acre:4046.8564224, hectare:10000, decimal:40.468564224, katha:66.8903, bigha:1337.806 },
    volume: { litre:1, ml:0.001, gallon_us:3.785411784, cubic_m:1000 },
    speed: { kmh:1, mph:1.609344, ms:3.6, knot:1.852 },
    data: { byte:1, KB:1024, MB:1048576, GB:1073741824, TB:1099511627776 }
  };
  function convertUnit(kind, value, from, to) {
    var v = Number(value);
    if (!isFinite(v)) return null;
    if (kind === 'temp') {
      var c = from === 'C' ? v : from === 'F' ? (v - 32) * 5 / 9 : v - 273.15;
      return to === 'C' ? c : to === 'F' ? c * 9 / 5 + 32 : c + 273.15;
    }
    var table = UNITS[kind];
    if (!table || !(from in table) || !(to in table)) return null;
    return v * table[from] / table[to];
  }
  function stats(nums) {
    var a = nums.filter(function (n) { return isFinite(n); }).slice().sort(function (x, y) { return x - y; });
    if (!a.length) return null;
    var sum = a.reduce(function (s, n) { return s + n; }, 0);
    var mid = Math.floor(a.length / 2);
    return { count: a.length, sum: sum, mean: sum / a.length,
      median: a.length % 2 ? a[mid] : (a[mid - 1] + a[mid]) / 2,
      min: a[0], max: a[a.length - 1] };
  }
  function parseCSV(text) {
    var rows = [], row = [], cell = '', quoted = false, s = String(text || '');
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (quoted) {
        if (ch === '"' && s[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') quoted = false;
        else cell += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ',') { row.push(cell); cell = ''; }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && s[i + 1] === '\n') i++;
        row.push(cell); cell = '';
        if (row.length > 1 || row[0].trim() !== '') rows.push(row);
        row = [];
      } else cell += ch;
    }
    row.push(cell);
    if (row.length > 1 || row[0].trim() !== '') rows.push(row);
    return rows;
  }
  function analyseCSV(text) {
    var rows = parseCSV(text);
    if (!rows.length) return { rows: 0, cols: 0, columns: [] };
    var head = rows[0], body = rows.slice(1);
    var cols = head.map(function (h, ci) {
      var vals = body.map(function (r) { return (r[ci] == null ? '' : String(r[ci]).trim()); });
      var nums = vals.filter(function (v) { return v !== '' && isFinite(Number(v)); }).map(Number);
      return { name: h || ('Column ' + (ci + 1)), missing: vals.filter(function (v) { return v === ''; }).length,
        numeric: nums.length, stats: stats(nums) };
    });
    return { rows: body.length, cols: head.length, columns: cols };
  }
  function textStats(text) {
    var s = String(text || '');
    var words = s.trim() ? s.trim().split(/\s+/).length : 0;
    var sentences = (s.match(/[^.!?।]+[.!?।]+/g) || []).length;
    return { chars: s.length, words: words, sentences: sentences,
      readingMinutes: Math.max(0, Math.round(words / 180 * 10) / 10) };
  }
  function ageYears(birthISO, now) {
    var b = new Date(birthISO), n = now || new Date();
    if (isNaN(b) || b > n) return null;
    var age = n.getFullYear() - b.getFullYear();
    var m = n.getMonth() - b.getMonth();
    if (m < 0 || (m === 0 && n.getDate() < b.getDate())) age--;
    return age;
  }
  function compound(principal, yearlyPct, years, perYear) {
    var p = Number(principal), r = Number(yearlyPct) / 100, y = Number(years), n = Number(perYear) || 1;
    if (![p, r, y].every(isFinite) || p < 0 || y < 0) return null;
    return p * Math.pow(1 + r / n, n * y);
  }
  var api = { LANGS: LANGS, CITIES: CITIES, UNITS: UNITS, convertUnit: convertUnit,
    stats: stats, parseCSV: parseCSV, analyseCSV: analyseCSV, textStats: textStats,
    ageYears: ageYears, compound: compound };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  var $id = function (id) { return document.getElementById(id); };
  var bn = function () { return typeof uiLang === 'function' && uiLang() === 'bn'; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]; }); };
  var load = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  var save = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var prefs = load('milr_global_prefs', {});
  var tab = 'world', clockTimer = null;

  function askMilr(text) {
    var input = $id('input'), send = $id('send');
    if (!input || !send) return;
    if (typeof closeModal === 'function') closeModal('globalModal');
    input.value = String(text).slice(0, 4000);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    send.click();
  }
  function langOptions(sel) {
    return LANGS.map(function (l) { return '<option value="' + l[0] + '"' + (l[0] === sel ? ' selected' : '') + '>' + esc(l[1]) + '</option>'; }).join('');
  }
  function cityOptions(sel) {
    return CITIES.map(function (c) { return '<option value="' + c[1] + '"' + (c[1] === sel ? ' selected' : '') + '>' + esc(c[0]) + ' (' + esc(c[1]) + ')</option>'; }).join('');
  }
  function fmtClock(tz) {
    try { return new Intl.DateTimeFormat('en-GB', { timeZone: tz, weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(new Date()); }
    catch (e) { return '—'; }
  }

  function renderWorld(body) {
    body.innerHTML =
      '<div class="hub-card"><h3>🌍 ' + (bn() ? 'বিশ্ব ঘড়ি' : 'World clock') + '</h3><div class="hub-grid" id="gClock">' +
      CITIES.map(function (c) { return '<div class="g-clock"><b>' + esc(c[0]) + '</b><br><span data-tz="' + c[1] + '">' + esc(fmtClock(c[1])) + '</span></div>'; }).join('') +
      '</div><div class="src-line">' + (bn() ? 'আপনার device-এর সময় থেকে হিসাব করা।' : 'Calculated from your device clock.') + '</div></div>' +
      '<div class="hub-card"><h3>💱 ' + (bn() ? 'মুদ্রা রূপান্তর' : 'Currency converter') + '</h3>' +
      '<label>Amount <input type="number" id="gFxAmt" value="100"></label>' +
      '<label>From <select id="gFxFrom">' + ['USD','EUR','GBP','BDT','INR','SAR','AED','MYR','JPY','CNY','AUD','CAD','SGD','PKR','NPR'].map(function (c) { return '<option' + (c === (prefs.currency || 'USD') ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></label>' +
      '<label>To <select id="gFxTo">' + ['BDT','USD','EUR','GBP','INR','SAR','AED','MYR','JPY','CNY','AUD','CAD','SGD','PKR','NPR'].map(function (c) { return '<option' + (c === 'BDT' ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></label>' +
      '<button class="btn" id="gFxGo">' + (bn() ? 'রূপান্তর করো' : 'Convert') + '</button><div id="gFxOut"></div></div>' +
      '<div class="hub-card"><h3>📏 ' + (bn() ? 'একক রূপান্তর' : 'Unit converter') + '</h3>' +
      '<label>Type <select id="gUnitKind"><option>length</option><option>weight</option><option>area</option><option>volume</option><option>speed</option><option>data</option><option>temp</option></select></label>' +
      '<label>Value <input type="number" id="gUnitVal" value="1"></label>' +
      '<label>From <select id="gUnitFrom"></select></label><label>To <select id="gUnitTo"></select></label>' +
      '<button class="btn" id="gUnitGo">' + (bn() ? 'রূপান্তর করো' : 'Convert') + '</button><div id="gUnitOut"></div></div>' +
      '<div class="hub-card"><h3>🧮 ' + (bn() ? 'আরও হিসাব' : 'More calculators') + '</h3>' +
      '<label>' + (bn() ? 'জন্মতারিখ' : 'Date of birth') + ' <input type="date" id="gDob"></label><button class="btn" id="gAgeGo">Age</button><div id="gAgeOut"></div>' +
      '<label>' + (bn() ? 'মূল টাকা' : 'Principal') + ' <input type="number" id="gSvP"></label><label>' + (bn() ? 'বছরে সুদ %' : 'Yearly %') + ' <input type="number" id="gSvR"></label><label>' + (bn() ? 'বছর' : 'Years') + ' <input type="number" id="gSvY"></label>' +
      '<button class="btn" id="gSvGo">' + (bn() ? 'সঞ্চয় হিসাব' : 'Savings growth') + '</button><div id="gSvOut"></div>' +
      '<div class="src-line">⚠️ ' + (bn() ? 'আনুমানিক হিসাব — ব্যাংকের আসল নিয়ম আলাদা হতে পারে।' : 'Estimate only — bank rules/fees/tax differ.') + '</div></div>' +
      '<div class="hub-card"><h3>🗺️ ' + (bn() ? 'দেশ সম্পর্কে জানুন' : 'Ask about a country') + '</h3>' +
      '<label>Country <input type="text" id="gCountry" placeholder="Japan / India / USA…" value="' + esc(prefs.country || '') + '"></label>' +
      '<button class="btn" id="gCountryGo">' + (bn() ? 'Milr-কে জিজ্ঞেস করো' : 'Ask Milr') + '</button>' +
      '<div class="src-line">' + (bn() ? 'সরকারি/আইনি তথ্য অফিসিয়াল site-এ যাচাই করুন।' : 'Verify government/legal facts on official sites.') + '</div></div>';

    clearInterval(clockTimer);
    clockTimer = setInterval(function () {
      document.querySelectorAll('#gClock [data-tz]').forEach(function (el) { el.textContent = fmtClock(el.dataset.tz); });
    }, 1000);

    $id('gFxGo').onclick = async function () {
      var out = $id('gFxOut'), amt = Number($id('gFxAmt').value),
        from = $id('gFxFrom').value, to = $id('gFxTo').value;
      if (!isFinite(amt)) { out.textContent = bn() ? 'সঠিক সংখ্যা দিন।' : 'Enter a valid amount.'; return; }
      out.textContent = '…';
      try {
        var j = await (await fetch('https://open.er-api.com/v6/latest/' + encodeURIComponent(from))).json();
        if (!j.rates || !j.rates[to]) throw new Error('no rate');
        out.innerHTML = '<b>' + amt + ' ' + from + ' ≈ ' + (amt * j.rates[to]).toLocaleString(undefined, { maximumFractionDigits: 2 }) + ' ' + to + '</b>' +
          '<div class="src-line">🌐 Source: open.er-api.com | Updated: ' + esc(j.time_last_update_utc || '') + '<br>⚠️ ' +
          (bn() ? 'ব্যাংক/এক্সচেঞ্জ রেট আলাদা হতে পারে।' : 'Bank/exchange rates differ.') + '</div>';
      } catch (e) { out.textContent = bn() ? 'রেট লোড হয়নি — ইন্টারনেট দেখে আবার চেষ্টা করুন। পুরনো রেট দেখানো হয়নি।' : 'Could not load live rate — check internet and retry. No old rate shown.'; }
    };
    var fillUnits = function () {
      var kind = $id('gUnitKind').value;
      var keys = kind === 'temp' ? ['C', 'F', 'K'] : Object.keys(UNITS[kind]);
      $id('gUnitFrom').innerHTML = keys.map(function (k) { return '<option>' + k + '</option>'; }).join('');
      $id('gUnitTo').innerHTML = keys.map(function (k, i) { return '<option' + (i === 1 ? ' selected' : '') + '>' + k + '</option>'; }).join('');
    };
    $id('gUnitKind').onchange = fillUnits; fillUnits();
    $id('gUnitGo').onclick = function () {
      var r = convertUnit($id('gUnitKind').value, $id('gUnitVal').value, $id('gUnitFrom').value, $id('gUnitTo').value);
      $id('gUnitOut').innerHTML = r == null ? (bn() ? 'সঠিক সংখ্যা দিন।' : 'Enter a valid number.')
        : '<b>' + esc($id('gUnitVal').value) + ' ' + esc($id('gUnitFrom').value) + ' = ' +
          Number(r.toPrecision(10)).toLocaleString(undefined, { maximumFractionDigits: 6 }) + ' ' + esc($id('gUnitTo').value) + '</b>';
    };
    $id('gAgeGo').onclick = function () {
      var a = ageYears($id('gDob').value);
      $id('gAgeOut').textContent = a == null ? (bn() ? 'সঠিক জন্মতারিখ দিন।' : 'Enter a valid past date of birth.') : ((bn() ? 'বয়স: ' : 'Age: ') + a + (bn() ? ' বছর' : ' years'));
    };
    $id('gSvGo').onclick = function () {
      var r = compound($id('gSvP').value, $id('gSvR').value, $id('gSvY').value, 1);
      $id('gSvOut').innerHTML = r == null ? (bn() ? 'সব ঘরে সঠিক সংখ্যা দিন।' : 'Fill all fields with valid numbers.')
        : '<b>≈ ' + r.toLocaleString(undefined, { maximumFractionDigits: 2 }) + '</b>';
    };
    $id('gCountryGo').onclick = function () {
      var c = $id('gCountry').value.trim(); if (!c) return;
      prefs.country = c; save('milr_global_prefs', prefs);
      askMilr((bn() ? 'আমাকে ' + c + ' সম্পর্কে সহজভাবে বলো: রাজধানী, ভাষা, মুদ্রা, সরকারি সেবা কোথায় পাবো, জরুরি নম্বর, আর ভ্রমণ/পড়াশোনার জন্য দরকারি তথ্য। নিশ্চিত না হলে বলো নিশ্চিত নই, অফিসিয়াল source দাও।'
        : 'Tell me about ' + c + ' simply: capital, language, currency, where to find official government services, emergency number, and useful travel/study facts. If unsure say so and give official sources.'));
    };
  }

  function renderLang(body) {
    body.innerHTML =
      '<div class="hub-card"><h3>🗣️ ' + (bn() ? 'ভাষা শিখুন / অনুবাদ' : 'Learn / translate a language') + '</h3>' +
      '<label>' + (bn() ? 'ভাষা' : 'Language') + ' <select id="gLang">' + langOptions(prefs.lang || 'ja') + '</select></label>' +
      '<label>' + (bn() ? 'কী শিখতে/অনুবাদ করতে চান' : 'What to learn / translate') + ' <input type="text" id="gLangTopic" placeholder="greetings / আমি ভালো আছি / JLPT N5"></label>' +
      '<button class="btn" id="gLangLearn">' + (bn() ? 'শেখাও' : 'Teach me') + '</button> ' +
      '<button class="btn ghost" id="gLangTr">' + (bn() ? 'অনুবাদ করো' : 'Translate') + '</button>' +
      '<div class="src-line">' + (bn() ? 'Milr আপনার ভাষায় উত্তর দেবে; উচ্চারণ বাংলায় লিখে দেবে। আরবি/উর্দু ডান-থেকে-বাম লেখা সমর্থিত।'
        : 'Milr replies in your language with pronunciation help. Arabic/Urdu right-to-left text is supported.') + '</div></div>' +
      '<div class="hub-card"><h3>🔊 ' + (bn() ? 'উচ্চারণ শুনুন' : 'Hear pronunciation') + '</h3>' +
      '<label>Text <input type="text" id="gSayText" placeholder="こんにちは / Hello / السلام عليكم"></label>' +
      '<label>Language <select id="gSayLang">' + langOptions(prefs.lang || 'ja') + '</select></label>' +
      '<button class="btn" id="gSayGo">▶ ' + (bn() ? 'শুনুন' : 'Listen') + '</button><div id="gSayOut"></div></div>';
    var langName = function () { var s = $id('gLang'); return s.options[s.selectedIndex].text; };
    $id('gLangLearn').onclick = function () {
      prefs.lang = $id('gLang').value; save('milr_global_prefs', prefs);
      askMilr('Teach me ' + langName() + ' step by step: ' + ($id('gLangTopic').value.trim() || 'basic greetings') +
        '. Explain in my language, give the original script, Bangla/English pronunciation, meaning, and a small practice question.');
    };
    $id('gLangTr').onclick = function () {
      var t = $id('gLangTopic').value.trim(); if (!t) return;
      prefs.lang = $id('gLang').value; save('milr_global_prefs', prefs);
      askMilr('Translate this into ' + langName() + ' and explain briefly in my language: ' + t);
    };
    $id('gSayGo').onclick = function () {
      var t = $id('gSayText').value.trim(), out = $id('gSayOut');
      if (!t) { out.textContent = bn() ? 'আগে লেখা দিন।' : 'Type something first.'; return; }
      if (!('speechSynthesis' in window)) { out.textContent = bn() ? 'এই browser-এ voice নেই।' : 'Speech is not available in this browser.'; return; }
      var u = new SpeechSynthesisUtterance(t);
      u.lang = $id('gSayLang').value;
      var voices = speechSynthesis.getVoices().filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(u.lang) === 0; });
      if (voices.length) u.voice = voices[0];
      speechSynthesis.cancel(); speechSynthesis.speak(u);
      out.textContent = voices.length ? '' : (bn() ? 'এই ভাষার voice device-এ নাও থাকতে পারে — তবু চেষ্টা করা হলো।' : 'Your device may not have this voice — tried anyway.');
    };
  }

  var TEMPLATES = [
    ['✉️ Email', 'Write a polite professional email about: '],
    ['📄 CV / Resume', 'Make a clean CV outline and improve it for this job. My details: '],
    ['📝 Application', 'Write a formal application (Bangla and English) for: '],
    ['📱 Social post', 'Write an attractive social media post with hashtags about: '],
    ['💻 Code help', 'Explain and fix this code step by step, beginner-friendly:\n'],
    ['🏗️ Project plan', 'Make a complete project plan (features, tech, database, steps, testing, deployment) for: '],
    ['💼 Business idea', 'Give a practical small-business plan with costs, risks and first steps for: '],
    ['🎤 Presentation', 'Make a presentation outline with slide titles, bullet points and speaker notes about: ']
  ];
  function renderWrite(body) {
    body.innerHTML =
      '<div class="hub-card"><h3>✍️ ' + (bn() ? 'লেখা / কোড / ব্যবসা' : 'Writing, code & business') + '</h3>' +
      '<div class="hub-grid">' + TEMPLATES.map(function (t, i) { return '<button class="btn ghost" data-tpl="' + i + '">' + esc(t[0]) + '</button>'; }).join('') + '</div>' +
      '<label>' + (bn() ? 'আপনার বিষয়/লেখা' : 'Your topic / text') + ' <textarea id="gWriteText" rows="5"></textarea></label>' +
      '<button class="btn" id="gWriteGo">' + (bn() ? 'Milr-কে দিয়ে লেখাও' : 'Ask Milr to write') + '</button> ' +
      '<button class="btn ghost" id="gWriteCount">' + (bn() ? 'শব্দ গুনুন' : 'Count words') + '</button><div id="gWriteOut"></div></div>';
    var chosen = '';
    body.querySelectorAll('[data-tpl]').forEach(function (b) {
      b.onclick = function () { chosen = TEMPLATES[Number(b.dataset.tpl)][1]; $id('gWriteText').focus(); };
    });
    $id('gWriteGo').onclick = function () {
      var t = $id('gWriteText').value.trim(); if (!t) return;
      askMilr((chosen || 'Help me write this well: ') + t);
    };
    $id('gWriteCount').onclick = function () {
      var s = textStats($id('gWriteText').value);
      $id('gWriteOut').textContent = s.words + ' words · ' + s.chars + ' characters · ' + s.sentences + ' sentences · ~' + s.readingMinutes + ' min read';
    };
  }

  function renderData(body) {
    body.innerHTML =
      '<div class="hub-card"><h3>📊 ' + (bn() ? 'CSV / তথ্য বিশ্লেষণ (device-এই)' : 'CSV / data analysis (on your device)') + '</h3>' +
      '<p>' + (bn() ? 'CSV লেখা paste করুন বা .csv/.txt/.json file বেছে নিন। File server-এ যায় না।'
        : 'Paste CSV text or choose a .csv/.txt/.json file. The file never leaves your device.') + '</p>' +
      '<label>CSV <textarea id="gCsv" rows="6" placeholder="name,marks&#10;Rifat,80&#10;Karim,65"></textarea></label>' +
      '<input type="file" id="gCsvFile" accept=".csv,.txt,.json,text/csv,text/plain,application/json" aria-label="Choose CSV file">' +
      '<button class="btn" id="gCsvGo">' + (bn() ? 'বিশ্লেষণ করো' : 'Analyse') + '</button><div id="gCsvOut"></div></div>';
    $id('gCsvFile').onchange = function () {
      var f = this.files && this.files[0]; if (!f) return;
      if (f.size > 2 * 1024 * 1024) { $id('gCsvOut').textContent = bn() ? 'File বড় (সর্বোচ্চ 2MB)।' : 'File too large (max 2MB).'; return; }
      var r = new FileReader();
      r.onload = function () { $id('gCsv').value = String(r.result || '').slice(0, 200000); };
      r.readAsText(f);
    };
    $id('gCsvGo').onclick = function () {
      var text = $id('gCsv').value.trim(), out = $id('gCsvOut');
      if (!text) { out.textContent = bn() ? 'আগে CSV দিন।' : 'Paste CSV first.'; return; }
      if (text[0] === '{' || text[0] === '[') {
        try { var j = JSON.parse(text);
          out.innerHTML = '<b>Valid JSON</b> · ' + (Array.isArray(j) ? j.length + ' items' : Object.keys(j).length + ' keys') +
            '<pre class="g-pre">' + esc(JSON.stringify(j, null, 2).slice(0, 2000)) + '</pre>';
        } catch (e) { out.textContent = (bn() ? 'JSON ঠিক নেই: ' : 'Invalid JSON: ') + e.message; }
        return;
      }
      var a = analyseCSV(text);
      if (!a.cols) { out.textContent = bn() ? 'তথ্য পাওয়া যায়নি।' : 'No data found.'; return; }
      out.innerHTML = '<b>' + a.rows + ' rows · ' + a.cols + ' columns</b>' + a.columns.map(function (c) {
        return '<div class="hub-card"><b>' + esc(c.name) + '</b> · missing ' + c.missing + ' · numbers ' + c.numeric +
          (c.stats ? '<br>sum ' + c.stats.sum.toLocaleString() + ' · average ' + c.stats.mean.toFixed(2) +
            ' · median ' + c.stats.median + ' · min ' + c.stats.min + ' · max ' + c.stats.max : '') + '</div>';
      }).join('');
    };
  }

  function renderPlan(body) {
    var tasks = load('milr_global_tasks', []);
    body.innerHTML =
      '<div class="hub-card"><h3>✅ ' + (bn() ? 'আমার কাজের তালিকা' : 'My tasks') + '</h3>' +
      '<label>' + (bn() ? 'নতুন কাজ' : 'New task') + ' <input type="text" id="gTaskIn"></label>' +
      '<button class="btn" id="gTaskAdd">' + (bn() ? 'যোগ করো' : 'Add') + '</button><div id="gTaskList"></div>' +
      '<div class="src-line">' + (bn() ? 'শুধু এই device-এ থাকে।' : 'Stored only on this device.') + '</div></div>' +
      '<div class="hub-card"><h3>⚙️ ' + (bn() ? 'আমার পছন্দ' : 'My preferences') + '</h3>' +
      '<label>Country <input type="text" id="gPrefCountry" value="' + esc(prefs.country || '') + '"></label>' +
      '<label>Language <select id="gPrefLang">' + langOptions(prefs.lang || 'bn') + '</select></label>' +
      '<label>Currency <input type="text" id="gPrefCur" maxlength="3" value="' + esc(prefs.currency || 'BDT') + '"></label>' +
      '<button class="btn" id="gPrefSave">' + (bn() ? 'সেভ করো' : 'Save') + '</button><div id="gPrefOut"></div></div>' +
      '<div class="hub-card"><h3>ℹ️ ' + (bn() ? 'সত্যি সীমা' : 'Honest limits') + '</h3><p>' +
      (bn() ? 'Milr free AI — quota শেষ হলে ধীর হতে পারে। Video তৈরি, অন্য account-এ ঢোকা, টাকা পাঠানো — এসব Milr করে না। গুরুত্বপূর্ণ তথ্য অফিসিয়াল source-এ যাচাই করুন।'
        : 'Milr is a free AI — it can slow down when free quota runs out. It does not create videos, enter your other accounts, or send money. Verify important facts on official sources.') +
      '</p></div>';
    var paint = function () {
      $id('gTaskList').innerHTML = tasks.length ? tasks.map(function (t, i) {
        return '<div class="g-task"><label><input type="checkbox" data-task="' + i + '"' + (t.done ? ' checked' : '') + '> ' +
          (t.done ? '<s>' + esc(t.text) + '</s>' : esc(t.text)) + '</label> <button class="btn ghost" data-del-task="' + i + '">✕</button></div>';
      }).join('') : '<p>' + (bn() ? 'কোনো কাজ নেই।' : 'No tasks yet.') + '</p>';
      body.querySelectorAll('[data-task]').forEach(function (c) {
        c.onchange = function () { tasks[Number(c.dataset.task)].done = c.checked; save('milr_global_tasks', tasks); paint(); };
      });
      body.querySelectorAll('[data-del-task]').forEach(function (b) {
        b.onclick = function () { tasks.splice(Number(b.dataset.delTask), 1); save('milr_global_tasks', tasks); paint(); };
      });
    };
    paint();
    $id('gTaskAdd').onclick = function () {
      var t = $id('gTaskIn').value.trim(); if (!t) return;
      tasks.push({ text: t.slice(0, 200), done: false }); save('milr_global_tasks', tasks);
      $id('gTaskIn').value = ''; paint();
    };
    $id('gPrefSave').onclick = function () {
      prefs.country = $id('gPrefCountry').value.trim();
      prefs.lang = $id('gPrefLang').value;
      prefs.currency = ($id('gPrefCur').value.trim().toUpperCase() || 'BDT');
      save('milr_global_prefs', prefs);
      $id('gPrefOut').textContent = bn() ? '✓ সেভ হয়েছে (এই device-এ)।' : '✓ Saved on this device.';
    };
  }

  var TABS = [['world','🌍 World'],['lang','🗣️ Languages'],['write','✍️ Write/Code'],['data','📊 Data'],['plan','✅ Plan']];
  function render() {
    var body = $id('globalBody'); if (!body) return;
    document.querySelectorAll('[data-gtab]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.gtab === tab);
      b.onclick = function () { tab = b.dataset.gtab; render(); };
    });
    clearInterval(clockTimer);
    if (tab === 'world') renderWorld(body);
    else if (tab === 'lang') renderLang(body);
    else if (tab === 'write') renderWrite(body);
    else if (tab === 'data') renderData(body);
    else renderPlan(body);
  }
  function init() {
    if ($id('globalModal')) return;
    var modal = document.createElement('div');
    modal.className = 'modal-bg'; modal.id = 'globalModal';
    modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Milr global tools');
    modal.innerHTML = '<div class="modal"><h2>🌍 Milr Global<span class="spacer"></span>' +
      '<button class="mini-btn" id="globalClose" aria-label="Close global tools">✕</button></h2>' +
      '<div class="hub-tabs" role="tablist">' + TABS.map(function (t) {
        return '<button role="tab" data-gtab="' + t[0] + '">' + t[1] + '</button>'; }).join('') +
      '</div><div id="globalBody"></div></div>';
    document.body.appendChild(modal);
    $id('globalClose').onclick = function () { clearInterval(clockTimer); if (typeof closeModal === 'function') closeModal('globalModal'); };
    modal.addEventListener('click', function (e) { if (e.target === modal) $id('globalClose').click(); });
    var open = function (t) { if (t) tab = t; render(); if (typeof openModal === 'function') openModal('globalModal'); };
    var sheet = $id('toolbar');
    if (sheet) {
      var b = document.createElement('button');
      b.className = 'tool-btn'; b.textContent = '🌍 Global Tools';
      b.onclick = function () { var s = $id('plusSheet'); if (s) s.hidden = true; open('world'); };
      sheet.appendChild(b);
    }
    var side = $id('sideSettings');
    if (side && side.parentElement) {
      var sb = document.createElement('button');
      sb.type = 'button'; sb.textContent = '🌍 Global';
      sb.onclick = function () { if (typeof closeDrawer === 'function') closeDrawer(); open('world'); };
      side.parentElement.insertBefore(sb, side);
    }
    var banner = document.createElement('div');
    banner.id = 'gOffline'; banner.hidden = true; banner.setAttribute('role', 'status');
    banner.textContent = '📴 You are offline — chat needs internet. Hub calculators, saved answers and Global tools still work.';
    document.body.appendChild(banner);
    var paintNet = function () { banner.hidden = navigator.onLine; };
    window.addEventListener('online', paintNet);
    window.addEventListener('offline', paintNet);
    paintNet();
    window.MilrGlobal = { open: open, render: render };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
