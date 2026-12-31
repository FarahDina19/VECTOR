/* 5.3.1 Hukum Segi Tiga (Triangle Law of Vector Addition)
   Susunan halaman mengikut Buku Kerja Unit 5, m.s. 29–33. Tema komik: Kehidupan Harian. */
(function () {
  window.VECTOR_UNITS = window.VECTOR_UNITS || [];
  window.VECTOR_UNITS.push({
    code: '5.3.1',
    short: 'Hukum Segi Tiga',
    title: 'Hukum Segi Tiga',
    en: 'Triangle Law',
    goal: 'Selepas bahagian ini, saya boleh menambah dua vektor dengan hukum segi tiga dan mengira hasil tambah dalam bentuk lajur.',
    recall: 'Tambah lajur: (x₁, y₁) + (x₂, y₂) = (x₁ + x₂, y₁ + y₂).<br><b>Contoh:</b> (2, 1) + (3, 4) = (5, 5).',
    ideas: [
      'Letak ekor vektor kedua di kepala vektor pertama (hujung ke hujung).',
      'Hasil tambah ialah vektor dari ekor pertama ke kepala kedua.',
      'Urutan penambahan tidak mengubah hasil: a + b = b + a.',
      'Vektor ke arah bertentangan ditolak: AB + BA = 0.'
    ],
    visual: [
      {
        title: 'Hukum segi tiga: a kemudian b',
        diag: {
          x0: -1, x1: 7, y0: -1, y1: 5, cell: 30, alt: 'a=(4,1), b=(2,3), a+b=(6,4)',
          vecs: [
            { a: [0, 0], b: [4, 1], c: 'b', lab: 'a', lo: [-4, -10] },
            { a: [4, 1], b: [6, 4], c: 'r', lab: 'b', lo: [14, 0] },
            { a: [0, 0], b: [6, 4], c: 'g', lab: 'a + b', lo: [-16, -10] }
          ]
        },
        text: 'Lukis a. Dari kepala a, lukis b. Hasil tambah ialah vektor dari ekor a ke kepala b.'
      },
      {
        title: 'Lajur: tambah x dengan x, y dengan y',
        html: '<table class="mini"><tr><th></th><th>x</th><th>y</th></tr>' +
          '<tr><td>a</td><td>4</td><td>1</td></tr>' +
          '<tr><td>b</td><td>2</td><td>3</td></tr>' +
          '<tr><td><b>a + b</b></td><td><b>6</b></td><td><b>4</b></td></tr></table>'
      }
    ],
    formulas: [
      { expr: 'a + b = (a₁ + b₁, a₂ + b₂)', sym: 'tambah x dengan x dan y dengan y' },
      { expr: 'AB + BC = AC', sym: 'hukum segi tiga: ekor ke kepala' },
      { expr: 'a + b = b + a', sym: 'urutan tidak penting' },
      { expr: 'AB + BA = 0', sym: 'vektor sifar (sifar)' }
    ],
    whenToUse: [
      'Dua langkah berturut-turut dalam arah berbeza.',
      'Mencari sesaran akhir selepas dua perjalanan.',
      'Menambah dua vektor yang diberi dalam lajur.'
    ],
    careful: [
      { head: 'Hasil ialah jarak, bukan jumlah langkah', wrong: '3 km timur + 4 km utara = 7 km', right: '(3, 4), sesaran = 5 km' },
      { head: 'Sambung kepala ke ekor', wrong: 'Lukis dari kepala ke kepala', right: 'Lukis ekor vektor kedua di kepala vektor pertama' }
    ],
    recap: [
      '<b>a + b</b>: sambung kepala ke ekor.',
      'Hasil dari <b>ekor pertama</b> ke <b>kepala kedua</b>.',
      '<b>a + b = b + a</b>.',
      '<b>AB + BA = 0</b>.'
    ],
    comic: {
      theme: 'Kehidupan Harian',
      title: 'Ke Kedai Mamak',
      panels: [
        { scene: 'Zul berjalan dari rumah ke kedai mamak.', say: [['Zul', 'Saya jalan 3 km ke timur, lepas tu 4 km ke utara.'], ['Ayu', 'Jadi jauh mana dari rumah?']] },
        { scene: 'Ayu lukis anak panah di pasir.', say: [['Ayu', 'Jangan tambah 3 + 4. Sambung kepala ke ekor!']], note: 'Lukis 3 ke timur, kemudian 4 ke utara' },
        { scene: 'Hasil tambah ialah garis lurus dari rumah ke kedai.', say: [['Zul', 'Oh! (3, 4), jaraknya √(9 + 16) = 5 km!']], note: 'Sesaran = 5 km' },
        { scene: 'Zul tersenyum.', say: [['Ayu', 'Betul. Sesaran bukan jumlah langkah.']] }
      ],
      takeaway: 'Hasil tambah dua sesaran ialah sesaran tunggal dari titik mula ke titik akhir.'
    },
    examples: [
      {
        title: 'Tambah dua vektor',
        tag: 'Asas · dibimbing penuh',
        stem: 'a = (4, 1) dan b = (2, 3). Cari a + b dan tunjukkan kedua-dua susunan memberi hasil yang sama.',
        diag: {
          x0: -1, x1: 7, y0: -1, y1: 5, cell: 30, alt: 'a dan b dalam segi tiga',
          vecs: [{ a: [0, 0], b: [4, 1], c: 'b', lab: 'a', lo: [-4, -10] }, { a: [4, 1], b: [6, 4], c: 'r', lab: 'b', lo: [6, -8] }]
        },
        steps: [
          ['a + b = (4 + 2, 1 + 3)', 'tambah x dengan x, y dengan y'],
          ['= (6, 4)', 'hasil tambah'],
          ['b + a = (2 + 4, 3 + 1) = (6, 4)', 'susunan berbeza, hasil sama']
        ],
        answer: 'a + b = (6, 4) = b + a',
        reason: 'Tambah ialah pertukaran: a + b = b + a ✓'
      },
      {
        title: 'Teksi Zul',
        tag: 'Situasi harian · peta',
        stem: 'Zul bergerak 3 km ke timur, kemudian 4 km ke utara. Cari sesaran Zul dari titik mula.',
        diag: {
          x0: -1, x1: 6, y0: -1, y1: 5, cell: 40, alt: '3 km timur dan 4 km utara',
          vecs: [{ a: [0, 0], b: [3, 0], c: 'b', lab: '3 km timur', lo: [-40, -10] }, { a: [3, 0], b: [3, 4], c: 'r', lab: '4 km utara', lo: [10, -6] }, { a: [0, 0], b: [3, 4], c: 'g', lab: 'sesaran', lo: [-38, -4] }]
        },
        rows: [
          ['Diberi', 'a = (3, 0), b = (0, 4)'],
          ['Cari', 'sesaran = a + b, dan jarak'],
          ['Kaedah', 'tambah lajur, kemudian √(x² + y²)']
        ],
        steps: [
          ['a + b = (3 + 0, 0 + 4) = (3, 4)', 'sesaran'],
          ['|(3, 4)| = √(9 + 16) = 5', 'jarak dari rumah']
        ],
        answer: 'Sesaran = (3, 4) · jarak = 5 km',
        check: 'Jarak tidak melebihi 3 + 4 = 7 km ✓',
        reason: 'Sesaran lebih pendek daripada jumlah dua langkah ✓'
      },
      {
        title: 'Lengkapkan',
        tag: 'Jambatan · lengkapkan sendiri',
        stem: 'u = (1, −2) dan v = (3, 5). Cari u + v dan magnitudnya.',
        fill: [
          { label: 'Langkah 1 · u + v = (', kind: 'txt', ans: ['4,3', '4, 3'] },
          { label: 'Langkah 2 · |u + v| =', kind: 'num', ans: 5, unit: 'unit' }
        ],
        hint: 'Tambah x: 1 + 3. Tambah y: −2 + 5.',
        fillSol: [
          'u + v = (1 + 3, −2 + 5) = (4, 3).',
          '|u + v| = √(16 + 9) = √25 = 5.',
          'Jawapan: (4, 3) dan 5 unit.'
        ]
      }
    ],
    stages: {
      t1: {
        skill: 'kenal pasti kepala dan ekor',
        help: 'Lihat Nota dan Contoh 1.',
        qs: [
          {
            n: 'Q1', title: 'Padankan hujung',
            stem: 'Lengkapkan: AB + BC = ?',
            inputs: [{ label: 'AB + BC =', kind: 'txt', ans: ['AC'] }],
            sol: ['Kepala AB ialah B. Ekor BC ialah B. Jadi hasil ialah AC.']
          },
          {
            n: 'Q2', title: 'Arah berbeza',
            stem: 'Bergerak 3 ke kanan, kemudian 2 ke atas. Apakah hasil tambah dalam lajur?',
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['(3, 2)', '(2, 3)', '(5, 5)'], ans: 0 }],
            sol: ['x = 3 (kanan), y = 2 (atas): (3, 2).']
          },
          {
            n: 'Q3', title: 'Tulis −b',
            stem: 'b ialah 3 ke kanan dan 2 ke bawah. Tulis −b sebagai lajur.',
            inputs: [{ label: '−b =', kind: 'txt', ans: ['(-3,2)', '-3,2'],
              mis: [{ ans: '3,-2', hint: 'Tulis −b bermaksud tukar KEDUA-DUA tanda: b = (3, −2), jadi −b = (−3, 2).' }] }],
            sol: ['−b mengubah arah: 3 ke kiri dan 2 ke atas, jadi (−3, 2).']
          },
          {
            n: 'Q4', title: 'Tolak arah',
            stem: 'AB ialah 6 unit ke kanan. BA ialah ke kiri dengan panjang sama. Cari AB + BA.',
            inputs: [{ label: 'AB + BA =', kind: 'txt', ans: ['0'] }],
            sol: ['Kedua-dua vektor saling membatalkan. Hasilnya vektor sifar, 0.']
          },
          {
            n: 'Q5', title: 'Sifar',
            stem: 'Mana satu betul? PQ + QP = ?',
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['PQ', '2PQ', '0'], ans: 2 }],
            sol: ['QP = −PQ. Jadi PQ + QP = 0.']
          }
        ]
      },
      t2: {
        skill: 'tambah lajur dengan hukum segi tiga',
        help: 'Lihat Contoh 1 dan Nota.',
        qs: [
          {
            n: 'Q6', title: 'Tambah dua lajur',
            stem: 'u = (2, 1) dan v = (3, 4). Cari u + v.',
            hint: 'Tambah x dengan x dan y dengan y.',
            inputs: [{ label: 'u + v = (', kind: 'txt', ans: ['5,5', '5, 5'] }],
            sol: ['(2 + 3, 1 + 4) = (5, 5).']
          },
          {
            n: 'Q7', title: 'Pendaki',
            stem: 'Pendaki bergerak (5, 12) dari kem. Berapa jauh dari kem dalam km? Gunakan magnitud.',
            inputs: [{ label: 'Jarak =', kind: 'num', ans: 13, unit: 'km' }],
            sol: ['√(25 + 144) = √169 = 13 km.']
          },
          {
            n: 'Q8', title: 'Susunan',
            stem: 'a = (1, 3), b = (4, −2). Adakah a + b = b + a?',
            inputs: [
              { label: 'a + b =', kind: 'txt', ans: ['5,1', '5, 1'] },
              { label: 'a + b = b + a?', kind: 'sel', opts: ['Ya', 'Tidak'], ans: 0 }
            ],
            sol: ['a + b = (5, 1). Susunan tidak mengubah hasil: Ya.']
          }
        ]
      },
      t3: {
        skill: 'pilih dan terangkan',
        help: 'Lihat Contoh 2 dan Nota.',
        qs: [
          {
            n: 'Q9', title: 'Dua langkah',
            stem: 'Bergerak 6 km ke timur, kemudian 8 km ke utara. Cari sesaran dalam km.',
            inputs: [{ label: 'Sesaran =', kind: 'num', ans: 10, unit: 'km' }],
            sol: ['(6, 8). √(36 + 64) = √100 = 10 km.']
          },
          {
            n: 'Q10', title: 'Semak kesilapan',
            stem: 'Amir berkata PQ + RQ = PR. Betul atau salah?',
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['Betul', 'Salah'], ans: 1 }],
            sol: ['Salah. Sepatutnya PQ + QR = PR (ekor bertemu kepala di Q).']
          },
          {
            n: 'Q11', title: 'Terangkan',
            stem: 'Terangkan mengapa a + b = b + a dalam kata-kata anda sendiri.',
            open: true,
            model: 'Sesaran dua langkah tidak bergantung pada susunan. Kedua-dua laluan membawa ke titik akhir yang sama.'
          }
        ]
      },
      t4: {
        skill: 'kerja ke belakang dan bandingkan laluan',
        help: 'Lihat Nota dan Contoh 3.',
        qs: [
          {
            n: 'Q12', title: 'Hasil tambah',
            stem: 'x = (2, −1) dan y = (4, 3). Cari PR jika PR = x + y.',
            hint: 'Tambah dahulu, kemudian tulis lajur.',
            inputs: [{ label: 'PR = (', kind: 'txt', ans: ['6,2', '6, 2'] }],
            sol: ['(2 + 4, −1 + 3) = (6, 2).']
          },
          {
            n: 'Q13', title: 'Dua laluan',
            stem: 'Laluan 1: a kemudian b. Laluan 2: b kemudian a. Adakah sesaran sama?',
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['Sama', 'Tidak sama'], ans: 0 }],
            sol: ['Kedua-dua laluan berakhir di titik sama, jadi sesaran sama.']
          }
        ]
      }
    },
    quick: {
      help: 'SP1 salah: Nota (tambah lajur). SP2 salah: Contoh 1. SP3 sukar: Komik dan Contoh 2.',
      qs: [
        {
          title: 'Asas', stem: 'Cari (2, 3) + (1, −1).',
          inputs: [{ label: '=', kind: 'txt', ans: ['3,2', '3, 2'] }],
          sol: ['(2 + 1, 3 − 1) = (3, 2).']
        },
        {
          title: 'Aplikasi', stem: 'Cari (−1, 2) + (3, −6).',
          inputs: [{ label: '=', kind: 'txt', ans: ['2,-4', '2, -4'] }],
          sol: ['(−1 + 3, 2 − 6) = (2, −4).']
        },
        {
          title: 'Terangkan', open: true,
          stem: 'Mengapa sesaran dua langkah tidak sama dengan jumlah langkah?',
          model: 'Sesaran ialah jarak lurus dari titik mula ke titik akhir. Langkah yang berlainan arah saling membatalkan sebahagian.'
        }
      ]
    },
    mind: {
      formula: 'a + b = (a₁ + b₁, a₂ + b₂)',
      example: '(4, 1) + (2, 3)',
      steps: '(6, 4) · |(6, 4)| = √52'
    },
    mis: 'Pelajar menjumlahkan panjang langkah (3 + 4 = 7) dan lupa arah. Cara membantu: lukis dahulu anak panah pertama, kemudian sambung anak panah kedua dari kepalanya. Tanya: "Dari mana ke mana?"'
  });
})();
