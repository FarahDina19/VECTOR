/* 5.1.3 Jenis-jenis Vektor (Types of Vector)
   Susunan halaman mengikut Buku Kerja Unit 5, m.s. 14–18. Tema komik: Detektif. */
(function () {
  var s = Math.sqrt(3) / 2;
  var hexA = [-1, 0], hexB = [-0.5, s], hexC = [0.5, s], hexD = [1, 0], hexE = [0.5, -s], hexF = [-0.5, -s];
  var hexagon = {
    x0: -1.8, x1: 1.8, y0: -1.3, y1: 1.3, cell: 110, grid: false, alt: 'Segi enam sekata ABCDEF',
    vecs: [
      { a: hexA, b: hexB, c: 'r' }, { a: hexB, b: hexC, c: 'r' }, { a: hexC, b: hexD, c: 'r' },
      { a: hexD, b: hexE, c: 'r' }, { a: hexE, b: hexF, c: 'r' }, { a: hexF, b: hexA, c: 'r' }
    ],
    pts: [
      { p: hexA, t: 'A', lo: [-16, 4] }, { p: hexB, t: 'B', lo: [-6, -10] }, { p: hexC, t: 'C', lo: [4, -10] },
      { p: hexD, t: 'D', lo: [8, 4] }, { p: hexE, t: 'E', lo: [4, 16] }, { p: hexF, t: 'F', lo: [-6, 16] }
    ]
  };

  var para = {
    x0: -1, x1: 6, y0: -1, y1: 4, cell: 40, alt: 'Segi empat selari ABCD',
    lines: [{ pts: [[0, 0], [4, 0], [5, 3], [1, 3], [0, 0]], c: 'k' }],
    vecs: [{ a: [0, 0], b: [4, 0], c: 'r', lab: 'a', lo: [-4, 14] }, { a: [4, 0], b: [5, 3], c: 'r', lab: 'b', lo: [8, -2] }],
    pts: [{ p: [0, 0], t: 'A', lo: [-12, 6] }, { p: [4, 0], t: 'B', lo: [4, 14] }, { p: [5, 3], t: 'C', lo: [6, -4] }, { p: [1, 3], t: 'D', lo: [-12, -4] }]
  };

  window.VECTOR_UNITS = window.VECTOR_UNITS || [];
  window.VECTOR_UNITS.push({
    code: '5.1.3',
    short: 'Jenis Vektor',
    title: 'Jenis-jenis Vektor',
    en: 'Types of Vector',
    goal: 'Selepas bahagian ini, saya boleh mengenal vektor sifar (zero/null), vektor unit (unit), vektor sama (equal), vektor negatif (negative) dan vektor selari (parallel).',
    recall: 'Arah bertentangan: utara ↔ selatan, kiri ↔ kanan.<br><b>Contoh:</b> lawan “3 ke kanan” ialah “3 ke kiri”.',
    ideas: [
      'Bandingkan dua perkara: <b>panjang</b> dan <b>arah</b>.',
      'Kedudukan tidak penting. Vektor boleh dialih.',
      'Kira langkah setiap anak panah, kemudian bandingkan.'
    ],
    visual: [
      {
        title: 'Sama: panjang sama + arah sama (kedudukan boleh berbeza)',
        diag: {
          x0: -1, x1: 9, y0: -2, y1: 3, cell: 30, alt: 'Dua anak panah sama',
          vecs: [{ a: [0, 0], b: [3, 2], c: 'b', lab: 'a', lo: [-12, -6] }, { a: [5, -1], b: [8, 1], c: 'd', lab: 'b', lo: [8, 4] }]
        },
        text: 'a = b kerana kedua-duanya 3 ke kanan dan 2 ke atas.'
      },
      {
        title: 'Negatif dan selari: a, −a dan 2a',
        diag: {
          x0: -1, x1: 8, y0: -4, y1: 3, cell: 30, alt: 'a, negatif a dan 2a',
          vecs: [
            { a: [0, 0], b: [3, 1], c: 'b', lab: 'a', lo: [-8, -8] },
            { a: [6, 0], b: [3, -1], c: 'd', lab: '−a', lo: [6, 12] },
            { a: [0, -3], b: [6, -1], c: 'g', lab: '2a', lo: [-6, -6] }
          ]
        },
        text: 'Ketiga-tiga vektor selari (segaris). −a sama panjang dengan a tetapi arah terbalik.'
      },
      {
        title: 'Jadual: panjang dan arah',
        html: '<table class="mini"><tr><th></th><th>arah sama</th><th>arah bertentangan</th></tr>' +
          '<tr><th>panjang sama</th><td>SAMA: a = b</td><td>NEGATIF: b = −a</td></tr>' +
          '<tr><th>panjang lain</th><td>SELARI: b = ka (k &gt; 0)</td><td>SELARI: b = ka (k &lt; 0)</td></tr></table>'
      }
    ],
    formulas: [
      { expr: '|0| = 0', sym: 'vektor sifar: mula = akhir, tiada panjang' },
      { expr: '|u| = 1', sym: 'vektor unit: panjang 1 (contoh i, j)' },
      { expr: 'BA = −AB', sym: 'negatif: sama panjang, arah terbalik' },
      { expr: 'a = b', sym: 'sama: panjang dan arah sama' },
      { expr: 'b = ka, maka a ∥ b', sym: 'selari: segaris; k ialah nombor (skalar)' }
    ],
    whenToUse: [
      'Membandingkan dua anak panah.',
      'Bentuk geometri: segi enam, segi empat selari.',
      'Mencari vektor yang sama dalam rajah.'
    ],
    careful: [
      { head: 'Vektor sama boleh berjauhan', wrong: 'a ≠ b sebab tempat lain', right: 'panjang + arah sama → a = b' },
      { head: 'Negatif bukan lebih pendek', wrong: '−a lebih pendek', right: '−a sama panjang, arah terbalik' }
    ],
    recap: [
      '<b>Sifar</b>: panjang 0.',
      '<b>Unit</b>: panjang 1.',
      '<b>Sama</b>: panjang dan arah sama.',
      '<b>Negatif</b>: sama panjang, arah terbalik.',
      '<b>Selari</b>: a = kb.'
    ],
    comic: {
      theme: 'Detektif',
      title: 'Kes Dua Anak Panah',
      panels: [
        { scene: 'Pusat beli-belah. Dua anak panah di lantai, berjauhan.', say: [['Faiz', 'Dua anak panah ini berbeza. Jauh sangat!'], ['Detektif Lina', 'Detektif tak teka. Kita kira.']] },
        { scene: 'Lina kira langkah setiap anak panah.', say: [['Lina', 'Anak panah 1: 3 → 2 ↑.'], ['Lina', 'Anak panah 2: 3 → 2 ↑.']], note: 'Langkah sama: 3 → 2 ↑ dan 3 → 2 ↑' },
        { scene: 'Faiz garu kepala.', say: [['Faiz', 'Langkah sama?'], ['Lina', 'Ya. Panjang sama, arah sama.']] },
        { scene: 'Kes selesai.', say: [['Lina', 'Jadi a = b.'], ['Faiz', 'Tempat tak penting!']], note: 'a = b' }
      ],
      takeaway: 'Vektor sama mempunyai panjang dan arah yang sama, walaupun di tempat yang berbeza.'
    },
    examples: [
      {
        title: 'Kira langkah, kemudian banding',
        tag: 'Asas · dibimbing penuh',
        stem: 'p: 3 → 2 ↑ · q: 3 → 2 ↑ · r: 3 ← 2 ↓ (3 ke kiri, 2 ke bawah). Tulis hubungan antara p, q dan r.',
        steps: [
          ['Kira langkah p, q, r', 'p dan q: 3 kanan, 2 atas · r: 3 kiri, 2 bawah'],
          ['p dan q: langkah sama', 'p = q (sama)'],
          ['r: semua langkah terbalik', 'r = −p (negatif)'],
          ['Kesimpulan', 'p = q dan r = −p = −q']
        ],
        answer: 'p = q dan r = −p'
      },
      {
        title: 'Tempat letak kereta',
        tag: 'Situasi harian',
        stem: 'Kereta X, Y dan Z bergerak seperti anak panah pada peta. Vektor manakah sama? Selari?',
        diag: {
          x0: -1, x1: 9, y0: -6, y1: 3, cell: 26, alt: 'Vektor x, y dan z',
          vecs: [
            { a: [0, 0], b: [4, 2], c: 'r', lab: 'x', lo: [-10, -8] },
            { a: [1, -3], b: [5, -1], c: 'r', lab: 'y', lo: [6, 10] },
            { a: [0, -5], b: [8, -1], c: 'g', lab: 'z', lo: [-6, -10] }
          ]
        },
        rows: [
          ['Diberi', 'x: 4 → 2 ↑ · y: 4 → 2 ↑ · z: 8 → 4 ↑'],
          ['Cari', 'vektor sama dan vektor selari'],
          ['Kaedah', 'kira langkah, banding panjang dan arah']
        ],
        steps: [
          ['x dan y: langkah sama', 'sama'],
          ['z: 8 = 2 × 4, 4 = 2 × 2', 'dua kali x, arah sama → selari']
        ],
        answer: 'x = y (sama) · z = 2x (selari)',
        check: '2 × (4 → 2 ↑) = (8 → 4 ↑) ✓',
        reason: 'z kelihatan dua kali panjang x dan arahnya sama ✓'
      },
      {
        title: 'Lengkapkan',
        tag: 'Jambatan · lengkapkan sendiri',
        stem: 'm: 4 → 1 ↑ · n: 4 ← 1 ↓ (4 ke kiri, 1 ke bawah).',
        fill: [
          { label: 'Langkah 1 · panjang sama?', kind: 'txt', ans: ['ya'] },
          { label: 'Langkah 2 · arah:', kind: 'txt', ans: ['bertentangan', 'berlawanan'] },
          { label: 'Jawapan · n =', kind: 'txt', ans: ['-m'] },
          { label: 'jenis vektor:', kind: 'txt', ans: ['negatif'] }
        ],
        hint: 'Kiri dan bawah bertentangan dengan kanan dan atas.',
        fillSol: [
          'Panjang: 4 dan 1, sama dengan m. Ya, panjang sama.',
          'Arah: m ke kanan dan atas; n ke kiri dan bawah. Bertentangan.',
          'n = −m.',
          'Jenis: negatif.'
        ]
      }
    ],
    stages: {
      t1: {
        skill: 'kenal jenis vektor',
        help: 'Lihat Nota dan Contoh 1.',
        qs: [
          {
            n: 'Q1', title: 'Padankan',
            stem: 'Padankan jenis vektor dengan ciri yang sepadan (pilih dalam kotak).',
            inputs: [
              { label: 'sifar ↔', kind: 'sel', opts: ['panjang 0', 'panjang 1', 'sama panjang, arah terbalik', 'panjang dan arah sama'], ans: 0 },
              { label: 'unit ↔', kind: 'sel', opts: ['panjang 0', 'panjang 1', 'sama panjang, arah terbalik', 'panjang dan arah sama'], ans: 1 },
              { label: 'negatif ↔', kind: 'sel', opts: ['panjang 0', 'panjang 1', 'sama panjang, arah terbalik', 'panjang dan arah sama'], ans: 2 }
            ],
            sol: ['Sifar: panjang 0.', 'Unit: panjang 1.', 'Negatif: sama panjang, arah terbalik.']
          },
          {
            n: 'Q2', title: 'Guna grid',
            stem: 'Vektor a ditunjukkan di rajah (bermula di A). Antara b, c dan d, yang manakah sama dengan a?',
            diag: {
              x0: -1, x1: 8, y0: -4, y1: 3, cell: 30, alt: 'Vektor a, b, c dan d',
              vecs: [
                { a: [0, 0], b: [2, 1], c: 'r', lab: 'a', lo: [-8, -8] },
                { a: [3, 2], b: [5, 3], c: 'b', lab: 'b', lo: [4, -8] },
                { a: [6, 0], b: [4, -1], c: 'd', lab: 'c', lo: [6, 12] },
                { a: [0, -2], b: [2, -3], c: 'g', lab: 'd', lo: [-6, 14] }
              ]
            },
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['b', 'c', 'd'], ans: 0 }],
            sol: ['b: 2 ke kanan dan 1 ke atas, sama seperti a (kedudukan berbeza tidak penting).', 'c dan d berarah berbeza.']
          },
          {
            n: 'Q3', title: 'Vektor negatif',
            stem: 'Vektor b ialah 3 → 2 ↑. Yang manakah vektor negatif −b?',
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['3 → 2 ↑', '3 ← 2 ↓', '2 ← 3 ↓', '3 → 2 ↓'], ans: 1 }],
            sol: ['−b sama panjang tetapi arah terbalik: 3 ke kiri, 2 ke bawah.']
          },
          {
            n: 'Q4', title: 'Vektor selari',
            stem: 'Vektor c ialah 2 → 1 ↑. Yang manakah selari dengan c?',
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['4 → 3 ↑', '6 → 3 ↑', '2 → 3 ↓', '1 → 2 ↓'], ans: 1 }],
            sol: ['6 → 3 ↑ ialah 3c: arah sama, segaris dengan c.', 'Pilihan lain tidak segaris dengan c.']
          },
          {
            n: 'Q5', title: 'Satu pusingan penuh',
            stem: 'Satu pusingan penuh: mula = akhir. Apa jenis vektor ini?',
            inputs: [{ label: 'Jenis:', kind: 'txt', ans: ['sifar', 'vektor sifar', '0'] }],
            sol: ['Mula dan akhir sama, tiada panjang: vektor sifar.']
          }
        ]
      },
      t2: {
        skill: 'cari vektor sama dan negatif dalam bentuk',
        help: 'Lihat Contoh 1 dan Nota.',
        qs: [
          {
            n: 'Q6', title: 'Isi langkah',
            stem: 'ABCDEF ialah segi enam sekata, dengan arah seperti rajah. Lengkapkan: (a) AB sama dengan ... (b) BC sama dengan ...',
            diag: hexagon,
            hint: 'Cari sisi yang panjang dan arahnya sama. Ingat: DE dan ED berarah bertentangan.',
            inputs: [
              { label: '(a) AB =', kind: 'txt', ans: ['ED'] },
              { label: '(b) BC =', kind: 'txt', ans: ['FE'] }
            ],
            sol: ['(a) AB dan ED sama panjang dan arah (ED ialah dari E ke D).', '(b) BC dan FE sama panjang dan arah (FE ialah dari F ke E).']
          },
          {
            n: 'Q7', title: 'Segi enam sama',
            stem: 'Guna rajah segi enam dalam Q6. (a) −AF = ? (b) −ED = ?',
            inputs: [
              { label: '(a) −AF =', kind: 'txt', ans: ['FA'] },
              { label: '(b) −ED =', kind: 'txt', ans: ['DE'] }
            ],
            sol: ['Vektor negatif berarah terbalik: −AF ialah FA.', '−ED ialah DE.']
          },
          {
            n: 'Q8', title: 'Vektor unit',
            stem: 'm ialah 3/5 ke kanan dan 4/5 ke atas. Cari |m| dan tentukan sama ada m ialah vektor unit.',
            inputs: [
              { label: '|m| = √((3/5)² + (4/5)²) =', kind: 'num', ans: 1 },
              { label: 'Vektor unit?', kind: 'sel', opts: ['Ya', 'Tidak'], ans: 0 }
            ],
            sol: ['(3/5)² + (4/5)² = 9/25 + 16/25 = 25/25 = 1.', '|m| = 1, jadi m ialah vektor unit.']
          }
        ]
      },
      t3: {
        skill: 'tentukan jenis vektor sendiri',
        help: 'Lihat Contoh 2 dan Nota.',
        qs: [
          {
            n: 'Q9', title: 'Bandingkan dengan p',
            stem: 'Vektor p ialah 2 → 3 ↑. Tentukan hubungan setiap vektor dengan p.',
            inputs: [
              { label: '(a) q = 4 → 6 ↑', kind: 'sel', opts: ['Sama', 'Selari (bukan sama)', 'Negatif', 'Bukan selari'], ans: 1 },
              { label: '(b) r = 2 ← 3 ↓', kind: 'sel', opts: ['Sama', 'Selari (bukan sama)', 'Negatif', 'Bukan selari'], ans: 2 },
              { label: '(c) s = 2 → 3 ↑ (titik lain)', kind: 'sel', opts: ['Sama', 'Selari (bukan sama)', 'Negatif', 'Bukan selari'], ans: 0 }
            ],
            sol: [
              '(a) q = 2p: arah sama, panjang dua kali. Selari, bukan sama.',
              '(b) r = −p: arah terbalik, panjang sama. Negatif.',
              '(c) s sama panjang dan arah dengan p. Sama.'
            ]
          },
          {
            n: 'Q10', title: 'Betul atau salah?',
            stem: 'Tandakan Betul atau Salah.',
            inputs: [
              { label: '1. AB = −BA', kind: 'sel', opts: ['Betul', 'Salah'], ans: 0 },
              { label: '2. 0 ada arah', kind: 'sel', opts: ['Betul', 'Salah'], ans: 1 },
              { label: '3. Vektor sama mesti bermula di titik sama', kind: 'sel', opts: ['Betul', 'Salah'], ans: 1 }
            ],
            sol: ['1. Betul: BA ialah arah terbalik AB.', '2. Salah: vektor sifar tiada panjang dan tiada arah.', '3. Salah: vektor sama boleh berada di tempat berbeza.']
          },
          {
            n: 'Q11', title: 'Terangkan kepada kawan',
            stem: 'Vektor a: 3 ke kanan di kiri kertas. Vektor b: 3 ke kanan di kanan kertas. Adakah a = b? Kenapa?',
            open: true,
            model: 'Ya. Kedua-duanya 3 unit ke kanan, jadi panjang dan arah sama. Kedudukan tidak mengubah kesamaan vektor.'
          }
        ]
      },
      t4: {
        skill: 'gabung jenis vektor dalam rajah',
        help: 'Lihat Contoh 1 dan Hati-hati! dalam Nota.',
        qs: [
          {
            n: 'Q12', title: 'Lengkapkan segi empat selari',
            stem: 'ABCD ialah segi empat selari. AB = <b>a</b> dan BC = <b>b</b>. Tulis: (a) DC (b) AD (c) CB.',
            diag: para,
            hint: 'Sisi bertentangan dalam segi empat selari sama panjang dan selari.',
            inputs: [
              { label: '(a) DC =', kind: 'txt', ans: ['a'] },
              { label: '(b) AD =', kind: 'txt', ans: ['b'] },
              { label: '(c) CB =', kind: 'txt', ans: ['-b'] }
            ],
            sol: ['DC sama dengan AB: DC = a.', 'AD sama dengan BC: AD = b.', 'CB ialah negatif BC: CB = −b.']
          },
          {
            n: 'Q13', title: 'Cipta soalan sendiri',
            stem: 'Lukis dua vektor yang <b>selari</b> tetapi <b>tidak sama</b>. Tulis hubungannya dalam bentuk b = ka.',
            open: true,
            model: 'Contoh: a = 2 → 1 ↑ dan b = 4 → 2 ↑. Maka b = 2a. Kedua-duanya selari (segaris) tetapi panjang berbeza.'
          }
        ]
      }
    },
    quick: {
      help: 'SP1 salah: Nota (Ringkasan). SP2 salah: Contoh 1. SP3 sukar: Komik dan Hati-hati!',
      qs: [
        {
          title: 'Asas', stem: '|0| = ?',
          inputs: [{ label: 'Jawapan =', kind: 'num', ans: 0 }],
          sol: ['Vektor sifar mempunyai panjang 0.']
        },
        {
          title: 'Aplikasi', stem: 'Lif naik 5 tingkat ditulis 5u. Lif turun 5 tingkat ditulis?',
          inputs: [{ label: 'Jawapan', kind: 'txt', ans: ['-5u'] }],
          sol: ['Arah terbalik: −5u.']
        },
        {
          title: 'Terangkan', open: true,
          stem: 'Apa beza vektor sama dengan vektor selari?',
          model: 'Vektor sama: panjang dan arah sama. Vektor selari: segaris (arah sama atau terbalik), panjang boleh berbeza.'
        }
      ]
    },
    mind: {
      formula: 'a = b (sama) · b = −a (negatif)',
      example: 'q = p jika langkah sama',
      steps: 'r = −p jika semua langkah terbalik (3 ← 2 ↓)'
    },
    mis: 'Pelajar fikir vektor sama mesti bermula di titik yang sama, fikir negatif bermaksud lebih pendek, dan keliru antara sama dengan selari. Cara membantu: guna kertas surih. Salin satu anak panah, alih ke anak panah lain dan bandingkan. Kira langkah dengan jari.'
  });
})();
