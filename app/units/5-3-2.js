/* 5.3.2 Hukum Segi Empat Selari (Parallelogram Law of Vector Addition)
   Susunan halaman mengikut Buku Kerja Unit 5, m.s. 34–38. Tema komik: Sukan. */
(function () {
  window.VECTOR_UNITS = window.VECTOR_UNITS || [];
  window.VECTOR_UNITS.push({
    code: '5.3.2',
    short: 'Segi Empat Selari',
    title: 'Hukum Segi Empat Selari',
    en: 'Parallelogram Law',
    goal: 'Selepas bahagian ini, saya boleh menambah dua vektor dari titik yang sama menggunakan hukum segi empat selari dan menggunakan sifat sisi selari.',
    recall: 'Sisi selari dalam segi empat selari sama panjang dan sama arah.<br><b>Contoh:</b> jika AB = a, maka DC = a.',
    ideas: [
      'Lukis a dan b dari titik yang sama.',
      'Lengkapkan segi empat selari. Pepenjuru dari titik itu ialah a + b.',
      'Sisi bertentangan selari dan sama: AB = DC.',
      'Titik tengah membahagi vektor separuh: ½c.'
    ],
    visual: [
      {
        title: 'Pepenjuru ialah a + b',
        diag: {
          x0: -1, x1: 5, y0: -1, y1: 4, cell: 40, alt: 'Segi empat selari dengan pepenjuru a+b',
          vecs: [
            { a: [0, 0], b: [3, 0], c: 'b', lab: 'a', lo: [-2, -10] },
            { a: [0, 0], b: [1, 2], c: 'r', lab: 'b', lo: [-14, -4] },
            { a: [0, 0], b: [4, 2], c: 'g', lab: 'a + b', lo: [6, 12] }
          ],
          lines: [{ pts: [[3, 0], [4, 2]], dash: true, c: 'k' }, { pts: [[1, 2], [4, 2]], dash: true, c: 'k' }]
        },
        text: 'Lukis a dan b dari titik O. Lengkapkan segi empat selari. Pepenjuru dari O ialah a + b.'
      },
      {
        title: 'Sisi bertentangan sama',
        html: '<table class="mini"><tr><th>Sisi</th><th>Sama dengan</th></tr>' +
          '<tr><td>AB</td><td>DC</td></tr>' +
          '<tr><td>AD</td><td>BC</td></tr>' +
          '<tr><td>AC</td><td>AB + AD</td></tr></table>'
      }
    ],
    formulas: [
      { expr: 'AC = AB + AD', sym: 'pepenjuru dari A = jumlah dua sisi dari A' },
      { expr: 'AB = DC', sym: 'sisi bertentangan sama panjang dan arah' },
      { expr: 'OM = OA + ½AB', sym: 'M titik tengah AB' },
      { expr: 'AB + BC = AC', sym: 'hukum segi tiga (kepala ke ekor)' }
    ],
    whenToUse: [
      'Dua daya atau dua gerakan bermula dari titik yang sama.',
      'Mencari pepenjuru segi empat selari.',
      'Menentukan titik tengah atau kedudukan titik lain.'
    ],
    careful: [
      { head: 'Pepenjuru ialah jumlah, bukan beza', wrong: 'AC = AB − AD', right: 'AC = AB + AD' },
      { head: 'Sisi bertentangan arahnya sama', wrong: 'DC = −AB', right: 'DC = AB (sama arah)' }
    ],
    recap: [
      '<b>Pepenjuru</b> dari titik sepunya = <b>a + b</b>.',
      '<b>Sisi bertentangan</b> adalah sama: AB = DC.',
      '<b>Titik tengah</b> membahagi vektor kepada separuh.',
      'Gunakan <b>hukum segi tiga</b> untuk laluan kepala ke ekor.'
    ],
    comic: {
      theme: 'Sukan',
      title: 'Kayak Melintas Sungai',
      panels: [
        { scene: 'Kayak Rizal menghadapi arus sungai dari hulu.', say: [['Rizal', 'Dayung saya 12 ke kanan dan arus 9 ke atas. Ke mana saya pergi?'], ['Mei', 'Lukis dua anak panah dari titik yang sama.']] },
        { scene: 'Mei lengkapkan segi empat selari di atas air.', say: [['Mei', 'Pepenjuru dari titik kita ialah hasil tambah dua vektor!']], note: 'Pepenjuru = dayung + arus' },
        { scene: 'Rizal ukur panjang pepenjuru.', say: [['Rizal', 'Oh! (12, 9) jadi jaraknya 15. Terima kasih!']], note: '|(12, 9)| = 15' },
        { scene: 'Mei mengangguk.', say: [['Mei', 'Ingat: sisi bertentangan sama, pepenjuru = jumlah.']] }
      ],
      takeaway: 'Dalam segi empat selari, pepenjuru dari satu titik ialah jumlah dua sisi yang bermula dari titik itu.'
    },
    examples: [
      {
        title: 'Pepenjuru dari a dan b',
        tag: 'Asas · dibimbing penuh',
        stem: 'a = (3, 0) dan b = (0, 4) dilukis dari O. Lengkapkan segi empat selari. Cari pepenjuru dari O dan panjangnya.',
        diag: {
          x0: -1, x1: 4, y0: -1, y1: 5, cell: 40, alt: 'a dan b dengan pepenjuru',
          vecs: [{ a: [0, 0], b: [3, 0], c: 'b', lab: 'a', lo: [-2, -10] }, { a: [0, 0], b: [0, 4], c: 'r', lab: 'b', lo: [-14, -4] }, { a: [0, 0], b: [3, 4], c: 'g', lab: 'a + b', lo: [6, -8] }]
        },
        steps: [
          ['a + b = (3 + 0, 0 + 4) = (3, 4)', 'tambah lajur'],
          ['|(3, 4)| = √(9 + 16) = 5', 'panjang pepenjuru']
        ],
        answer: 'Pepenjuru = (3, 4) · panjang = 5 unit',
        reason: 'Pepenjuru dari O ialah a + b ✓'
      },
      {
        title: 'Bot menyeberang sungai',
        tag: 'Situasi harian · sukan',
        stem: 'Bot bergerak 9 unit ke utara. Arus sungai menolak bot 12 unit ke timur. Cari kelajuan sebenar bot.',
        diag: {
          x0: -1, x1: 13, y0: -1, y1: 10, cell: 22, alt: 'bot 9 utara, arus 12 timur',
          vecs: [{ a: [0, 0], b: [0, 9], c: 'b', lab: 'bot', lo: [-16, -2] }, { a: [0, 0], b: [12, 0], c: 'r', lab: 'arus', lo: [6, -8] }, { a: [0, 0], b: [12, 9], c: 'g', lab: 'sebenar', lo: [14, 10] }]
        },
        rows: [
          ['Diberi', 'bot (0, 9), arus (12, 0)'],
          ['Cari', 'kelajuan sebenar = magnitud hasil tambah'],
          ['Kaedah', 'tambah lajur, kemudian √(x² + y²)']
        ],
        steps: [
          ['(0, 9) + (12, 0) = (12, 9)', 'hasil tambah'],
          ['|(12, 9)| = √(144 + 81) = √225 = 15', 'kelajuan sebenar']
        ],
        answer: '15 km/j',
        check: 'Kelajuan tidak melebihi 9 + 12 = 21 ✓',
        reason: 'Dua arah tegak lurus: guna Pythagoras ✓'
      },
      {
        title: 'Lengkapkan',
        tag: 'Jambatan · lengkapkan sendiri',
        stem: 'OABC ialah segi empat selari. OA = a dan AB = c. M ialah titik tengah AB. Tulis OM dalam sebutan a dan c.',
        fill: [
          { label: 'Langkah 1 · OM = a + ? c, nilai ? =', kind: 'num', ans: 0.5 },
          { label: 'Langkah 2 · Jadi OM = a + ½c. Mengapa? M membahagi AB kepada', kind: 'txt', ans: ['dua', '2', 'separuh', 'dua sama'] }
        ],
        hint: 'M ialah titik tengah. Separuh daripada AB ialah ½c.',
        fillSol: [
          'OM = OA + AM = a + ½AB.',
          'AB = c, jadi AM = ½c.',
          'Jawapan: OM = a + ½c.'
        ]
      }
    ],
    stages: {
      t1: {
        skill: 'kenal sisi selari',
        help: 'Lihat Nota dan Contoh 1.',
        qs: [
          {
            n: 'Q1', title: 'Sisi bertentangan',
            stem: 'ABCD ialah segi empat selari. AB = a. Tulis DC.',
            inputs: [{ label: 'DC =', kind: 'txt', ans: ['a'] }],
            sol: ['Sisi bertentangan sama: DC = AB = a.']
          },
          {
            n: 'Q2', title: 'Sisi lain',
            stem: 'AD = b. Tulis BC.',
            inputs: [{ label: 'BC =', kind: 'txt', ans: ['b'] }],
            sol: ['BC = AD = b.']
          },
          {
            n: 'Q3', title: 'Pepenjuru',
            stem: 'Dengan AB = a dan AD = b, apakah AC?',
            inputs: [{ label: 'AC =', kind: 'txt', ans: ['a+b', 'b+a'] }],
            sol: ['AC = AB + AD = a + b.']
          },
          {
            n: 'Q4', title: 'Benar atau salah',
            stem: 'Dalam segi empat selari, AB dan DC sama arah dan sama panjang. Betul?',
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['Betul', 'Salah'], ans: 0 }],
            sol: ['Betul. Sisi bertentangan selari dan sama panjang.']
          },
          {
            n: 'Q5', title: 'Panjang',
            stem: 'Vektor (0, 4) ialah sisi AD. Berapakah panjang AD?',
            inputs: [{ label: '|AD| =', kind: 'num', ans: 4, unit: 'unit' }],
            sol: ['|(0, 4)| = 4 unit.']
          }
        ]
      },
      t2: {
        skill: 'tambah lajur dan titik tengah',
        help: 'Lihat Contoh 2 dan Nota.',
        qs: [
          {
            n: 'Q6', title: 'Jumlah lajur',
            stem: 'a = (3, 0) dan b = (0, 4). Cari a + b.',
            inputs: [{ label: 'a + b = (', kind: 'txt', ans: ['3,4', '3, 4'] }],
            sol: ['(3 + 0, 0 + 4) = (3, 4).']
          },
          {
            n: 'Q7', title: 'Kelajuan',
            stem: 'Bot (0, 9) dan arus (12, 0). Kelajuan sebenar dengan magnitud hasil tambah?',
            hint: 'Lihat Contoh 2 dan kira |(12, 9)|.',
            inputs: [{ label: 'Kelajuan =', kind: 'num', ans: 15, unit: 'km/j' }],
            sol: ['(12, 9), |(12, 9)| = √(144 + 81) = 15 km/j.']
          },
          {
            n: 'Q8', title: 'Titik tengah',
            stem: 'OABC segi empat selari. M titik tengah AB. OM = a + ? c. Isi nilai ?.',
            inputs: [{ label: '?', kind: 'num', ans: 0.5 }],
            sol: ['AM = ½AB = ½c. Jadi OM = a + ½c.']
          }
        ]
      },
      t3: {
        skill: 'bina dan kira dengan koordinat',
        help: 'Lihat Contoh 1 dan Nota.',
        qs: [
          {
            n: 'Q9', title: 'Pepenjuru OB',
            stem: 'OABC segi empat selari. OA = (2, 5) dan OC = (4, −1). Cari OB.',
            hint: 'OB = OA + OC.',
            inputs: [{ label: 'OB = (', kind: 'txt', ans: ['6,4', '6, 4'] }],
            sol: ['OB = (2 + 4, 5 − 1) = (6, 4).']
          },
          {
            n: 'Q10', title: 'Dua daya',
            stem: 'Daya 9 N ke timur dan 12 N ke utara bertindak serentak. Cari magnitud hasil daya.',
            inputs: [{ label: 'Magnitud =', kind: 'num', ans: 15, unit: 'N' }],
            sol: ['(9, 12). √(81 + 144) = √225 = 15 N.']
          },
          {
            n: 'Q11', title: 'Terangkan',
            stem: 'Mengapa AC = AB + AD dalam segi empat selari? Terangkan dengan satu ayat.',
            open: true,
            model: 'Lukis AB dan AD dari A. Lengkapkan segi empat selari. Pepenjuru AC ialah jumlah kedua-dua sisi dari A.'
          }
        ]
      },
      t4: {
        skill: 'gabung idea dan buat keputusan',
        help: 'Lihat Nota dan Contoh 3.',
        qs: [
          {
            n: 'Q12', title: 'Dua daya',
            stem: 'Dua daya 5 N searah dan satu daya (6, 8) N. Adakah magnitud hasil tambah daya pertama (5 + 5 = 10 N) sama dengan magnitud (6, 8)?',
            inputs: [
              { label: 'Magnitud (6, 8) =', kind: 'num', ans: 10, unit: 'N' },
              { label: 'Sama?', kind: 'sel', opts: ['Sama', 'Tidak sama'], ans: 0 }
            ],
            sol: ['|(6, 8)| = √(36 + 64) = 10 N.', '10 N = 10 N. Sama.']
          },
          {
            n: 'Q13', title: 'Kerja ke belakang',
            stem: 'KLMN segi empat selari. KM = u + v dan MN = −u. Tulis KN dalam sebutan v.',
            hint: 'KN = KM + MN.',
            inputs: [{ label: 'KN =', kind: 'txt', ans: ['v'] }],
            sol: ['KN = (u + v) + (−u) = v.']
          }
        ]
      }
    },
    quick: {
      help: 'SP1 salah: Nota (sisi selari). SP2 salah: Contoh 1. SP3 sukar: Komik dan Contoh 2.',
      qs: [
        {
          title: 'Asas', stem: 'a = (1, 2) dan b = (3, −1). Cari a + b.',
          inputs: [{ label: '=', kind: 'txt', ans: ['4,1', '4, 1'] }],
          sol: ['(1 + 3, 2 − 1) = (4, 1).']
        },
        {
          title: 'Aplikasi', stem: 'Segi empat selari dengan AB = (2, 0) dan AD = (0, 3). Cari |AC|.',
          inputs: [{ label: '|AC| ≈', kind: 'num', ans: 3.61, unit: 'unit' }],
          sol: ['AC = (2, 3). √(4 + 9) = √13 ≈ 3.61.']
        },
        {
          title: 'Terangkan', open: true,
          stem: 'Apakah beza antara hukum segi tiga dan hukum segi empat selari?',
          model: 'Hukum segi tiga menyambung kepala ke ekor. Hukum segi empat selari meletakkan dua vektor dari titik sama dan ambil pepenjuru. Hasil keduanya sama.'
        }
      ]
    },
    mind: {
      formula: 'AC = AB + AD',
      example: 'AB = (3, 0), AD = (0, 4)',
      steps: 'AC = (3, 4) · |AC| = 5'
    },
    mis: 'Pelajar menolak dan bukannya menambah, atau mengira AC sebagai AB − AD. Cara membantu: lukis segi empat dengan pensel dan tandakan titik A. Pepenjuru dari A melalui titik sudut yang bertentangan.'
  });
})();
