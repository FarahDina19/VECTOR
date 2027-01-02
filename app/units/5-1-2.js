/* 5.1.2 Tatatanda dan Magnitud Vektor (Notation and Magnitude)
   Susunan halaman mengikut Buku Kerja Unit 5, m.s. 9–13. Tiada komik untuk subtopik ini (lihat Plan). */
(function () {
  var ab = {
    x0: -1, x1: 5, y0: -1, y1: 4, cell: 40, alt: 'Vektor AB dari A(0,0) ke B(4,3)',
    vecs: [{ a: [0, 0], b: [4, 3], c: 'r', lab: 'AB', lo: [-16, -6] }],
    pts: [{ p: [0, 0], t: 'A', lo: [-14, 6] }, { p: [4, 3], t: 'B' }],
    lines: [{ pts: [[0, 0], [4, 0]], dash: true, c: 'k', lab: '4 melintang', lp: [2, -0.3] }]
  };

  window.VECTOR_UNITS = window.VECTOR_UNITS || [];
  window.VECTOR_UNITS.push({
    code: '5.1.2',
    short: 'Tatatanda',
    title: 'Tatatanda dan Magnitud Vektor',
    en: 'Notation and Magnitude',
    goal: 'Selepas bahagian ini, saya boleh menulis vektor dengan tatatanda (notation) AB, AB dan a, serta mencari magnitud (magnitude) dari grid.',
    recall: 'Teorem Pythagoras: sisi miring² = a² + b².<br><b>Contoh:</b> √(3² + 4²) = √25 = 5.',
    ideas: [
      'Vektor dilukis sebagai <b>tembereng garis berarah</b> (directed line segment).',
      'Panjang garis = <b>magnitud</b>. Anak panah = <b>arah</b>.',
      'Huruf pertama = MULA. Huruf kedua = AKHIR.',
      'Grid: kira langkah melintang dan menegak, kemudian guna √.'
    ],
    visual: [
      {
        title: 'Vektor AB: ekor = MULA (A), kepala = AKHIR (B)',
        diag: ab,
        text: 'Panjang = <b>magnitud</b> (saiz) · anak panah = <b>arah</b> · ekor (tail) = A, kepala (head) = B.'
      },
      {
        title: 'Tiga cara tulis dan baca',
        html: '<p><span class="pill">Tulis</span> <b>AB</b> (dengan anak panah atas), <b>AB</b> (huruf tebal), <b>a</b> (huruf kecil tebal atau bergaris bawah).</p><p><span class="pill">Baca</span> AB = “vektor dari A ke B”.</p><p><span class="pill">Magnitud</span> |AB| = √(4² + 3²) = 5 unit.</p>'
      }
    ],
    formulas: [
      { expr: 'AB: vektor dari A (mula) ke B (akhir)', sym: 'tatatanda' },
      { expr: '|AB| = √(x² + y²)', sym: 'magnitud (panjang); x melintang, y menegak' },
      { expr: '|a| = magnitud vektor a', sym: 'panjang sahaja, tanpa arah' },
      { expr: 'Panjang lukisan = nilai ÷ skala', sym: 'contoh: 30 ÷ 10 = 3 cm' }
    ],
    whenToUse: [
      'Mencari panjang anak panah pada grid.',
      'Melukis vektor mengikut skala, contoh 1 cm : 5 N.',
      'Menulis jawapan dalam bentuk vektor.'
    ],
    careful: [
      { head: 'Huruf pertama = MULA', wrong: 'AB dari B ke A', right: 'AB dari A ke B' },
      { head: 'Jangan tambah x dan y', wrong: '|AB| = 3 + 4 = 7', right: '|AB| = √(3² + 4²) = 5' }
    ],
    recap: [
      'Tiga cara tulis: AB, AB, a.',
      'Magnitud = panjang, |a|.',
      'Grid: |AB| = √(x² + y²).',
      'Skala: panjang = nilai ÷ skala.'
    ],
    comic: null,
    examples: [
      {
        title: 'Tulis dan cari magnitud',
        tag: 'Asas · dibimbing penuh',
        stem: 'Vektor dari A ke B pada grid. Setiap petak = 1 unit.',
        diag: ab,
        steps: [
          ['Tulis: AB, AB, a', 'A dahulu kerana A ialah MULA'],
          ['x = 4 (melintang)', 'kira petak ke kanan'],
          ['y = 3 (menegak)', 'kira petak ke atas'],
          ['|AB| = √(4² + 3²)', 'Pythagoras'],
          ['= √(16 + 9) = √25', 'jumlahkan dan cari punca']
        ],
        answer: '|AB| = 5 unit'
      },
      {
        title: 'Peta telefon',
        tag: 'Situasi harian',
        stem: 'Peta telefon: rumah Mira ke stesen bas. 1 petak = 50 m. Cari magnitud sesaran dalam meter.',
        diag: {
          x0: -1, x1: 7, y0: -1, y1: 9, cell: 26, alt: 'Rumah ke stesen: 6 petak kanan dan 8 petak atas',
          vecs: [{ a: [0, 0], b: [6, 8], c: 'r', lab: 'sesaran', lo: [-44, -4] }],
          lines: [{ pts: [[0, 0], [6, 0], [6, 8]], dash: true, c: 'k' }],
          texts: [{ p: [2.4, -0.8], t: '6 petak' }, { p: [6.3, 4], t: '8 petak' }],
          pts: [{ p: [0, 0], t: 'RUMAH', lo: [-8, 16] }, { p: [6, 8], t: 'STESEN', lo: [-18, -10] }],
          caption: 'Skala: 1 petak = 50 m.'
        },
        rows: [
          ['Diberi', '6 petak ke kanan, 8 petak ke atas'],
          ['Cari', 'magnitud sesaran (m)'],
          ['Kaedah', 'Pythagoras, kemudian × 50']
        ],
        steps: [
          ['√(6² + 8²) = √100 = 10 petak', 'sisi miring segi tiga'],
          ['10 × 50 = 500 m', 'tukar petak kepada meter']
        ],
        answer: '500 m dari rumah ke stesen',
        check: '6² + 8² = 36 + 64 = 100 ✓',
        reason: 'Jalan ikut petak = 14 petak = 700 m. Garis lurus 500 m lebih pendek ✓'
      },
      {
        title: 'Lukis mengikut skala',
        tag: 'Jambatan · lengkapkan sendiri',
        stem: 'Lukis halaju 30 km/j ke timur. Skala 1 cm : 10 km/j.',
        steps: [
          ['skala: 1 cm = 10 km/j', 'skala ditetapkan untuk lukisan']
        ],
        fill: [
          { label: 'Langkah 2 · panjang = 30 ÷ 10 =', kind: 'num', ans: 3, unit: 'cm' },
          { label: 'Langkah 3 · arah lukisan:', kind: 'txt', ans: ['kanan', 'ke kanan'] }
        ],
        hint: 'Bahagikan magnitud dengan skala.',
        fillSol: [
          'Panjang = 30 ÷ 10 = 3 cm.',
          'Timur ditunjukkan ke kanan pada lukisan.',
          'Lukis anak panah 3 cm ke kanan (jawapan dalam bentuk lukisan).'
        ]
      }
    ],
    stages: {
      t1: {
        skill: 'tulis tatatanda dan baca grid',
        help: 'Lihat Nota dan Contoh 1.',
        qs: [
          {
            n: 'Q1', title: 'Tulis dalam dua cara',
            stem: 'Vektor dari P ke Q ditandakan dengan huruf <b>u</b>. Tulis vektor ini dalam dua cara.',
            diag: {
              x0: -1, x1: 6, y0: -1, y1: 4, cell: 36, alt: 'Vektor dari P ke Q',
              vecs: [{ a: [0, 0], b: [4, 2], c: 'r', lab: 'u', lo: [-6, -10] }],
              pts: [{ p: [0, 0], t: 'P', lo: [-14, 6] }, { p: [4, 2], t: 'Q' }]
            },
            inputs: [
              { label: 'Cara 1 · dua huruf', kind: 'txt', ans: ['PQ'] },
              { label: 'Cara 2 · huruf tunggal', kind: 'txt', ans: ['u'] }
            ],
            sol: ['Dua huruf: PQ (P ialah MULA, Q ialah AKHIR).', 'Huruf tunggal: u.']
          },
          {
            n: 'Q2', title: 'Label rajah',
            stem: 'Tandakan titik <b>MULA</b> dan <b>AKHIR</b> pada anak panah, kemudian tulis vektornya.',
            diag: {
              x0: -1, x1: 7, y0: -1, y1: 5, cell: 32, alt: 'Anak panah dari K ke L',
              vecs: [{ a: [1, 1], b: [5, 3], c: 'r' }],
              pts: [{ p: [1, 1], t: 'K', lo: [-14, 6] }, { p: [5, 3], t: 'L' }]
            },
            inputs: [
              { label: 'MULA:', kind: 'txt', ans: ['K'] },
              { label: 'AKHIR:', kind: 'txt', ans: ['L'] },
              { label: 'vektor:', kind: 'txt', ans: ['KL'] }
            ],
            sol: ['Ekor anak panah (tempat bermula) ialah K = MULA.', 'Kepala anak panah (hujung) ialah L = AKHIR.', 'Vektor = KL.']
          },
          {
            n: 'Q3', title: 'Pilih anak panah',
            stem: 'Vektor PQ bermula di P dan berakhir di Q. Anak panah yang manakah menunjukkan PQ?',
            inputs: [
              { label: 'Jawapan', kind: 'sel', opts: ['(A) P → Q, kepala di Q', '(B) Q → P, kepala di P'], ans: 0 }
            ],
            sol: ['Kepala anak panah mesti di AKHIR (Q). Jadi (A).']
          },
          {
            n: 'Q4', title: 'Kira langkah',
            stem: 'Setiap petak = 1 unit. Vektor CD: kira langkah melintang dan menegak, kemudian cari |CD|.',
            diag: {
              x0: -1, x1: 4, y0: -1, y1: 5, cell: 32, alt: 'Vektor CD',
              vecs: [{ a: [0, 0], b: [3, 4], c: 'r', lab: 'D', lo: [-10, -8] }],
              pts: [{ p: [0, 0], t: 'C', lo: [-14, 6] }]
            },
            inputs: [
              { label: 'melintang (x) =', kind: 'num', ans: 3, unit: 'unit' },
              { label: 'menegak (y) =', kind: 'num', ans: 4, unit: 'unit' },
              { label: '|CD| =', kind: 'num', ans: 5, unit: 'unit' }
            ],
            sol: ['Kira petak ke kanan: 3. Kira petak ke atas: 4.', '|CD| = √(3² + 4²) = √25 = 5 unit.']
          },
          {
            n: 'Q5', title: 'Kira satu langkah',
            stem: 'Kira satu langkah: √(9² + 40²) = ?',
            inputs: [{ label: 'Jawapan =', kind: 'num', ans: 41 }],
            sol: ['√(81 + 1 600) = √1 681 = 41.']
          }
        ]
      },
      t2: {
        skill: 'cari magnitud dengan langkah',
        help: 'Lihat Contoh 1 dan Nota.',
        qs: [
          {
            n: 'Q6', title: 'Isi langkah',
            stem: 'Vektor EF: 5 unit ke kanan dan 2 unit ke atas. Isi langkah berikut.',
            diag: {
              x0: -1, x1: 6, y0: -1, y1: 3, cell: 36, alt: 'Vektor EF, 5 kanan 2 atas',
              vecs: [{ a: [0, 0], b: [5, 2], c: 'r', lab: 'EF', lo: [-12, -10] }],
              pts: [{ p: [0, 0], t: 'E', lo: [-12, 6] }, { p: [5, 2], t: 'F' }]
            },
            hint: 'x ialah langkah melintang. y ialah langkah menegak. Kemudian guna √(x² + y²).',
            inputs: [
              { label: 'x =', kind: 'num', ans: 5 },
              { label: 'y =', kind: 'num', ans: 2 },
              { label: '|EF| = √(5² + 2²) =', kind: 'num', ans: 5.39, unit: 'unit', tol: 0.01 }
            ],
            sol: ['x = 5 dan y = 2.', '|EF| = √(25 + 4) = √29 ≈ 5.39 unit.']
          },
          {
            n: 'Q7', title: 'Ukur dan kira',
            stem: 'Kereta api bergerak 12 km ke timur. Skala 1 cm : 3 km. Berapa cm panjang lukisan? Ke mana arah lukisan?',
            inputs: [
              { label: 'Panjang = 12 ÷ 3 =', kind: 'num', ans: 4, unit: 'cm' },
              { label: 'Arah lukisan:', kind: 'txt', ans: ['kanan', 'ke kanan'] }
            ],
            sol: ['12 ÷ 3 = 4 cm.', 'Timur ditunjukkan ke kanan.']
          },
          {
            n: 'Q8', title: 'Lengkapkan jadual',
            stem: 'Vektor GH: 3 unit ke kanan dan 4 unit ke bawah. Lengkapkan jadual.',
            diag: {
              x0: -1, x1: 5, y0: -5, y1: 5, cell: 30, alt: 'Vektor GH',
              vecs: [{ a: [0, 4], b: [3, 0], c: 'r', lab: 'H', lo: [8, 4] }],
              pts: [{ p: [0, 4], t: 'G', lo: [-14, -6] }]
            },
            inputs: [
              { label: 'x =', kind: 'num', ans: 3 },
              { label: 'y =', kind: 'num', ans: -4 },
              { label: 'x² + y² =', kind: 'num', ans: 25 },
              { label: '|GH| =', kind: 'num', ans: 5, unit: 'unit' }
            ],
            sol: ['Ke kanan 3 → x = 3. Ke bawah 4 → y = −4.', 'x² + y² = 9 + 16 = 25.', '|GH| = √25 = 5 unit.']
          }
        ]
      },
      t3: {
        skill: 'kira magnitud sendiri',
        help: 'Lihat Contoh 2.',
        qs: [
          {
            n: 'Q9', title: 'Kira sendiri',
            stem: 'Vektor KL: 5 unit ke kanan dan 12 unit ke bawah. Cari |KL|.',
            hint: 'Untuk y bawah, nilai y ialah −12. Kuasa dua negatif menjadi positif.',
            inputs: [{ label: '|KL| =', kind: 'num', ans: 13, unit: 'unit' }],
            sol: ['x = 5, y = −12.', '|KL| = √(5² + (−12)²) = √(25 + 144) = √169 = 13 unit.']
          },
          {
            n: 'Q10', title: 'Dron',
            stem: 'Dron terbang 7 m ke kanan dan 24 m ke atas dari titik mula. Berapa jauh dari titik mula?',
            diag: {
              x0: -1, x1: 8, y0: -1, y1: 25, cell: 14, alt: 'Dron 7 m kanan dan 24 m atas',
              vecs: [{ a: [0, 0], b: [7, 24], c: 'r', lab: '?', lo: [-18, 0] }],
              pts: [{ p: [0, 0], t: 'MULA', lo: [-6, -6] }]
            },
            inputs: [{ label: 'Jarak =', kind: 'num', ans: 25, unit: 'm' }],
            sol: ['√(7² + 24²) = √(49 + 576) = √625 = 25 m.']
          },
          {
            n: 'Q11', title: 'Ukur dan kira',
            stem: 'Angin 40 km/j ke barat. Skala 1 cm : 10 km/j. Berapa cm panjang anak panah?',
            hint: 'Panjang lukisan = nilai ÷ skala.',
            inputs: [{ label: 'Panjang =', kind: 'num', ans: 4, unit: 'cm' }],
            sol: ['40 ÷ 10 = 4 cm.', 'Lukis anak panah 4 cm ke barat (ke kiri pada lukisan).']
          }
        ]
      },
      t4: {
        skill: 'cari kesilapan dan banding magnitud',
        help: 'Lihat Hati-hati! dalam Nota.',
        qs: [
          {
            n: 'Q12', title: 'Cari kesilapan',
            stem: 'PQ: 6 unit ke kanan dan 8 unit ke atas. Amir kira |PQ| = 6 + 8 = 14. Apa yang salah? Betulkan.',
            inputs: [{ label: '|PQ| yang betul =', kind: 'num', ans: 10, unit: 'unit' }],
            sol: [
              'Salah: Amir menambah 6 + 8. Magnitud ialah panjang garis lurus, bukan jumlah langkah.',
              'Betul: |PQ| = √(6² + 8²) = √100 = 10 unit.'
            ]
          },
          {
            n: 'Q13', title: 'Siasatan mini',
            stem: '<b>u</b>: 5 → 5 ↑ dan <b>v</b>: 7 → 1 ↑. (a) Mana lebih panjang? (b) Adakah u = v? Terangkan.',
            inputs: [
              { label: '(a) Panjang', kind: 'sel', opts: ['u lebih panjang', 'v lebih panjang', 'sama panjang'], ans: 2 },
              { label: '(b) u = v?', kind: 'sel', opts: ['Ya', 'Tidak'], ans: 1 }
            ],
            sol: [
              '|u| = √(5² + 5²) = √50 ≈ 7.07 unit.',
              '|v| = √(7² + 1²) = √50 ≈ 7.07 unit. Panjang sama.',
              'Arah berbeza (u hampir 45°, v hampir 8°), jadi u ≠ v. Vektor sama mesti sama panjang DAN sama arah.'
            ]
          }
        ]
      }
    },
    quick: {
      help: 'SP1 salah: Nota (Ringkasan). SP2 salah: Contoh 2. SP3 sukar: Hati-hati! dalam Nota.',
      qs: [
        {
          title: 'Asas', stem: 'Vektor RS dinamakan s. Tulis RS dalam satu cara lain.',
          inputs: [{ label: 'Jawapan', kind: 'txt', ans: ['s'] }],
          sol: ['Huruf tunggal: s.']
        },
        {
          title: 'Aplikasi', stem: 'GPS: 9 petak ke kanan dan 12 petak ke atas. 1 petak = 100 m. Cari sesaran dalam meter.',
          inputs: [{ label: 'Sesaran =', kind: 'num', ans: 1500, tol: 1, unit: 'm' }],
          sol: ['√(9² + 12²) = √225 = 15 petak.', '15 × 100 = 1 500 m.']
        },
        {
          title: 'Terangkan', open: true,
          stem: 'Kenapa |a| bukan 3 + 4 untuk vektor a yang bergerak 3 ke kanan dan 4 ke atas?',
          model: 'Magnitud ialah panjang garis lurus. Menambah 3 + 4 = 7 bukan panjang garis lurus. Guna Pythagoras: √(3² + 4²) = 5.'
        }
      ]
    },
    mind: {
      formula: '|AB| = √(x² + y²)',
      example: 'A ke B: 4 melintang, 3 tegak',
      steps: '√(4² + 3²) = √25 = 5 unit'
    },
    mis: 'Pelajar sering terbalikkan huruf (AB dibaca sebagai B ke A), menambah x dan y bukannya guna Pythagoras, dan lupa unit skala. Suruh pelajar tanda titik MULA dengan bulatan hitam dan lukis segi tiga putus-putus di bawah setiap vektor grid. Untuk Q13, terima “sama panjang tetapi arah lain, jadi bukan vektor sama”.'
  });
})();
