/* 5.3.3 Penolakan Vektor (Vector Subtraction)
   Susunan halaman mengikut Buku Kerja Unit 5, m.s. 39–43. Tema komik: Fantasi. */
(function () {
  window.VECTOR_UNITS = window.VECTOR_UNITS || [];
  window.VECTOR_UNITS.push({
    code: '5.3.3',
    short: 'Penolakan',
    title: 'Penolakan Vektor',
    en: 'Vector Subtraction',
    goal: 'Selepas bahagian ini, saya boleh menolak vektor, menulis AB = OB − OA, dan mencari magnitud AB.',
    recall: 'Tolak lajur: (x₁, y₁) − (x₂, y₂) = (x₁ − x₂, y₁ − y₂).<br><b>Contoh:</b> (5, 1) − (2, −3) = (3, 4).',
    ideas: [
      'Menolak vektor = menambah vektor negatif: a − b = a + (−b).',
      'AB ialah vektor dari A ke B: AB = OB − OA.',
      '−AB = BA: vektor terbalik.',
      'Magnitud AB dicari selepas tolak lajur.'
    ],
    visual: [
      {
        title: 'AB = OB − OA',
        diag: {
          x0: -1, x1: 7, y0: -1, y1: 5, cell: 30, alt: 'O, A, B: AB = OB − OA',
          vecs: [
            { a: [0, 0], b: [2, 1], c: 'b', lab: 'OA', lo: [-10, -6] },
            { a: [0, 0], b: [6, 4], c: 'k', lab: 'OB', lo: [12, 10] },
            { a: [2, 1], b: [6, 4], c: 'r', lab: 'AB', lo: [10, 14] }
          ]
        },
        text: 'Dari O: OA lalu AB sampai B. Jadi OB = OA + AB, dan AB = OB − OA.'
      },
      {
        title: 'Tolak dengan lajur',
        html: '<table class="mini"><tr><th></th><th>x</th><th>y</th></tr>' +
          '<tr><td>OB</td><td>6</td><td>4</td></tr>' +
          '<tr><td>− OA</td><td>− 2</td><td>− 1</td></tr>' +
          '<tr><td><b>AB</b></td><td><b>4</b></td><td><b>3</b></td></tr></table>'
      }
    ],
    formulas: [
      { expr: 'AB = OB − OA', sym: 'vektor dari A ke B' },
      { expr: 'a − b = a + (−b)', sym: 'tolak = tambah yang negatif' },
      { expr: '−AB = BA', sym: 'arah terbalik' },
      { expr: '|AB| = √((x₂ − x₁)² + (y₂ − y₁)²)', sym: 'jarak antara A dan B' }
    ],
    whenToUse: [
      'Mencari vektor dari satu titik ke titik lain.',
      'Mencari beza dua kedudukan.',
      'Menulis vektor dalam sebutan dua vektor lain.'
    ],
    careful: [
      { head: 'Susunan penting', wrong: 'AB = OA − OB', right: 'AB = OB − OA (kepala tolak ekor)' },
      { head: 'Tolak setiap komponen', wrong: '(6, 4) − (2, 1) = (4, 4)', right: '(6, 4) − (2, 1) = (4, 3)' }
    ],
    recap: [
      '<b>AB = OB − OA</b>: titik akhir tolak titik mula.',
      '<b>a − b = a + (−b)</b>.',
      '<b>−AB = BA</b>.',
      'Magnitud: <b>√(x² + y²)</b> selepas tolak.'
    ],
    comic: {
      theme: 'Fantasi',
      title: 'Jampi Terbalik Tok Arah',
      panels: [
        { scene: 'Tok Arah membaca gulungan ajaib di hutan.', say: [['Tok Arah', 'Jampi ini: AB = OA − OB. Mantap!'], ['Putri', 'Tunggu... nampak macam terbalik.']] },
        { scene: 'Putri lukis anak panah di tanah.', say: [['Putri', 'Dari mula ke akhir. AB ialah OB tolak OA.']], note: 'AB = OB − OA' },
        { scene: 'Jampi terbalik jadi betul.', say: [['Tok Arah', 'Ah, betul! Sekarang AB sampai ke B.']], note: 'AB = OB − OA ✓' },
        { scene: 'Tok Arah ketawa.', say: [['Putri', 'Jampi terbalik tak sihir apa-apa.']] }
      ],
      takeaway: 'AB = OB − OA: tolak titik mula daripada titik akhir.'
    },
    examples: [
      {
        title: 'Cari AB dari OA dan OB',
        tag: 'Asas · dibimbing penuh',
        stem: 'OA = (2, 1) dan OB = (6, 4). Cari AB dan |AB|.',
        diag: {
          x0: -1, x1: 7, y0: -1, y1: 5, cell: 30, alt: 'A(2,1) ke B(6,4)',
          vecs: [{ a: [2, 1], b: [6, 4], c: 'r', lab: 'AB', lo: [10, 14] }],
          texts: [{ p: [2.1, 1.4], t: 'A' }, { p: [6.1, 4.4], t: 'B' }]
        },
        steps: [
          ['AB = OB − OA = (6, 4) − (2, 1)', 'kepala tolak ekor'],
          ['= (6 − 2, 4 − 1) = (4, 3)', 'tolak x dengan x, y dengan y'],
          ['|AB| = √(16 + 9) = 5', 'panjang AB']
        ],
        answer: 'AB = (4, 3) · |AB| = 5 unit',
        reason: 'Titik akhir B tolak titik mula A ✓'
      },
      {
        title: 'Jarak dua titik di peta',
        tag: 'Situasi harian · peta',
        stem: 'Rumah A(2, 7) dan kedai B(6, 1). Vektor dari rumah ke kedai ialah AB. Cari AB dan jarak.',
        diag: {
          x0: -1, x1: 7, y0: -1, y1: 8, cell: 26, alt: 'A(2,7) ke B(6,1)',
          vecs: [{ a: [2, 7], b: [6, 1], c: 'd', lab: 'AB', lo: [-14, 8] }],
          texts: [{ p: [2.1, 7.4], t: 'A' }, { p: [6.1, 1.4], t: 'B' }]
        },
        rows: [
          ['Diberi', 'A(2, 7), B(6, 1)'],
          ['Cari', 'AB dan jarak'],
          ['Kaedah', 'AB = OB − OA, kemudian magnitud']
        ],
        steps: [
          ['AB = (6 − 2, 1 − 7)', 'tolak lajur'],
          ['= (4, −6)', 'turun 6 unit'],
          ['|AB| = √(16 + 36) = √52 ≈ 7.21', 'jarak']
        ],
        answer: 'AB = (4, −6) · jarak ≈ 7.21 unit',
        check: 'Y negatif: turun. X positif: kanan ✓',
        reason: 'Tolak titik mula dari titik akhir ✓'
      },
      {
        title: 'Lengkapkan',
        tag: 'Jambatan · lengkapkan sendiri',
        stem: 'a = (2, −1) dan a + b = (7, 3). Cari b.',
        fill: [
          { label: 'Langkah 1 · b = (7 − 2, 3 − (−1)) = (', kind: 'txt', ans: ['5,4', '5, 4'] },
          { label: 'Langkah 2 · Tambah atau tolak? Untuk cari b, kita', kind: 'sel', opts: ['tambah a', 'tolak a'], ans: 1 }
        ],
        hint: 'Tolak a daripada a + b untuk dapat b.',
        fillSol: [
          'b = (a + b) − a = (7, 3) − (2, −1).',
          '= (7 − 2, 3 − (−1)) = (5, 4).',
          'Jawapan: b = (5, 4).'
        ]
      }
    ],
    stages: {
      t1: {
        skill: 'kenal tanda dan susunan',
        help: 'Lihat Nota dan Contoh 1.',
        qs: [
          {
            n: 'Q1', title: 'Tolak vektor selari',
            stem: 'Kira 7a − 3a.',
            inputs: [{ label: '=', kind: 'txt', ans: ['4a'] }],
            sol: ['7a − 3a = 4a.']
          },
          {
            n: 'Q2', title: 'Terbalik',
            stem: 'Tulis −BA dalam bentuk satu vektor.',
            inputs: [{ label: '−BA =', kind: 'txt', ans: ['AB'] }],
            sol: ['BA berarah terbalik dari AB. Maka −BA = AB.']
          },
          {
            n: 'Q3', title: 'Betul atau salah',
            stem: 'Adakah AB = OB − OA?',
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['Ya', 'Tidak'], ans: 0 }],
            sol: ['Ya. Titik akhir tolak titik mula.']
          },
          {
            n: 'Q4', title: 'Isi tempat kosong',
            stem: 'AB = OB + ? . Isi dengan vektor yang sesuai.',
            inputs: [{ label: '? =', kind: 'txt', ans: ['-OA', '−OA'],
              mis: [{ ans: 'OA', hint: 'OB − OA = OB + (−OA). Tanda negatif pada OA wajib ada.' }] }],
            sol: ['OB − OA = OB + (−OA). Jadi ? = −OA.']
          },
          {
            n: 'Q5', title: 'Sifar',
            stem: 'Kira 2a − 2a.',
            inputs: [{ label: '=', kind: 'txt', ans: ['0'] }],
            sol: ['Dua vektor sama dan bertentangan: hasilnya 0.']
          }
        ]
      },
      t2: {
        skill: 'tolak lajur',
        help: 'Lihat Contoh 1 dan Nota.',
        qs: [
          {
            n: 'Q6', title: 'Tolak lajur',
            stem: 'OB = (6, 4) dan OA = (2, 1). Cari AB.',
            hint: 'AB = OB − OA.',
            inputs: [{ label: 'AB = (', kind: 'txt', ans: ['4,3', '4, 3'],
              mis: [{ ans: '-4,-3', hint: 'Susunan terbalik. AB = OB − OA (titik akhir tolak titik mula), bukan OA − OB.' }] }],
            sol: ['(6 − 2, 4 − 1) = (4, 3).']
          },
          {
            n: 'Q7', title: 'Dengan negatif',
            stem: 'OB = (1, 5) dan OA = (−2, 3). Cari AB.',
            inputs: [{ label: 'AB = (', kind: 'txt', ans: ['3,2', '3, 2'] }],
            sol: ['(1 − (−2), 5 − 3) = (3, 2).']
          },
          {
            n: 'Q8', title: 'Cari vektor',
            stem: '(5, 1) − (2, −3) = ?',
            inputs: [{ label: '=', kind: 'txt', ans: ['3,4', '3, 4'] }],
            sol: ['(5 − 2, 1 − (−3)) = (3, 4).']
          }
        ]
      },
      t3: {
        skill: 'bina dan semak',
        help: 'Lihat Contoh 2 dan Nota.',
        qs: [
          {
            n: 'Q9', title: 'Panjang AB',
            stem: 'A(2, 7) dan B(6, 1). Cari |AB| dalam 2 titik perpuluhan.',
            hint: 'Dari Contoh 2, AB = (4, −6).',
            inputs: [{ label: '|AB| ≈', kind: 'num', ans: 7.21, unit: 'unit' }],
            sol: ['√(16 + 36) = √52 ≈ 7.21.']
          },
          {
            n: 'Q10', title: 'Semak kerja Amir',
            stem: 'Amir mengira (6, −2) − (−1, 3) = (5, −5). Betul atau salah? Jika salah, beri jawapan betul.',
            inputs: [
              { label: 'Jawapan', kind: 'sel', opts: ['Betul', 'Salah'], ans: 1 },
              { label: 'Betul =', kind: 'txt', ans: ['7,-5', '7, -5'] }
            ],
            sol: ['Amir tolak x salah: 6 − (−1) ialah 6 + 1 = 7, bukan 5.', 'Betul: (6 − (−1), −2 − 3) = (7, −5). Y Amir betul, x salah.']
          },
          {
            n: 'Q11', title: 'Terangkan',
            stem: 'Terangkan mengapa OB = OA + AB.',
            open: true,
            model: 'Dari O, pergi ke A dahulu, kemudian dari A ke B. Ini sama seperti terus dari O ke B.'
          }
        ]
      },
      t4: {
        skill: 'gabung dan kerja ke belakang',
        help: 'Lihat Nota dan Contoh 3.',
        qs: [
          {
            n: 'Q12', title: 'Cari OB',
            stem: 'OA = (1, 3) dan AB = (3, 4). Cari OB.',
            hint: 'OB = OA + AB.',
            inputs: [{ label: 'OB = (', kind: 'txt', ans: ['4,7', '4, 7'] }],
            sol: ['(1 + 3, 3 + 4) = (4, 7).']
          },
          {
            n: 'Q13', title: 'Trapezium ABCD',
            stem: 'AB = 2y, BC = 3x, AD = 5x. Tulis DB dan AC dalam sebutan x dan y.',
            hint: 'DB = DA + AB. AC = AB + BC.',
            inputs: [
              { label: 'DB =', kind: 'txt', ans: ['-5x+2y', '−5x+2y'] },
              { label: 'AC =', kind: 'txt', ans: ['3x+2y', '2y+3x'] }
            ],
            sol: ['DA = −AD = −5x, jadi DB = −5x + 2y.', 'AC = AB + BC = 2y + 3x.']
          }
        ]
      }
    },
    quick: {
      help: 'SP1 salah: Nota (tolak lajur). SP2 salah: Contoh 1. SP3 sukar: Komik dan Contoh 3.',
      qs: [
        {
          title: 'Asas', stem: 'Kira (5, 8) − (1, 2).',
          inputs: [{ label: '=', kind: 'txt', ans: ['4,6', '4, 6'] }],
          sol: ['(5 − 1, 8 − 2) = (4, 6).']
        },
        {
          title: 'Aplikasi', stem: 'a = (4, −1) dan b = (1, 3). Cari |a − b|.',
          inputs: [{ label: '|a − b| =', kind: 'num', ans: 5, unit: 'unit' }],
          sol: ['a − b = (3, −4). √(9 + 16) = 5.']
        },
        {
          title: 'Terangkan', open: true,
          stem: 'Mengapa −AB = BA?',
          model: 'AB pergi dari A ke B. BA pergi dari B ke A, iaitu arah terbalik dengan panjang yang sama.'
        }
      ]
    },
    mind: {
      formula: 'AB = OB − OA',
      example: 'OA = (2, 1), OB = (6, 4)',
      steps: 'AB = (4, 3) · |AB| = 5'
    },
    mis: 'Pelajar menolak dalam susunan terbalik (OA − OB) atau tolak hanya satu komponen. Cara membantu: tulis titik akhir di atas, titik mula di bawah, dan tolak lajur secara berpasangan: x dengan x, y dengan y.'
  });
})();
