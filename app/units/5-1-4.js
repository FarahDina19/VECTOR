/* 5.1.4 Mendarab Vektor dengan Skalar (Scalar Multiplication)
   Susunan halaman mengikut Buku Kerja Unit 5, m.s. 19–23. Tema komik: Sains Fiksyen. */
(function () {
  window.VECTOR_UNITS = window.VECTOR_UNITS || [];
  window.VECTOR_UNITS.push({
    code: '5.1.4',
    short: 'Darab Skalar',
    title: 'Mendarab Vektor dengan Skalar',
    en: 'Scalar Multiplication',
    goal: 'Selepas bahagian ini, saya boleh mendarab vektor dengan nombor (scalar) k dan mengenal vektor selari (parallel).',
    recall: 'Darab nombor negatif.<br><b>Contoh:</b> 2 × (−3) = −6 · −2 × (−3) = 6.',
    ideas: [
      'k &gt; 1: lebih panjang. 0 &lt; k &lt; 1: lebih pendek.',
      'k &lt; 0: arah <b>terbalik</b>.',
      'Magnitud: |ka| = |k| × |a|. Tiada magnitud negatif.',
      '<b>b</b> = k<b>a</b> bermaksud a dan b <b>selari</b>.'
    ],
    visual: [
      {
        title: 'a, 2a, ½a, −a dan −2a (semua bermula di garis mula)',
        diag: {
          x0: -5, x1: 5, y0: -5, y1: 5, cell: 26, alt: 'Pelbagai kelipatan a',
          vecs: [
            { a: [0, 4], b: [2, 4], c: 'b', lab: 'a', lo: [4, -6] },
            { a: [0, 2], b: [4, 2], c: 'b', lab: '2a', lo: [4, -6] },
            { a: [0, 0], b: [1, 0], c: 'g', lab: '½a', lo: [4, -6] },
            { a: [0, -2], b: [-2, -2], c: 'd', lab: '−a', lo: [-18, -6] },
            { a: [0, -4], b: [-4, -4], c: 'd', lab: '−2a', lo: [-22, -6] }
          ],
          lines: [{ pts: [[0, 5], [0, -5]], dash: true, c: 'k' }],
          texts: [{ p: [0.1, -4.8], t: 'mula' }]
        },
        text: 'k &gt; 0: arah sama. k &lt; 0: arah terbalik. |k| menentukan panjang: 2a ialah dua kali panjang a, ½a separuh panjang.'
      },
      {
        title: 'Jadual k: panjang dan arah',
        html: '<table class="mini"><tr><th>k</th><th>panjang</th><th>arah</th></tr>' +
          '<tr><td>3</td><td>× 3</td><td>sama</td></tr>' +
          '<tr><td>½</td><td>separuh</td><td>sama</td></tr>' +
          '<tr><td>−1</td><td>sama</td><td>terbalik</td></tr>' +
          '<tr><td>−2</td><td>× 2</td><td>terbalik</td></tr></table>'
      }
    ],
    formulas: [
      { expr: '|ka| = |k| × |a|', sym: 'magnitud sentiasa ≥ 0' },
      { expr: 'b = ka  ⇒  a ∥ b', sym: 'b selari dengan a (k nombor, skalar)' },
      { expr: 'k &gt; 0: arah sama  ·  k &lt; 0: arah terbalik', sym: 'tanda k menentukan arah' },
      { expr: '|k| nilai mutlak: |−2| = 2', sym: 'nilai k tanpa tanda' }
    ],
    whenToUse: [
      'Vektor lebih panjang atau lebih pendek, arah sama.',
      'Menulis satu vektor dalam sebutan vektor lain.',
      'Menunjukkan dua vektor selari.'
    ],
    careful: [
      { head: 'Magnitud tidak negatif', wrong: '|−3a| = −12', right: '|−3a| = 3 × 4 = 12 (dengan |a| = 4)' },
      { head: 'k negatif tidak memendekkan', wrong: '−2a lebih pendek', right: '−2a: 2 kali panjang, arah terbalik' }
    ],
    recap: [
      '<b>ka</b>: panjang × |k|.',
      '<b>k negatif</b>: arah terbalik.',
      'Magnitud sentiasa ≥ 0.',
      '<b>b</b> = k<b>a</b>: selari.'
    ],
    comic: {
      theme: 'Sains Fiksyen',
      title: 'Robo-V dan Butang k',
      panels: [
        { scene: 'Makmal. Robo-V ada anak panah a di skrin.', say: [['Robo-V', 'Butang k = 2. Apa jadi?'], ['Mira', 'Tekan dan lihat.']] },
        { scene: 'Anak panah jadi panjang.', say: [['Robo-V', 'Dua kali panjang! Arah sama.']], note: 'k = 2 → 2a' },
        { scene: 'Robo-V tekan k = −1.', say: [['Robo-V', 'Ralat! Anak panah jadi pendek?'], ['Mira', 'Tidak. Panjang sama, arah terbalik.']], note: 'k = −1 → −a' },
        { scene: 'Robo-V simpan nota.', say: [['Robo-V', 'Nombor ubah panjang. Tanda negatif ubah arah.']], note: 'Semua ka selari dengan a' }
      ],
      takeaway: 'k mengubah panjang; tanda negatif menterbalikkan arah. Semua ka selari dengan a.'
    },
    examples: [
      {
        title: 'Darab dan tulis dalam a',
        tag: 'Asas · dibimbing penuh',
        stem: '|a| = 5 unit. Cari |3a| dan |−2a|. Kemudian, AB ialah 10 unit dan arahnya sama dengan a. Tulis AB dalam sebutan a.',
        diag: {
          x0: -1, x1: 11, y0: -3, y1: 1, cell: 26, alt: 'a dan AB arah sama',
          vecs: [{ a: [0, 0], b: [5, 0], c: 'r', lab: 'a', lo: [-4, -10] }, { a: [0, -2], b: [10, -2], c: 'g', lab: 'AB', lo: [-6, -6] }]
        },
        steps: [
          ['|3a| = 3 × 5 = 15', 'arah sama'],
          ['|−2a| = 2 × 5 = 10', 'arah terbalik, magnitud positif'],
          ['AB = 10 ÷ 5 = 2, maka AB = 2a', 'bahagi magnitud AB dengan |a|']
        ],
        answer: '|3a| = 15 · |−2a| = 10 · AB = 2a',
        reason: 'AB dan a sama arah, jadi k positif (2) ✓'
      },
      {
        title: 'Larian petang',
        tag: 'Situasi harian',
        stem: 'Hana lari 2 km ke timur = <b>a</b>. Zul lari 6 km ke timur. Ali lari 3 km ke barat. Tulis larian Zul dan Ali dalam <b>a</b>.',
        diag: {
          x0: -4, x1: 7, y0: -5, y1: 1, cell: 26, alt: 'Hana a, Zul 6 km timur, Ali 3 km barat',
          vecs: [
            { a: [0, 0], b: [2, 0], c: 'r', lab: 'Hana a', lo: [-8, -10] },
            { a: [0, -2], b: [6, -2], c: 'b', lab: 'Zul', lo: [-4, -10] },
            { a: [0, -4], b: [-3, -4], c: 'd', lab: 'Ali', lo: [-22, -10] }
          ]
        },
        rows: [
          ['Diberi', 'a = 2 km ke timur'],
          ['Cari', 'Zul dan Ali dalam a'],
          ['Kaedah', 'bahagi panjang dengan 2; barat → tanda negatif']
        ],
        steps: [
          ['Zul: 6 ÷ 2 = 3 → 3a', 'timur, sama arah'],
          ['Ali: 3 ÷ 2 = 3/2 → −(3/2)a', 'barat, arah terbalik']
        ],
        answer: 'Zul = 3a · Ali = −(3/2)a',
        check: '3 × 2 = 6 km ✓ · (3/2) × 2 = 3 km ✓',
        reason: 'Ali lari ke arah lain, jadi tanda negatif ✓'
      },
      {
        title: 'Lengkapkan',
        tag: 'Jambatan · lengkapkan sendiri',
        stem: '|b| = 8 unit. EF = −2<b>b</b>.',
        fill: [
          { label: 'Langkah 1 · |EF| = 2 × 8 =', kind: 'num', ans: 16, unit: 'unit' },
          { label: 'Langkah 2 · k = −2 &lt; 0, arah:', kind: 'txt', ans: ['bertentangan', 'terbalik', 'berlawanan'] }
        ],
        hint: 'Nilai |k| ialah 2. Tanda negatif bermaksud arah terbalik.',
        fillSol: [
          '|EF| = |−2| × |b| = 2 × 8 = 16 unit.',
          'k &lt; 0, jadi EF berarah bertentangan dengan b.',
          'Jawapan: 16 unit, arah bertentangan dengan b.'
        ]
      }
    ],
    stages: {
      t1: {
        skill: 'darab satu langkah',
        help: 'Lihat Nota dan Contoh 1.',
        qs: [
          {
            n: 'Q1', title: 'Darab',
            stem: '|a| = 6. Cari |2a|.',
            inputs: [{ label: '|2a| =', kind: 'num', ans: 12, unit: 'unit' }],
            sol: ['|2a| = 2 × 6 = 12.']
          },
          {
            n: 'Q2', title: 'Pecahan',
            stem: '|a| = 6. Cari |½a|.',
            inputs: [{ label: '|½a| =', kind: 'num', ans: 3, unit: 'unit' }],
            sol: ['|½a| = ½ × 6 = 3.']
          },
          {
            n: 'Q3', title: 'Arah',
            stem: 'Berbanding a, apakah arah −4a?',
            inputs: [{ label: 'Arah', kind: 'sel', opts: ['Sama', 'Bertentangan', 'Tiada arah'], ans: 1,
              mis: [{ ans: 0, hint: 'Tanda −4 negatif (k < 0), jadi arah terbalik, bukan sama. Pilih “Bertentangan”.' }] }],
            sol: ['k = −4 &lt; 0, jadi arah terbalik (bertentangan).']
          },
          {
            n: 'Q4', title: 'Label rajah',
            stem: 'a ialah anak panah 2 unit ke kanan. Antara (A) 1 unit ke kanan, (B) 4 unit ke kanan dan (C) 4 unit ke kiri, yang manakah mewakili 2a?',
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['(A)', '(B)', '(C)'], ans: 1 }],
            sol: ['2a: 2 × 2 = 4 unit, arah sama (kanan). Pilih (B).']
          },
          {
            n: 'Q5', title: 'Tulis dalam a',
            stem: '<b>a</b> = 1 unit ke kanan. PQ = 3 unit ke kanan. RS = 2 unit ke kiri. Tulis PQ dan RS dalam a.',
            diag: {
              x0: -1, x1: 5, y0: -3, y1: 3, cell: 40, alt: 'a, PQ dan RS',
              vecs: [
                { a: [0, 2], b: [1, 2], c: 'b', lab: 'a', lo: [-6, -8] },
                { a: [0, 0], b: [3, 0], c: 'r', lab: 'PQ', lo: [-6, -8] },
                { a: [3, -2], b: [1, -2], c: 'd', lab: 'RS', lo: [-6, -8] }
              ]
            },
            inputs: [
              { label: 'PQ =', kind: 'txt', ans: ['3a'] },
              { label: 'RS =', kind: 'txt', ans: ['-2a'],
                mis: [{ ans: '2a', hint: 'RS ialah 2 unit ke kiri, jadi arah terbalik dari a: tulis −2a, bukan 2a.' }] }
            ],
            sol: ['PQ = 3 kali a, arah sama: 3a.', 'RS = 2 kali a, arah terbalik: −2a.']
          }
        ]
      },
      t2: {
        skill: 'darab dengan jadual dan grid',
        help: 'Lihat Contoh 3 dan Contoh 2.',
        qs: [
          {
            n: 'Q6', title: 'Isi langkah',
            stem: 'Grid: <b>a</b> ialah 1 → 2 ↑. EF ialah 3 → 6 ↑. GH ialah 2 ← 4 ↓. Isi kotak.',
            diag: {
              x0: -1, x1: 10, y0: -1, y1: 8, cell: 26, alt: 'a, EF dan GH',
              vecs: [
                { a: [0, 0], b: [1, 2], c: 'b', lab: 'a', lo: [-6, -8] },
                { a: [4, 0], b: [7, 6], c: 'r', lab: 'EF', lo: [-22, 8] },
                { a: [8, 6], b: [6, 2], c: 'd', lab: 'GH', lo: [8, -2] }
              ]
            },
            hint: 'Berapa kali panjang a? EF: 3 → 6 ↑ berbanding 1 → 2 ↑.',
            inputs: [
              { label: 'EF = ? × a', kind: 'num', ans: 3 },
              { label: 'GH = ? × a', kind: 'num', ans: -2 }
            ],
            sol: ['EF = 3 → 6 ↑ = 3 × (1 → 2 ↑), jadi EF = 3a.', 'GH = 2 ← 4 ↓ = −2 × (1 → 2 ↑), jadi GH = −2a.']
          },
          {
            n: 'Q7', title: 'Baca data',
            stem: 'Jika |a| = 6, lengkapkan jadual: magnitud |ka| dan arah bagi setiap k.',
            inputs: [
              { label: 'k = 4 · |ka| =', kind: 'num', ans: 24, unit: 'unit' },
              { label: 'k = 4 · arah', kind: 'sel', opts: ['Sama', 'Terbalik'], ans: 0 },
              { label: 'k = 1/3 · |ka| =', kind: 'num', ans: 2, unit: 'unit' },
              { label: 'k = 1/3 · arah', kind: 'sel', opts: ['Sama', 'Terbalik'], ans: 0 },
              { label: 'k = −1 · |ka| =', kind: 'num', ans: 6, unit: 'unit' },
              { label: 'k = −1 · arah', kind: 'sel', opts: ['Sama', 'Terbalik'], ans: 1 },
              { label: 'k = −3/2 · |ka| =', kind: 'num', ans: 9, unit: 'unit' },
              { label: 'k = −3/2 · arah', kind: 'sel', opts: ['Sama', 'Terbalik'], ans: 1 }
            ],
            sol: ['|4a| = 4 × 6 = 24, arah sama.', '|(1/3)a| = 6 ÷ 3 = 2, arah sama.', '|−a| = 6, arah terbalik.', '|(−3/2)a| = (3/2) × 6 = 9, arah terbalik.']
          },
          {
            n: 'Q8', title: 'Selari?',
            stem: 'Adakah 6p dan −2p selari?',
            inputs: [
              { label: '6p = ? × (−2p)', kind: 'num', ans: -3 },
              { label: 'Selari?', kind: 'sel', opts: ['Ya', 'Tidak'], ans: 0 }
            ],
            sol: ['6p = (−3) × (−2p), jadi 6p ialah kelipatan −2p.', 'Oleh itu mereka selari: ya.']
          }
        ]
      },
      t3: {
        skill: 'tulis vektor dalam vektor lain',
        help: 'Lihat Contoh 2 dan Nota.',
        qs: [
          {
            n: 'Q9', title: 'Tulis dalam sebutan PQ',
            stem: 'AB = 5a dan PQ = 20a. Isi: AB = ? × PQ.',
            hint: 'Bahagikan 5 dengan 20.',
            inputs: [{ label: 'AB = ? × PQ', kind: 'num', ans: 0.25, tol: 0.001 }],
            sol: ['AB = 5a dan PQ = 20a.', 'AB = (5/20) × PQ = 1/4 × PQ.']
          },
          {
            n: 'Q10', title: 'Panjang',
            stem: '|v| = 2.5 km. Cari |4v| dan |−2v|.',
            inputs: [
              { label: '|4v| =', kind: 'num', ans: 10, unit: 'km' },
              { label: '|−2v| =', kind: 'num', ans: 5, unit: 'km' }
            ],
            sol: ['|4v| = 4 × 2.5 = 10 km.', '|−2v| = 2 × 2.5 = 5 km. Tanda negatif hanya mengubah arah.']
          },
          {
            n: 'Q11', title: 'Lajur',
            stem: 'v ialah lajur (4, 6). Tulis ½v dalam bentuk lajur dan cari |½v|.',
            inputs: [
              { label: '½v (lajur) =', kind: 'txt', ans: ['2,3'] },
              { label: '|½v| ≈', kind: 'num', ans: 3.61, unit: 'unit' }
            ],
            sol: ['½ × (4, 6) = (2, 3).', '|½v| = √(2² + 3²) = √13 ≈ 3.61 unit.']
          }
        ]
      },
      t4: {
        skill: 'kerja ke belakang dan buat keputusan',
        help: 'Lihat Nota dan Contoh 2 dan 3.',
        qs: [
          {
            n: 'Q12', title: 'Kerja ke belakang',
            stem: '|a| = 4, |ka| = 10, dan ka berarah bertentangan dengan a. Cari k.',
            hint: 'Guna |ka| = |k| × |a|. Arah bertentangan bermakna k negatif.',
            inputs: [{ label: 'k =', kind: 'num', ans: -2.5,
              mis: [{ ans: 2.5, hint: 'Nilai |k| = 2.5 betul, tetapi arah bertentangan bermakna k negatif: k = −2.5.' }] }],
            sol: ['|k| × 4 = 10, jadi |k| = 2.5.', 'Arah bertentangan bermakna k &lt; 0, jadi k = −2.5 = −5/2.']
          },
          {
            n: 'Q13', title: 'Pilih dan terangkan',
            stem: '<b>u</b> = 3<b>a</b> dan <b>v</b> = −6<b>a</b>. (a) Selari? (b) Arah sama? (c) Tulis v dalam sebutan u.',
            inputs: [
              { label: '(a) Selari?', kind: 'sel', opts: ['Ya', 'Tidak'], ans: 0 },
              { label: '(b) Arah sama?', kind: 'sel', opts: ['Ya', 'Tidak'], ans: 1 },
              { label: '(c) v = ? × u', kind: 'txt', ans: ['-2u'] }
            ],
            sol: [
              'u dan v ialah kelipatan a, jadi selari.',
              'Pekali v ialah −6 dan u ialah 3, jadi arah berbeza (tidak sama).',
              'v = −6a = −2 × (3a) = −2u.'
            ]
          }
        ]
      }
    },
    quick: {
      help: 'SP1 salah: Nota (Idea utama). SP2 salah: Contoh 2. SP3 sukar: Komik dan Contoh 3.',
      qs: [
        {
          title: 'Asas', stem: '|a| = 3. Cari |5a|.',
          inputs: [{ label: '|5a| =', kind: 'num', ans: 15, unit: 'unit' }],
          sol: ['|5a| = 5 × 3 = 15.']
        },
        {
          title: 'Aplikasi', stem: 'Lori 4 km ke utara = p. Lori 12 km ke selatan = ?',
          inputs: [{ label: 'Jawapan', kind: 'txt', ans: ['-3p'] }],
          sol: ['12 ÷ 4 = 3. Arah bertentangan, jadi −3p.']
        },
        {
          title: 'Terangkan', open: true,
          stem: 'Apa maksud tanda negatif dalam −3a?',
          model: 'Arah vektor terbalik daripada a. Panjangnya 3 kali panjang a.'
        }
      ]
    },
    mind: {
      formula: '|ka| = |k| × |a|',
      example: '|a| = 5: |−2a| = 2 × 5',
      steps: '|−2a| = 10 unit, arah terbalik'
    },
    mis: 'Pelajar fikir magnitud boleh negatif (|−2a| = −10), atau fikir −2a lebih pendek kerana nombornya kecil. Cara membantu: guna jalur kertas sepanjang a. Letak 3 jalur untuk 3a dan lipat ke belakang untuk −a. Sebut “tanda = arah, nombor = panjang”.'
  });
})();
