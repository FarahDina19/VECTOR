/* ============================================================
   VECTOR · enjin paparan
   Membaca window.VECTOR_UNITS (satu objek setiap subtopik) dan
   window.VECTOR_REVIEW (ulang kaji campuran). Susunan halaman
   mengikut Buku Kerja Unit 5:
   Nota → Komik → Contoh 1–3 → Tahap 1–4 → Semakan Pantas
   ============================================================ */
(function () {
  'use strict';

  var UNITS = window.VECTOR_UNITS || [];
  var REVIEW = window.VECTOR_REVIEW || null;
  var KEY = 'vector-app-progress-v3';
  var COL = { r: '#3d2817', b: '#2563a8', d: '#b83232', g: '#2f7d4f', k: '#8a7f76' };
  var QDEFS = {};
  var scored = {};
  var stats = { total: 0, correct: 0, xp: 0 };
  var uidSeq = 0;
  var svgSeq = 0;
  var progress = loadProgress();

  // ---------- simpanan kemajuan ----------
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; }
  }
  function saveProgress() {
    try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch (e) { /* abaikan */ }
  }

  // ---------- utiliti ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function nextId(p) { uidSeq += 1; return (p || 'q') + uidSeq; }
  function li(s) { return '<li>' + s + '</li>'; }
  function toggle(el) { if (el) el.classList.toggle('hide'); }

  // ---------- semakan jawapan ----------
  function norm(s) {
    return String(s).toLowerCase().replace(/\s+/g, '').replace(/[−–—]/g, '-')
      .replace(/[()\[\]{}]/g, '').replace(/×/g, '*');
  }
  function parseNum(v) {
    var t = String(v).replace(/[−–]/g, '-').replace(',', '.').trim();
    if (/^-?\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?$/.test(t)) {
      var p = t.split('/');
      return parseFloat(p[0]) / parseFloat(p[1]);
    }
    if (t === '' || isNaN(Number(t))) return NaN;
    return Number(t);
  }
  function checkOne(inp, raw) {
    if (inp.kind === 'sel') return raw !== '' && Number(raw) === inp.ans;
    if (inp.kind === 'num') {
      var v = parseNum(raw);
      if (isNaN(v)) return false;
      var tol = inp.tol == null ? 0.01 : inp.tol;
      return [].concat(inp.ans).some(function (a) { return Math.abs(v - a) <= tol + 1e-9; });
    }
    var t = norm(raw);
    if (!t) return false;
    return [].concat(inp.ans).some(function (a) { return norm(a) === t; });
  }

  // ---------- rajah (SVG) ----------
  // d: { x0,x1,y0,y1, cell, grid, axes, vecs:[{a,b,lab,c,dash,lo}], lines:[{pts,c,dash,lab,lp}],
  //      pts:[{p,t,lo}], texts:[{p,t}], caption, alt }
  function diagram(d) {
    if (!d) return '';
    var id = 'g' + (++svgSeq);
    var c = d.cell || 34, pad = 34;
    var x0 = d.x0, x1 = d.x1, y0 = d.y0, y1 = d.y1;
    function X(x) { return pad + (x - x0) * c; }
    function Y(y) { return pad + (y1 - y) * c; }
    var W = (x1 - x0) * c + 2 * pad, H = (y1 - y0) * c + 2 * pad;
    var s = '<defs>';
    Object.keys(COL).forEach(function (k) {
      s += '<marker id="' + id + k + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + COL[k] + '"/></marker>';
    });
    s += '</defs>';
    if (d.grid !== false) {
      for (var gx = Math.ceil(x0); gx <= x1; gx++) s += '<line class="gl" x1="' + X(gx) + '" y1="' + Y(y0) + '" x2="' + X(gx) + '" y2="' + Y(y1) + '"/>';
      for (var gy = Math.ceil(y0); gy <= y1; gy++) s += '<line class="gl" x1="' + X(x0) + '" y1="' + Y(gy) + '" x2="' + X(x1) + '" y2="' + Y(gy) + '"/>';
    }
    if (d.axes) {
      if (y0 <= 0 && y1 >= 0) {
        s += '<line class="ax" x1="' + X(x0) + '" y1="' + Y(0) + '" x2="' + X(x1) + '" y2="' + Y(0) + '"/>';
        for (var tx = Math.ceil(x0); tx <= x1; tx++) if (tx !== 0) s += '<text class="tk" x="' + X(tx) + '" y="' + (Y(0) + 13) + '">' + tx + '</text>';
      }
      if (x0 <= 0 && x1 >= 0) {
        s += '<line class="ax" x1="' + X(0) + '" y1="' + Y(y0) + '" x2="' + X(0) + '" y2="' + Y(y1) + '"/>';
        for (var ty = Math.ceil(y0); ty <= y1; ty++) if (ty !== 0) s += '<text class="tk" x="' + (X(0) - 6) + '" y="' + (Y(ty) + 4) + '">' + ty + '</text>';
      }
    }
    (d.lines || []).forEach(function (l) {
      var pts = l.pts.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ');
      var col = COL[l.c || 'r'];
      s += '<polyline class="ln' + (l.dash ? ' dash' : '') + '" points="' + pts + '" style="stroke:' + col + '"/>';
      if (l.lab) {
        var lp = l.lp || [(l.pts[0][0] + l.pts[1][0]) / 2, (l.pts[0][1] + l.pts[1][1]) / 2];
        s += '<text class="vl" x="' + (X(lp[0]) + 6) + '" y="' + (Y(lp[1]) - 6) + '" style="fill:' + col + '">' + l.lab + '</text>';
      }
    });
    (d.vecs || []).forEach(function (v) {
      var ax = X(v.a[0]), ay = Y(v.a[1]), bx = X(v.b[0]), by = Y(v.b[1]);
      var k = v.c || 'r', col = COL[k];
      s += '<line class="vec' + (v.dash ? ' dash' : '') + '" x1="' + ax + '" y1="' + ay + '" x2="' + bx + '" y2="' + by + '" style="stroke:' + col + '" marker-end="url(#' + id + k + ')"/>';
      if (v.lab) {
        var lo = v.lo || [8, -8];
        s += '<text class="vl" x="' + ((ax + bx) / 2 + lo[0]) + '" y="' + ((ay + by) / 2 + lo[1]) + '" style="fill:' + col + '">' + v.lab + '</text>';
      }
    });
    (d.pts || []).forEach(function (p) {
      var px = X(p.p[0]), py = Y(p.p[1]);
      s += '<circle class="pt" cx="' + px + '" cy="' + py + '" r="3.2"/>';
      if (p.t) {
        var lo2 = p.lo || [7, -7];
        s += '<text class="pl" x="' + (px + lo2[0]) + '" y="' + (py + lo2[1]) + '">' + p.t + '</text>';
      }
    });
    (d.texts || []).forEach(function (t) {
      s += '<text class="tx" x="' + X(t.p[0]) + '" y="' + Y(t.p[1]) + '">' + t.t + '</text>';
    });
    var cap = d.caption ? '<div class="cap">' + d.caption + '</div>' : '';
    return '<div class="diagwrap"><svg class="diag" viewBox="0 0 ' + W + ' ' + H + '" style="width:' + Math.min(W, 440) + 'px" role="img" aria-label="' + (d.alt || 'rajah') + '">' + s + '</svg>' + cap + '</div>';
  }

  // ---------- soalan ----------
  // q: { n, title, stem, diag, hint, sol:[..], inputs:[{label,kind:'txt'|'num'|'sel',ans,opts,tol,unit}] }
  //    atau { n, title, stem, open:true, model }
  function qHTML(q, prefix) {
    var id = nextId(prefix || 'q');
    QDEFS[id] = q;
    var h = '<article class="q" data-q="' + id + '"' + (q.qid ? ' data-qid="' + q.qid + '"' : '') + '>';
    h += '<header class="q-head">' + (q.n ? '<span class="qno">' + q.n + '</span>' : '') + '<span class="qtitle">' + (q.title || '') + '</span></header>';
    if (q.stem) h += '<div class="q-stem">' + q.stem + '</div>';
    if (q.diag) h += diagram(q.diag);
    if (q.open) {
      h += '<label class="open-lab"><span class="sr-only">Jawapan anda untuk ' + (q.n || 'soalan ini') + '</span>';
      h += '<textarea class="open" rows="3" aria-label="Jawapan anda untuk ' + (q.n || 'soalan ini') + '" placeholder="Tulis jawapan anda di sini, atau di atas kertas."></textarea></label>';
      h += '<div class="btns"><button class="btn" data-act="model">Lihat jawapan sampel</button></div>';
      h += '<div class="model hide">' + q.model + '</div>';
    } else {
      h += '<div class="inputs">';
      q.inputs.forEach(function (inp, k) {
        h += '<label class="inp"><span class="inp-lab">' + inp.label + '</span>';
        if (inp.kind === 'sel') {
          h += '<select data-k="' + k + '"><option value="">pilih…</option>';
          inp.opts.forEach(function (o, i) { h += '<option value="' + i + '">' + o + '</option>'; });
          h += '</select>';
        } else {
          h += '<input data-k="' + k + '" type="text" autocomplete="off" inputmode="' + (inp.kind === 'num' ? 'decimal' : 'text') + '">';
        }
        if (inp.unit) h += '<span class="unit">' + inp.unit + '</span>';
        h += '</label>';
      });
      h += '</div>';
      h += '<div class="btns"><button class="btn primary" data-act="check">Semak</button>';
      if (q.hint) h += '<button class="btn" data-act="hint">Petunjuk</button>';
      h += '<button class="btn" data-act="sol">Tunjuk penyelesaian</button></div>';
      if (q.hint) h += '<div class="hint hide">💡 ' + q.hint + '</div>';
      h += '<div class="fb" aria-live="polite"></div>';
      h += '<div class="sol hide"><b>Penyelesaian langkah demi langkah</b><ol>' + q.sol.map(li).join('') + '</ol></div>';
    }
    return h + '</article>';
  }

  // Jadual spesifikasi: setiap soalan (ID data-qid) dipetakan kepada objektif unit dan tahap Bloom.
  function blueprintHTML() {
    var lv = { t1: 'Ingat / faham', t2: 'Guna (berbantu)', t3: 'Guna (sendiri)', t4: 'Analisis / justifikasi' };
    var h = '<h3 class="sec-title">Jadual spesifikasi (blueprint)</h3>';
    h += '<p class="cap">ID soalan sepadan dengan atribut data-qid. Objektif ialah matlamat unit dalam data.</p>';
    h += '<div class="card" style="overflow-x:auto"><table class="mini"><tr><th>Unit</th><th>Objektif (matlamat)</th><th>Tahap</th><th>Aras Bloom</th><th>ID soalan</th></tr>';
    UNITS.forEach(function (u) {
      ['t1', 't2', 't3', 't4'].forEach(function (k) {
        var st = u.stages && u.stages[k];
        if (!st || !st.qs) return;
        var ids = st.qs.map(function (q) { return u.code + '-' + q.n; }).join(', ');
        h += '<tr><td>' + u.code + '</td><td>' + u.goal + '</td><td>' + k.toUpperCase() + '</td><td>' + lv[k] + '</td><td>' + ids + '</td></tr>';
      });
      if (u.quick) h += '<tr><td>' + u.code + '</td><td>' + u.goal + '</td><td>Semakan Pantas</td><td>Ingat / faham / jelaskan</td><td>' + u.code + '-SP1, ' + u.code + '-SP2, ' + u.code + '-SP3</td></tr>';
    });
    if (REVIEW && REVIEW.groups) {
      REVIEW.groups.forEach(function (g) {
        g.qs.forEach(function (q) {
          var unit = (REVIEW.unitOf || {})[q.n] || '—';
          var uObj = UNITS.filter(function (u) { return u.code === unit; })[0];
          h += '<tr><td>' + unit + '</td><td>' + (uObj ? uObj.goal : 'Ulang kaji campuran') + '</td><td>Ulang Kaji</td><td>Campuran</td><td>UK-' + q.n + '</td></tr>';
        });
      });
    }
    h += '</table></div>';
    return h;
  }

  // Ralat biasa: jika jawapan pelajar sepadan dengan inp.mis, papar petunjuk khusus.
  function misHint(inp, raw) {
    if (!inp.mis) return null;
    for (var i = 0; i < inp.mis.length; i++) {
      var m = inp.mis[i], hit = false;
      if (inp.kind === 'sel') hit = raw !== '' && Number(raw) === m.ans;
      else if (inp.kind === 'num') hit = Math.abs(parseNum(raw) - m.ans) <= 1e-9;
      else hit = norm(raw) !== '' && norm(raw) === norm(m.ans);
      if (hit) return m.hint;
    }
    return null;
  }

  function checkCard(card) {
    var q = QDEFS[card.getAttribute('data-q')];
    var all = true, hints = [];
    $all('[data-k]', card).forEach(function (el) {
      var inp = q.inputs[Number(el.getAttribute('data-k'))];
      var good = checkOne(inp, el.value);
      el.classList.toggle('ok', good);
      el.classList.toggle('bad', !good);
      if (!good) {
        all = false;
        var hint = misHint(inp, el.value);
        if (hint) hints.push(hint);
      }
    });
    var fb = $('.fb', card);
    fb.className = 'fb show ' + (all ? 'good' : 'bad');
    fb.textContent = all
      ? '✓ Betul! Teruskan ke soalan seterusnya.'
      : '✗ Belum tepat. Semak langkah anda, guna Petunjuk, atau lihat penyelesaian.';
    hints.forEach(function (t) {
      var d = document.createElement('div');
      d.className = 'mis-hint';
      d.textContent = '⚠ ' + t;
      fb.appendChild(d);
    });
    score(card.getAttribute('data-q'), all);
  }

  function score(id, ok) {
    var prev = scored[id];
    if (prev === undefined) stats.total += 1;
    if (ok && prev !== 'ok') {
      stats.correct += 1;
      stats.xp += prev === undefined ? 10 : 5;
      scored[id] = 'ok';
    } else if (!ok && prev === undefined) {
      scored[id] = 'tried';
    }
    updateStats();
  }

  function updateStats() {
    var pct = stats.total ? Math.round(stats.correct / stats.total * 100) : 0;
    var map = { 'st-total': stats.total, 'st-correct': stats.correct, 'st-pct': pct + '%', 'st-xp': stats.xp };
    Object.keys(map).forEach(function (k) { var el = document.getElementById(k); if (el) el.textContent = map[k]; });
  }

  // ---------- contoh berkerja ----------
  function exampleHTML(ex, i) {
    var h = '<section class="ex"><header class="ex-head"><span class="tag">CONTOH ' + (i + 1) + '</span><b>' + ex.title + '</b>';
    if (ex.tag) h += '<span class="pill">' + ex.tag + '</span>';
    h += '</header>';
    if (ex.stem) h += '<p class="ex-stem">' + ex.stem + '</p>';
    if (ex.diag) h += diagram(ex.diag);
    if (ex.rows) {
      h += '<div class="rows">' + ex.rows.map(function (r) {
        return '<div class="row"><span class="pill dark">' + r[0] + '</span><span>' + r[1] + '</span></div>';
      }).join('') + '</div>';
    }
    if (ex.steps) {
      h += '<div class="steps">' + ex.steps.map(function (s, k) {
        return '<div class="step"><span class="pill">Langkah ' + (k + 1) + '</span><span class="expr">' + s[0] + '</span>' + (s[1] ? '<span class="note">' + s[1] + '</span>' : '') + '</div>';
      }).join('') + '</div>';
    }
    if (ex.fill) h += qHTML({ n: '', title: 'Jambatan · lengkapkan sendiri', stem: 'Isi kotak kosong. Jawapan penuh ada dalam “Penyelesaian”.', inputs: ex.fill, hint: ex.hint, sol: ex.fillSol }, 'ex');
    if (ex.answer) h += '<div class="answer"><span class="pill dark">Jawapan</span> ' + ex.answer + '</div>';
    if (ex.check) h += '<div class="check"><span class="pill">Semakan</span> ' + ex.check + '</div>';
    if (ex.reason) h += '<div class="reason"><b>Masuk akal tak?</b> ' + ex.reason + '</div>';
    return h + '</section>';
  }

  // ---------- komik ----------
  function comicHTML(c) {
    var h = '<section class="comic"><header class="sec-head"><span class="tag dark">KOMIK · ' + c.theme + '</span><b>' + c.title + '</b></header>';
    h += '<div class="panels">';
    c.panels.forEach(function (p) {
      h += '<div class="panel"><div class="scene">' + p.scene + '</div>';
      (p.say || []).forEach(function (s) { h += '<div class="bubble"><b>' + s[0] + ':</b> ' + s[1] + '</div>'; });
      if (p.note) h += '<div class="pnote">' + p.note + '</div>';
      h += '</div>';
    });
    h += '</div><p class="takeaway"><b>Apa kita belajar?</b> ' + c.takeaway + '</p></section>';
    return h;
  }

  // ---------- peringkat latihan ----------
  var STAGES = [
    { key: 't1', name: 'TAHAP 1', sub: 'MULA DULU', en: 'kenal dan faham' },
    { key: 't2', name: 'TAHAP 2', sub: 'CUBA DENGAN BANTUAN', en: 'ikut langkah' },
    { key: 't3', name: 'TAHAP 3', sub: 'CUBA SENDIRI', en: 'guna kaedah sendiri' },
    { key: 't4', name: 'TAHAP 4', sub: 'CABARAN BERTAHAP', en: 'gabung idea dan buat keputusan' }
  ];

  function stageHTML(u, meta) {
    var st = u.stages[meta.key];
    if (!st || !st.qs || !st.qs.length) return '';
    var h = '<section class="stage"><header class="stage-head"><span class="tag dark">' + meta.name + '</span><b>' + meta.sub + '</b><i>' + meta.en + '</i></header>';
    h += '<p class="skill"><b>Kemahiran:</b> ' + st.skill + ' · <b>Perlu bantuan?</b> ' + st.help + '</p>';
    h += '<div class="qgrid">' + st.qs.map(function (q) { return qHTML(Object.assign({}, q, { qid: u.code + '-' + q.n }), u.code.replace(/\./g, '') + meta.key); }).join('') + '</div></section>';
    return h;
  }

  function quickHTML(u) {
    var qk = u.quick;
    if (!qk) return '';
    var h = '<section class="quick"><header class="stage-head"><span class="tag">SEMAKAN PANTAS</span><b>Quick Check ' + u.code + '</b><i>tutup nota · cuba sendiri</i></header>';
    h += '<div class="qgrid three">' + qk.qs.map(function (q, k) {
      return qHTML(Object.assign({}, q, { n: 'SP' + (k + 1), qid: u.code + '-SP' + (k + 1) }), u.code.replace(/\./g, '') + 'sp');
    }).join('') + '</div>';
    h += '<div class="self card"><div class="conf"><b>Saya:</b>';
    ['Boleh buat sendiri', 'Perlu sedikit bantuan', 'Perlu bimbingan'].forEach(function (t, k) {
      h += '<label><input type="radio" name="conf-' + u.code + '" value="' + k + '" data-save="conf:' + u.code + '"> ' + t + '</label>';
    });
    h += '</div>';
    h += '<label class="line">Saya sudah faham <input type="text" data-save="faham:' + u.code + '"></label>';
    h += '<label class="line">Saya masih perlukan bantuan tentang <input type="text" data-save="bantuan:' + u.code + '"></label>';
    h += '<label class="done"><input type="checkbox" data-save="done:' + u.code + '"> Tanda ✓ bila siap subtopik ini</label>';
    h += '<p class="masih"><b>Masih sukar?</b> ' + qk.help + '</p></div></section>';
    return h;
  }

  // ---------- halaman subtopik ----------
  function unitHTML(u) {
    var h = '<header class="uhead"><span class="code">' + u.code + '</span><div><h2>' + u.title + '</h2><p class="en">' + u.en + '</p></div><span class="tag">NOTA</span></header>';
    h += '<div class="goal"><b>◎ Matlamat</b> ' + u.goal + '</div>';
    h += '<div class="grid2"><div class="card dashed"><h4>↺ Ingat semula</h4>' + u.recall + '</div>';
    h += '<div class="card"><h4>✱ Idea utama</h4><ul>' + u.ideas.map(li).join('') + '</ul></div></div>';
    h += '<section class="card vis"><h4>❗ Nota visual</h4>';
    (u.visual || []).forEach(function (v) {
      h += '<figure>' + (v.title ? '<figcaption><b>' + v.title + '</b></figcaption>' : '') + (v.html || diagram(v.diag)) + (v.text ? '<div class="vtext">' + v.text + '</div>' : '') + '</figure>';
    });
    if (u.tool === 'coord') h += coordTool();
    h += '</section>';
    h += '<section class="card formula"><h4>ƒ Formula</h4>';
    u.formulas.forEach(function (f) {
      h += '<div class="fline"><span class="fexpr">' + f.expr + '</span><span class="fsym">' + f.sym + '</span></div>';
    });
    h += '</section>';
    h += '<div class="grid2"><div class="card dashed"><h4>? Bila nak guna?</h4><ul>' + u.whenToUse.map(li).join('') + '</ul></div>';
    h += '<div class="card warn"><h4>⚠ Hati-hati!</h4>';
    u.careful.forEach(function (c) {
      h += '<div class="cw"><b>' + c.head + '</b><div class="xx">✗ ' + c.wrong + '</div><div class="okk">✓ ' + c.right + '</div></div>';
    });
    h += '</div></div>';
    h += '<div class="recap"><b>✓ Ringkasan</b><ol>' + u.recap.map(li).join('') + '</ol></div>';
    if (u.comic) h += comicHTML(u.comic);
    h += '<div class="sec-head-row"><span class="tag dark">CONTOH</span> <b>Contoh berkerja</b></div>';
    u.examples.forEach(function (ex, i) { h += exampleHTML(ex, i); });
    STAGES.forEach(function (s) { h += stageHTML(u, s); });
    h += quickHTML(u);
    return h;
  }

  // ---------- alat koordinat (5.2) ----------
  function coordTool() {
    return '<div class="tool"><h4>📐 Alat interaktif: koordinat → vektor</h4>' +
      '<div class="toolrow"><label>x (melintang, i) <input id="cx" type="number" value="3"></label>' +
      '<label>y (menegak, j) <input id="cy" type="number" value="4"></label><button class="btn primary" id="cbtn">Kemas kini</button></div>' +
      '<canvas id="ccv" width="320" height="320"></canvas>' +
      '<div class="tool-out">OP = <b id="cvec"></b> &nbsp; |OP| = <b id="cmag"></b></div></div>';
  }
  function drawCoord() {
    var cv = document.getElementById('ccv');
    if (!cv) return;
    var x = parseFloat(document.getElementById('cx').value) || 0;
    var y = parseFloat(document.getElementById('cy').value) || 0;
    var ctx = cv.getContext('2d'), S = 16, cx = cv.width / 2, cy = cv.height / 2;
    ctx.fillStyle = '#fbf8f4'; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.strokeStyle = '#e8dcc8'; ctx.lineWidth = 1;
    for (var k = -10; k <= 10; k++) {
      ctx.beginPath(); ctx.moveTo(cx + k * S, 0); ctx.lineTo(cx + k * S, cv.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, cy - k * S); ctx.lineTo(cv.width, cy - k * S); ctx.stroke();
    }
    ctx.strokeStyle = '#5a4a42'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(cv.width, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, cv.height); ctx.stroke();
    var ex = cx + x * S, ey = cy - y * S;
    ctx.strokeStyle = COL.r; ctx.fillStyle = COL.r; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
    var ang = Math.atan2(cy - ey, ex - cx);
    ctx.beginPath(); ctx.moveTo(ex, ey);
    ctx.lineTo(ex - 10 * Math.cos(ang - 0.4), ey + 10 * Math.sin(ang - 0.4));
    ctx.lineTo(ex - 10 * Math.cos(ang + 0.4), ey + 10 * Math.sin(ang + 0.4));
    ctx.closePath(); ctx.fill();
    document.getElementById('cvec').textContent = x + 'i + ' + y + 'j';
    document.getElementById('cmag').textContent = Math.sqrt(x * x + y * y).toFixed(2) + ' unit';
  }

  // ---------- ulang kaji ----------
  function reviewHTML() {
    if (!REVIEW) return '<p>Tiada data ulang kaji.</p>';
    var h = '<header class="uhead"><span class="code">UK</span><div><h2>' + REVIEW.title + '</h2><p class="en">' + REVIEW.en + '</p></div><span class="tag">S1–S8</span></header>';
    h += '<div class="goal"><b>◎ Arahan</b> ' + REVIEW.intro + '</div>';
    REVIEW.groups.forEach(function (g) {
      h += '<section class="stage"><header class="stage-head"><span class="tag dark">' + g.name + '</span><b>' + g.title + '</b></header>';
      h += '<div class="qgrid">' + g.qs.map(function (q) { return qHTML(Object.assign({}, q, { qid: 'UK-' + q.n }), 'uk'); }).join('') + '</div></section>';
    });
    h += '<section class="card self"><h4>Perangkap yang saya sudah boleh elak</h4><div class="checks">';
    REVIEW.checklist.forEach(function (t, k) {
      h += '<label><input type="checkbox" data-save="uk:' + k + '"> ' + t + '</label>';
    });
    h += '</div><label class="line">Saya sudah faham <input type="text" data-save="faham:uk"></label>';
    h += '<label class="line">Saya masih perlukan bantuan tentang <input type="text" data-save="bantuan:uk"></label></section>';
    return h;
  }

  // ---------- rujukan: peta minda, formula, nota guru, jawapan ----------
  var FORMULA_SHEET = [
    ['5.1 Menulis vektor', [
      ['AB  atau  a (tatatanda vektor)', 'AB: dari A (mula) ke B (akhir); a: huruf kecil tebal'],
      ['|AB| = √(x² + y²)', 'magnitud; contoh: 3 → dan 4 ↑ ⇒ √(9 + 16) = 5'],
      ['Skalar: saiz sahaja', 'jarak, laju, jisim, masa, suhu'],
      ['Vektor: saiz + arah', 'sesaran, halaju, daya, berat']
    ]],
    ['5.1 Jenis vektor', [
      ['Sifar 0: |0| = 0', 'mula = akhir'],
      ['Unit u: |u| = 1', 'contoh i, j'],
      ['Sama: AB = CD', 'sama panjang, sama arah'],
      ['Negatif: BA = −AB', 'sama panjang, arah terbalik'],
      ['Selari: a = kb', 'arah segaris'],
      ['|ka| = |k| × |a|', 'k > 0 sama arah · k < 0 terbalik']
    ]],
    ['5.2 Satah Cartes', [
      ['OP = xi + yj = (x, y)', 'P(x, y): atas = x, bawah = y'],
      ['|xi + yj| = √(x² + y²)', 'magnitud'],
      ['Vektor unit = v / |v|', 'panjang 1'],
      ['k(x, y) = (kx, ky)', 'pendaraban skalar']
    ]],
    ['5.3 Tambah dan tolak', [
      ['AB + BC = AC', 'hukum segi tiga: kepala ke ekor'],
      ['AB + AD = AC', 'hukum segi empat selari: mula sama, ambil pepenjuru'],
      ['a − b = a + (−b)', 'terbalikkan b, kemudian tambah'],
      ['AB = OB − OA', 'akhir − mula'],
      ['(a, b) ± (c, d) = (a ± c, b ± d)', 'atas dengan atas, bawah dengan bawah']
    ]]
  ];

  function referenceHTML() {
    var h = '<header class="uhead"><span class="code">RUJ</span><div><h2>Rujukan</h2><p class="en">Peta minda · formula · nota guru · jawapan akhir</p></div><span class="tag">BAHAN</span></header>';
    h += '<h3 class="sec-title">Peta minda Unit 5</h3><div class="mind"><div class="mind-centre"><b>VEKTOR</b><span>saiz + arah</span></div>';
    UNITS.forEach(function (u) {
      if (!u.mind) return;
      h += '<div class="mind-node"><div class="mn-head">' + u.code + ' ' + u.title + '</div><div class="mn-f">' + u.mind.formula + '</div>';
      h += '<div class="mn-row"><span class="pill">Contoh</span> ' + u.mind.example + '</div>';
      h += '<div class="mn-row"><span class="pill dark">Jawapan</span> ' + u.mind.steps + '</div></div>';
    });
    h += '</div>';
    h += blueprintHTML();
    h += '<h3 class="sec-title">Helaian formula</h3><div class="formula-sheet">';
    FORMULA_SHEET.forEach(function (grp) {
      h += '<div class="card"><h4>' + grp[0] + '</h4>';
      grp[1].forEach(function (f) { h += '<div class="fline"><span class="fexpr">' + f[0] + '</span><span class="fsym">' + f[1] + '</span></div>'; });
      h += '</div>';
    });
    h += '</div>';
    h += '<h3 class="sec-title">Nota guru · salah faham biasa</h3><div class="grid2">';
    UNITS.forEach(function (u) {
      if (u.mis) h += '<div class="card"><h4>' + u.code + ' ' + u.title + '</h4><p>' + u.mis + '</p></div>';
    });
    h += '</div>';
    h += '<h3 class="sec-title">Jawapan akhir sahaja</h3><p class="cap">Penyelesaian penuh ada di setiap tahap (tekan “Tunjuk penyelesaian”).</p>';
    h += '<div class="keylist">';
    UNITS.forEach(function (u) {
      var sets = [];
      ['t1', 't2', 't3', 't4'].forEach(function (k) { if (u.stages[k]) sets.push(u.stages[k]); });
      if (u.quick) sets.push(u.quick);
      h += '<div class="card"><h4>' + u.code + ' ' + u.title + '</h4><ol class="key">';
      sets.forEach(function (st) { st.qs.forEach(function (q) { h += li(keyOf(q)); }); });
      h += '</ol></div>';
    });
    if (REVIEW) {
      h += '<div class="card"><h4>Ulang kaji S1–S8</h4><ol class="key">';
      REVIEW.groups.forEach(function (g) { g.qs.forEach(function (q) { h += li(keyOf(q)); }); });
      h += '</ol></div>';
    }
    h += '</div>';
    return h;
  }

  function keyOf(q) {
    if (q.open) return '<b>' + (q.n || '') + '</b> ' + q.model;
    var parts = q.inputs.map(function (inp) {
      if (inp.kind === 'sel') return inp.opts[inp.ans];
      return [].concat(inp.ans)[0];
    });
    return '<b>' + (q.n || '') + '</b> ' + parts.join(' · ');
  }

  // ---------- muka depan ----------
  function introHTML() {
    var h = '<header class="uhead"><span class="code">UNIT 5</span><div><h2>VEKTOR (VECTOR)</h2><p class="en">“Tahu arah dahulu, kemudian ambil langkah seterusnya.”</p></div><span class="tag">MUKA DEPAN</span></header>';
    h += '<div class="grid3">';
    h += '<div class="card"><div class="ico">✈️</div><h4>Pesawat</h4><p>Pilot perlu tahu arah sebenar pesawat bila ada angin. Vektor membantu kira laluan yang tepat.</p></div>';
    h += '<div class="card"><div class="ico">🏗️</div><h4>Bangunan</h4><p>Dua kabel menarik dengan daya berbeza. Jurutera kira daya paduan untuk keselamatan.</p></div>';
    h += '<div class="card"><div class="ico">🎮</div><h4>Permainan video</h4><p>Gerakan watak dan peluru menggunakan vektor untuk arah dan kelajuan.</p></div></div>';
    h += '<div class="grid2"><div class="card"><h4>Janji saya</h4><p>Lihat gambar → cuba → semak → betulkan. Salah tidak apa, asalkan cuba.</p></div>';
    h += '<div class="card"><h4>Setiap subtopik ada 5 bahagian</h4><ol>' +
      li('<b>Nota</b>: matlamat, ingat semula, gambar, formula, ringkasan') +
      li('<b>Komik</b> (konsep utama), <b>Contoh 1</b> dan <b>Contoh 2</b>') +
      li('<b>Contoh 3</b> (isi langkah) dan <b>Tahap 1</b>') +
      li('<b>Tahap 2</b> dan <b>Tahap 3</b>') +
      li('<b>Tahap 4</b> dan <b>Semakan Pantas</b>') + '</ol></div></div>';
    h += '<div class="card"><h4>4 tahap latihan</h4><div class="stagelist">' +
      '<span class="pill dark">Tahap 1</span> Mula dulu: kenal dan faham · ' +
      '<span class="pill dark">Tahap 2</span> Cuba dengan bantuan: ikut langkah · ' +
      '<span class="pill dark">Tahap 3</span> Cuba sendiri: guna kaedah sendiri · ' +
      '<span class="pill dark">Tahap 4</span> Cabaran bertahap: gabung idea' + '</div></div>';
    h += '<div class="card"><h4>Tersekat? Buat ini</h4><ol>' +
      li('Lihat gambar. Tulis nombor yang diberi.') +
      li('Buka bahagian “Nota” di atas setiap tahap (lihat kemahiran).') +
      li('Tekan “Petunjuk” atau “Tunjuk penyelesaian”, kemudian cuba semula.') +
      li('Masih tersekat? Tanya kawan atau guru.') + '</ol></div>';
    h += '<div class="card"><h4>Kalkulator dibenarkan · Casio fx-570ES PLUS / fx-570EX</h4><ol>' +
      li('<b>Magnitud</b>: SHIFT + Pol( x , y ) → r = panjang vektor') +
      li('<b>Semak</b>: √(x² + y²) beri r yang sama') +
      li('<b>Lajur</b>: atas + atas, bawah + bawah: tidak perlu kalkulator') +
      li('<b>Ingat</b>: kalkulator untuk menyemak. Tunjuk jalan kerja dahulu.') + '</ol></div>';
    h += '<div class="card"><h4>Kemajuan saya <small>(tanda ✓ bila siap)</small></h4><div class="checks" id="tracker">';
    UNITS.forEach(function (u) {
      h += '<label><input type="checkbox" data-save="done:' + u.code + '"> ' + u.code + ' ' + u.title + '</label>';
    });
    h += '<label><input type="checkbox" data-save="done:uk"> Ulang kaji S1–S8</label>';
    h += '</div><p class="cap" id="trk-count"></p></div>';
    h += '<div class="card scoreboard"><h4>Skor latihan</h4><div class="score">' +
      '<div><b id="st-total">0</b><span>Dijawab</span></div>' +
      '<div><b id="st-correct">0</b><span>Betul</span></div>' +
      '<div><b id="st-pct">0%</b><span>Ketepatan</span></div>' +
      '<div><b id="st-xp">0</b><span>XP</span></div></div></div>';
    return h;
  }

  function refreshTracker() {
    var keys = UNITS.map(function (u) { return 'done:' + u.code; }).concat(['done:uk']);
    var n = keys.filter(function (k) { return progress[k] === true; }).length;
    var el = document.getElementById('trk-count');
    if (el) el.textContent = n + ' daripada ' + keys.length + ' bahagian selesai.';
  }

  // ---------- navigasi tab ----------
  var TABS = [];
  function buildTabs() {
    TABS = [{ id: 'muka', label: '🏠 Muka depan', html: introHTML() }];
    UNITS.forEach(function (u) {
      TABS.push({ id: u.code, label: u.code + ' ' + (u.short || u.title), html: unitHTML(u), tool: u.tool });
    });
    if (REVIEW) TABS.push({ id: 'uk', label: 'UK Ulang kaji', html: reviewHTML() });
    TABS.push({ id: 'ruj', label: '📚 Rujukan', html: referenceHTML() });

    var nav = document.getElementById('tabs');
    var main = document.getElementById('app');
    nav.innerHTML = TABS.map(function (t) {
      return '<button class="tabbtn" data-tab="' + t.id + '">' + t.label + '</button>';
    }).join('');
    main.innerHTML = TABS.map(function (t) {
      return '<section class="tab" id="t-' + t.id + '">' + t.html + '</section>';
    }).join('');
  }

  function showTab(id) {
    if (!document.getElementById('t-' + id)) id = 'muka';
    $all('.tab').forEach(function (s) { s.classList.toggle('on', s.id === 't-' + id); });
    $all('.tabbtn').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === id); });
    if (id === '5.2') drawCoord();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try { history.replaceState(null, '', '#' + id); } catch (e) { /* abaikan */ }
  }

  function restoreSaved() {
    $all('[data-save]').forEach(function (el) {
      var key = el.getAttribute('data-save');
      var v = progress[key];
      if (v === undefined) return;
      if (el.type === 'checkbox') el.checked = !!v;
      else if (el.type === 'radio') el.checked = (el.value === String(v));
      else el.value = v;
    });
    refreshTracker();
  }

  // ---------- kejadian ----------
  document.addEventListener('click', function (e) {
    var tab = e.target.closest && e.target.closest('[data-tab]');
    if (tab) { showTab(tab.getAttribute('data-tab')); return; }
    var go = e.target.closest && e.target.closest('[data-go]');
    if (go) { showTab(go.getAttribute('data-go')); return; }
    if (e.target.id === 'cbtn') { drawCoord(); return; }
    var btn = e.target.closest && e.target.closest('[data-act]');
    if (!btn) return;
    var card = btn.closest('.q');
    if (!card) return;
    var act = btn.getAttribute('data-act');
    if (act === 'check') checkCard(card);
    else if (act === 'sol') toggle($('.sol', card));
    else if (act === 'hint') toggle($('.hint', card));
    else if (act === 'model') toggle($('.model', card));
  });

  document.addEventListener('change', function (e) {
    var el = e.target;
    var key = el.getAttribute && el.getAttribute('data-save');
    if (!key) return;
    if (el.type === 'checkbox') progress[key] = el.checked;
    else if (el.type === 'radio') { if (el.checked) progress[key] = el.value; }
    else progress[key] = el.value;
    saveProgress();
    refreshTracker();
  });

  // ---------- mula ----------
  function init() {
    buildTabs();
    restoreSaved();
    updateStats();
    var start = (location.hash || '#muka').slice(1);
    showTab(start);
    window.addEventListener('hashchange', function () { showTab(location.hash.slice(1)); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
