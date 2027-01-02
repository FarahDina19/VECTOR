/* 5.2 Vektor dalam Satah Cartes (Vectors in the Cartesian Plane)
   Susunan halaman mengikut Buku Kerja Unit 5, m.s. 24–28. Tema komik: Komedi Harian. */
(function () {
  window.VECTOR_UNITS = window.VECTOR_UNITS || [];
  window.VECTOR_UNITS.push({
    code: '5.2',
    short: 'Satah Cartes',
    title: 'Vektor dalam Satah Cartes',
    en: 'Vectors in the Cartesian Plane',
    tool: 'coord',
    goal: 'Selepas bahagian ini, saya boleh menulis vektor sebagai lajur (x, y) dan dalam bentuk i, j, serta mencari magnitudnya.',
    recall: 'Paksi-x ialah mendatar (kanan +). Paksi-y ialah menegak (atas +).<br><b>Contoh:</b> titik (3, 2) ialah 3 ke kanan dan 2 ke atas.',
    ideas: [
      'Vektor <b>OP</b> bermula di asalan O(0, 0).',
      'Lajur (x, y): x ialah langkah mendatar, y ialah langkah menegak.',
      'Bentuk i, j: i ialah vektor unit ke kanan, j ialah vektor unit ke atas.',
      'Magnitud: |(x, y)| = √(x² + y²).'
    ],
    visual: [
      {
        title: 'Vektor OP dari asalan',
        diag: {
          x0: -3, x1: 5, y0: -2, y1: 6, cell: 30, alt: 'Vektor OP = (3, 4) dari O',
          vecs: [{ a: [0, 0], b: [3, 4], c: 'r', lab: 'OP', lo: [12, 10] }],
          lines: [{ pts: [[3, 0], [3, 4]], dash: true, c: 'k' }, { pts: [[0, 4], [3, 4]], dash: true, c: 'k' }],
          texts: [{ p: [3.1, -0.4], t: 'x = 3' }, { p: [-0.9, 4.2], t: 'y = 4' }]
        },
        text: 'Dari O: 3 ke kanan, 4 ke atas. Lajur OP = (3, 4) = 3i + 4j.'
      },
      {
        title: 'Tiga bentuk yang sama',
        html: '<table class="mini"><tr><th>Lajur</th><th>i, j</th><th>Maksud</th></tr>' +
          '<tr><td>(3, 4)</td><td>3i + 4j</td><td>3 kanan, 4 atas</td></tr>' +
          '<tr><td>(−2, 0)</td><td>−2i</td><td>2 kiri sahaja</td></tr>' +
          '<tr><td>(0, −5)</td><td>−5j</td><td>5 bawah sahaja</td></tr></table>'
      }
    ],
    formulas: [
      { expr: 'OP = (x, y) = xi + yj', sym: 'x: mendatar · y: menegak' },
      { expr: '|OP| = √(x² + y²)', sym: 'magnitud (panjang) vektor' },
      { expr: 'AB = OB − OA', sym: 'vektor dari A ke B' },
      { expr: 'i = (1, 0) · j = (0, 1)', sym: 'vektor unit paksi' }
    ],
    whenToUse: [
      'Titik atau kedudukan diberi pada grid.',
      'Mencari jarak dari asalan.',
      'Menulis vektor dalam bentuk i dan j.'
    ],
    careful: [
      { head: 'Tertukar x dan y', wrong: '(3, 4) bermaksud 4 ke kanan', right: '(3, 4): 3 ke kanan, 4 ke atas' },
      { head: 'Tanda negatif = arah', wrong: '(−2, 0) ialah 2 ke kanan', right: '(−2, 0): 2 ke kiri' },
      { head: 'Magnitud tidak tolak', wrong: '|(3, 4)| = 3 + 4 = 7', right: '|(3, 4)| = √(9 + 16) = 5' }
    ],
    recap: [
      '<b>(x, y)</b>: x mendatar, y menegak.',
      '<b>xi + yj</b>: bentuk lain untuk lajur yang sama.',
      'Tanda <b>−</b> bermaksud kiri atau bawah.',
      '<b>|(x, y)| = √(x² + y²)</b>.'
    ],
    comic: {
      theme: 'Komedi Harian',
      title: 'Penghantar Makanan Sesat',
      panels: [
        { scene: 'Abu menunggang motosikal menghantar makanan di kawasan perumahan.', say: [['Abu', 'Saya 3 km ke kanan dan 4 km ke atas. Jadi saya di (4, 3)!'], ['Lina', 'Eh, tertukar?']] },
        { scene: 'Lina tunjuk paksi di telefonnya.', say: [['Lina', 'Lajur mesti (mendatar, menegak). Jadi (3, 4).']], note: 'x dulu, kemudian y' },
        { scene: 'Abu betulkan kedudukannya di peta.', say: [['Abu', 'Oh! Betul, (3, 4). Sampai dalam 5 minit!']], note: '|(3, 4)| = √(9 + 16) = 5' },
        { scene: 'Pelanggan tersenyum menerima makanan.', say: [['Pelanggan', 'Terima kasih, akhirnya sampai!']] }
      ],
      takeaway: 'Lajur (x, y) mesti ikut urutan: x (mendatar) dahulu, y (menegak) kemudian.'
    },
    examples: [
      {
        title: 'Tulis vektor dari asalan',
        tag: 'Asas · dibimbing penuh',
        stem: 'Titik P ialah (−2, 5). Tulis OP dalam bentuk lajur dan bentuk i, j. Cari |OP|.',
        diag: {
          x0: -4, x1: 2, y0: -1, y1: 6, cell: 30, alt: 'P(−2, 5) dari O',
          vecs: [{ a: [0, 0], b: [-2, 5], c: 'r', lab: 'OP', lo: [-30, -8] }]
        },
        steps: [
          ['OP = (−2, 5)', 'x = −2 (kiri), y = 5 (atas)'],
          ['OP = −2i + 5j', 'x dengan i, y dengan j'],
          ['|OP| = √((−2)² + 5²) = √29 ≈ 5.39', 'kuasa dua menghilangkan tanda']
        ],
        answer: 'OP = (−2, 5) = −2i + 5j · |OP| ≈ 5.39',
        reason: 'Tanda negatif pada x bermaksud kiri. Kuasa dua menjadikan (−2)² = 4 ✓'
      },
      {
        title: 'Tulis AB',
        tag: 'Situasi harian · peta',
        stem: 'Di atas peta, A ialah (4, 2) dan B ialah (−5, 2). Tulis AB dalam bentuk lajur dan cari jaraknya.',
        diag: {
          x0: -6, x1: 5, y0: -1, y1: 4, cell: 26, alt: 'A(4, 2) dan B(−5, 2)',
          vecs: [{ a: [4, 2], b: [-5, 2], c: 'd', lab: 'AB', lo: [-10, -10] }],
          texts: [{ p: [4.1, 2.4], t: 'A' }, { p: [-5.1, 2.4], t: 'B' }]
        },
        rows: [
          ['Diberi', 'A(4, 2), B(−5, 2)'],
          ['Cari', 'AB dan panjang AB'],
          ['Kaedah', 'AB = OB − OA']
        ],
        steps: [
          ['OB − OA = (−5, 2) − (4, 2)', 'tolak x dengan x, y dengan y'],
          ['= (−5 − 4, 2 − 2) = (−9, 0)', 'y tidak berubah'],
          ['|AB| = √((−9)² + 0²) = 9', 'vektor mendatar, jarak = 9']
        ],
        answer: 'AB = (−9, 0) · jarak = 9 unit',
        check: 'A ke B: 9 langkah ke kiri ✓',
        reason: 'Y sama, jadi vektor mendatar ✓'
      },
      {
        title: 'Lengkapkan',
        tag: 'Jambatan · lengkapkan sendiri',
        stem: 'Vektor v = 8i + 15j.',
        fill: [
          { label: 'Langkah 1 · |v| =', kind: 'num', ans: 17, unit: 'unit' },
          { label: 'Langkah 2 · vektor unit v̂ = (8/17)i + (15/17)j, nilai 8/17 ≈', kind: 'num', ans: 0.4706, tol: 0.001 }
        ],
        hint: '|v| = √(8² + 15²). Nisbah 8/17 ialah x dibahagi magnitud.',
        fillSol: [
          '|v| = √(64 + 225) = √289 = 17.',
          'Vektor unit = v ÷ |v| = (8/17)i + (15/17)j.',
          'Jawapan: 17 unit, dan 8/17 ≈ 0.4706.'
        ]
      }
    ],
    stages: {
      t1: {
        skill: 'baca titik dan tulis lajur',
        help: 'Lihat Nota dan Contoh 1.',
        qs: [
          {
            n: 'Q1', title: 'Baca titik',
            stem: 'Titik P berada 3 ke kanan dan 2 ke atas dari O. Tulis kedudukan P sebagai lajur.',
            inputs: [{ label: 'P =', kind: 'txt', ans: ['(3,2)', '3,2'] }],
            sol: ['x = 3 (kanan), y = 2 (atas): P = (3, 2).']
          },
          {
            n: 'Q2', title: 'Arah',
            stem: 'Titik Q = (−4, 1). Q terletak di sebelah mana bagi O?',
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['Kanan dan atas', 'Kiri dan atas', 'Kiri dan bawah'], ans: 1 }],
            sol: ['x = −4: kiri. y = 1: atas. Jadi kiri dan atas.']
          },
          {
            n: 'Q3', title: 'Lajur ke i, j',
            stem: 'Tulis (5, −2) dalam bentuk i dan j.',
            inputs: [{ label: '= ', kind: 'txt', ans: ['5i-2j', '5i+(-2)j'] }],
            sol: ['x = 5 → 5i. y = −2 → −2j. Jadi 5i − 2j.']
          },
          {
            n: 'Q4', title: 'Magnitud mudah',
            stem: 'Cari |(0, −3)|, panjang vektor dari O ke (0, −3).',
            inputs: [{ label: '|(0, −3)| =', kind: 'num', ans: 3, unit: 'unit',
              mis: [{ ans: -3, hint: 'Magnitud tidak pernah negatif. Panjang vektor (0, −3) ialah 3 unit.' }] }],
            sol: ['Vektor menegak sahaja. Panjang = 3 unit.']
          },
          {
            n: 'Q5', title: 'Tulis dari i, j',
            stem: 'Tulis −2i + 6j dalam bentuk lajur.',
            inputs: [{ label: '= ', kind: 'txt', ans: ['(-2,6)', '-2,6'] }],
            sol: ['x = −2, y = 6: (−2, 6).']
          }
        ]
      },
      t2: {
        skill: 'isi jadual dan kira magnitud',
        help: 'Lihat Contoh 1 dan Nota.',
        qs: [
          {
            n: 'Q6', title: 'Isi jadual kedudukan',
            stem: 'A(3, 2), B(−4, 3), C(−2, −4). Tulis OA, OB dan OC dalam bentuk i, j.',
            inputs: [
              { label: 'OA =', kind: 'txt', ans: ['3i+2j', '3i + 2j'] },
              { label: 'OB =', kind: 'txt', ans: ['-4i+3j', '-4i + 3j'],
                mis: [{ ans: '4i+3j', hint: 'x = −4 ialah 4 ke kiri. Tanda negatif wajib: −4i, bukan 4i.' }] },
              { label: 'OC =', kind: 'txt', ans: ['-2i-4j', '-2i - 4j'] }
            ],
            sol: ['OA = 3i + 2j.', 'OB = −4i + 3j.', 'OC = −2i − 4j.']
          },
          {
            n: 'Q7', title: 'Magnitud OG',
            stem: 'G ialah (−5, 3). Cari |OG| dalam 2 titik perpuluhan.',
            diag: {
              x0: -6, x1: 1, y0: -1, y1: 4, cell: 30, alt: 'G(−5, 3)',
              vecs: [{ a: [0, 0], b: [-5, 3], c: 'b', lab: 'OG', lo: [-8, 14] }]
            },
            hint: '|OG| = √((−5)² + 3²).',
            inputs: [{ label: '|OG| ≈', kind: 'num', ans: 5.83, unit: 'unit' }],
            sol: ['|OG| = √(25 + 9) = √34 ≈ 5.83 unit.']
          },
          {
            n: 'Q8', title: 'Dron di grid',
            stem: 'Dron bermula di O dan terbang ke (−6, 8) dalam meter. Berapa jauh dron dari O?',
            hint: 'Jarak dari O = magnitud vektor.',
            inputs: [{ label: 'Jarak =', kind: 'num', ans: 10, unit: 'm' }],
            sol: ['|(−6, 8)| = √(36 + 64) = √100 = 10 m.']
          }
        ]
      },
      t3: {
        skill: 'kira dengan i, j dan lajur',
        help: 'Lihat Contoh 2 dan Nota.',
        qs: [
          {
            n: 'Q9', title: 'Darab dengan skalar',
            stem: 'Kira 4(3i − 2j). Tulis jawapan dalam bentuk i, j.',
            inputs: [{ label: '=', kind: 'txt', ans: ['12i-8j', '12i - 8j'],
              mis: [{ ans: '12i+8j', hint: '4 × (−2j) = −8j. Tanda negatif kekal apabila didarab dengan 4.' }] }],
            sol: ['4 × 3i = 12i, 4 × (−2j) = −8j. Jadi 12i − 8j.']
          },
          {
            n: 'Q10', title: 'Magnitud lain',
            stem: 'Cari |(5, −12)|.',
            inputs: [{ label: '|(5, −12)| =', kind: 'num', ans: 13, unit: 'unit' }],
            sol: ['√(25 + 144) = √169 = 13.']
          },
          {
            n: 'Q11', title: 'Darab negatif',
            stem: 'Kira −2(−1, 5). Tulis dalam bentuk lajur.',
            inputs: [{ label: '=', kind: 'txt', ans: ['(2,-10)', '2,-10'] }],
            sol: ['−2 × (−1) = 2, −2 × 5 = −10. Jadi (2, −10).']
          }
        ]
      },
      t4: {
        skill: 'bandingkan dan gabung idea',
        help: 'Lihat Nota dan Contoh 3.',
        qs: [
          {
            n: 'Q12', title: 'Kerja ke belakang',
            stem: 'Vektor v dengan |v| = 10 dan arah (3/5)i + (4/5)j. Tulis v dalam bentuk i, j.',
            hint: 'Darab vektor unit dengan magnitud 10.',
            inputs: [{ label: 'v =', kind: 'txt', ans: ['6i+8j', '6i + 8j'] }],
            sol: ['v = 10 × ((3/5)i + (4/5)j) = 6i + 8j.']
          },
          {
            n: 'Q13', title: 'Dron mana lebih jauh?',
            stem: 'Dron A terbang ke (9, 12) dalam 15 m. Dron B terbang ke (−10, 8). Yang mana lebih jauh dari O? Terangkan dengan magnitud.',
            inputs: [
              { label: '|OB| ≈', kind: 'num', ans: 12.81, unit: 'm' },
              { label: 'Lebih jauh', kind: 'sel', opts: ['Dron A', 'Dron B'], ans: 0 }
            ],
            sol: ['|OB| = √(100 + 64) = √164 ≈ 12.81 m.', '15 m (A) > 12.81 m (B). Dron A lebih jauh.']
          }
        ]
      }
    },
    quick: {
      help: 'SP1 salah: Nota (Lajur dan i, j). SP2 salah: Contoh 1. SP3 sukar: Komik dan Contoh 3.',
      qs: [
        {
          title: 'Asas', stem: 'Tulis (4, −1) dalam bentuk i dan j.',
          inputs: [{ label: '=', kind: 'txt', ans: ['4i-j', '4i - j'] }],
          sol: ['4i − j.']
        },
        {
          title: 'Aplikasi', stem: 'Cari |(0, −3)|.',
          inputs: [{ label: '=', kind: 'num', ans: 3, unit: 'unit' }],
          sol: ['Panjang menegak 3 unit.']
        },
        {
          title: 'Terangkan', open: true,
          stem: 'Mengapa |(3, 4)| bukan 3 + 4?',
          model: 'Magnitud ialah panjang garis lurus, bukan jumlah langkah. Gunakan √(x² + y²) = √(9 + 16) = 5.'
        }
      ]
    },
    mind: {
      formula: '|(x, y)| = √(x² + y²)',
      example: '(3, 4): |OP| = √(9 + 16)',
      steps: '√25 = 5 unit'
    },
    mis: 'Pelajar sering menukar x dan y, atau mengira 3 + 4 = 7 sebagai magnitud. Cara membantu: lukis dahulu tanda paksi. Mulakan dari O, bergerak ke kanan (x), kemudian ke atas (y), dan tanda pada langkah ini.'
  });
})();
