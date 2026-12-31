/* 5.1.1 Kuantiti Skalar dan Vektor (Scalar and Vector Quantities)
   Susunan halaman mengikut Buku Kerja Unit 5, m.s. 4–8. */
(function () {
  var route = {
    x0: -1, x1: 4, y0: -1, y1: 5, cell: 40, alt: 'Laluan rumah ke kedai',
    lines: [{ pts: [[0, 0], [0, 4], [3, 4]], c: 'r', lab: '400 m utara' }],
    vecs: [{ a: [0, 0], b: [3, 4], dash: true, c: 'g', lab: '500 m (garis lurus)', lo: [10, -4] }],
    texts: [{ p: [1.3, 4.3], t: '300 m timur' }],
    pts: [{ p: [0, 0], t: 'RUMAH' }, { p: [3, 4], t: 'KEDAI' }]
  };

  window.VECTOR_UNITS = window.VECTOR_UNITS || [];
  window.VECTOR_UNITS.push({
    code: '5.1.1',
    short: 'Skalar & Vektor',
    title: 'Kuantiti Skalar dan Vektor',
    en: 'Scalar and Vector Quantities',
    goal: 'Selepas bahagian ini, saya boleh membezakan kuantiti skalar (scalar) dengan vektor (vector), dan membezakan jarak (distance) dengan sesaran (displacement).',
    recall: 'Setiap ukuran ada <b>nombor</b> dan <b>unit</b>.<br><b>Contoh:</b> 5 km, 3 kg, 30 minit, 20 °C.',
    ideas: [
      '<b>Skalar</b> = saiz (magnitud) sahaja.',
      '<b>Vektor</b> = saiz (magnitud) + arah (direction).',
      'Tanya 2 soalan: <b>Berapa?</b> dan <b>Ke mana?</b>',
      '<b>Jarak</b> = semua laluan. <b>Sesaran</b> = garis lurus MULA → AKHIR.'
    ],
    visual: [
      {
        title: 'Skalar = saiz sahaja · Vektor = saiz + arah',
        html: '<div class="grid2"><div class="card"><b>SKALAR</b><p>5 kg · 20 minit · 32 °C</p><p>Berapa? ✓ &nbsp; Ke mana? ✗</p></div><div class="card"><b>VEKTOR</b><p>60 km/j ke timur · angin 15 km/j utara</p><p>Berapa? ✓ &nbsp; Ke mana? ✓</p></div></div>'
      },
      {
        title: 'Rumah ke kedai (skala: 1 petak = 100 m)',
        diag: route,
        text: 'Jarak = 400 + 300 = <b>700 m</b> (skalar) · Sesaran = √(400² + 300²) = <b>500 m</b> (vektor, rumah → kedai) · Ingat: sesaran ≤ jarak.'
      }
    ],
    formulas: [
      { expr: 'Jarak = jumlah semua laluan', sym: 'skalar (tiada arah)' },
      { expr: 'Sesaran = garis lurus MULA → AKHIR', sym: 'vektor (ada arah)' },
      { expr: 'Sesaran ≤ jarak', sym: 'garis lurus paling pendek' },
      { expr: 'Laju (speed) skalar · Halaju (velocity) vektor', sym: 'halaju ada arah' },
      { expr: 'Jisim, masa, suhu = skalar · Daya, berat = vektor', sym: 'magnitud sentiasa ≥ 0' }
    ],
    whenToUse: [
      'Soalan ada kata arah: utara, kiri, ke atas, 30°.',
      'Membaca peta, GPS atau arah angin.',
      'Membanding laju dengan halaju.'
    ],
    careful: [
      { head: 'Nombor besar bukan sebab', wrong: 'jisim 1 000 kg ialah vektor', right: 'jisim 1 000 kg ialah skalar (tiada arah)' },
      { head: 'Laju tiada arah', wrong: '60 km/j ialah vektor', right: '60 km/j ke utara ialah vektor' }
    ],
    recap: [
      '<b>Skalar</b>: saiz sahaja.',
      '<b>Vektor</b>: saiz + arah.',
      'Jarak skalar, sesaran vektor.',
      'Satu pusingan penuh: sesaran = 0.'
    ],
    comic: {
      theme: 'Pengembaraan',
      title: 'Misi Cari Harta',
      panels: [
        { scene: 'Taman. Mira dan Faiz jumpa kad petunjuk.', say: [['Faiz', 'Kad tulis: “Jalan 50 langkah.”'], ['Mira', 'Ke mana? Depan? Belakang?']] },
        { scene: 'Faiz jalan 50 langkah, tetapi ke arah yang salah.', say: [['Faiz', 'Saya dah jalan 50 langkah!'], ['Mira', 'Tapi ke arah mana?']], note: '50 langkah = <b>skalar</b> (saiz sahaja)' },
        { scene: 'Kad kedua di bawah bangku.', say: [['Mira', '“50 langkah ke utara.”'], ['Faiz', 'Ada arah! Sekarang jelas.']], note: '50 langkah ke utara = <b>vektor</b>' },
        { scene: 'Mereka jumpa kotak harta.', say: [['Mira', 'Nombor sahaja tak cukup.'], ['Faiz', 'Perlu arah juga!']], note: 'Saiz + arah = vektor' }
      ],
      takeaway: 'Skalar beri saiz sahaja. Vektor beri saiz <b>dan</b> arah, jadi kita tahu ke mana hendak pergi.'
    },
    examples: [
      {
        title: 'Skalar atau vektor?',
        tag: 'Asas · dibimbing penuh',
        stem: 'Tanya dua soalan: <b>Berapa?</b> (ada nombor dan unit) dan <b>Ke mana?</b> (ada arah?).',
        steps: [
          ['(a) 2 kg gula', 'Berapa? 2 kg ✓ · Ke mana? tiada ✗ → ada saiz sahaja'],
          ['(b) 40 km/j ke selatan', 'Berapa? 40 km/j ✓ · Ke mana? selatan ✓'],
          ['(c) 15 minit', 'Berapa? 15 minit ✓ · Ke mana? tiada ✗']
        ],
        answer: '(a) SKALAR · (b) VEKTOR · (c) SKALAR'
      },
      {
        title: 'Rumah ke kedai',
        tag: 'Situasi harian',
        stem: 'Aina berjalan 400 m ke utara, kemudian 300 m ke timur ke kedai. Cari jarak dan sesaran.',
        diag: route,
        rows: [
          ['Diberi', '400 m utara, 300 m timur'],
          ['Cari', 'jarak (semua laluan) dan sesaran (garis lurus)'],
          ['Kaedah', 'jarak: tambah · sesaran: Pythagoras']
        ],
        steps: [
          ['Jarak = 400 + 300 = 700 m', 'jumlah semua laluan'],
          ['Sesaran = √(400² + 300²) = √250 000 = 500 m', 'sisi miring segi tiga']
        ],
        answer: 'jarak 700 m (skalar) · sesaran 500 m, rumah → kedai (vektor)',
        check: '300² + 400² = 90 000 + 160 000 = 250 000 = 500² ✓',
        reason: 'Garis lurus lebih pendek daripada jalan berbelok: 500 m &lt; 700 m ✓'
      },
      {
        title: 'Satu pusingan penuh trek',
        tag: 'Jambatan · lengkapkan sendiri',
        stem: 'Ali berlari satu pusingan penuh trek 400 m. Dia berhenti di garis mula.',
        fill: [
          { label: 'Langkah 1 · jarak = semua laluan =', kind: 'num', ans: 400, unit: 'm' },
          { label: 'Langkah 2 · MULA dan AKHIR di titik', kind: 'txt', ans: ['sama'] },
          { label: 'Jawapan · sesaran =', kind: 'num', ans: 0, unit: 'm' },
          { label: 'jenis vektor:', kind: 'txt', ans: ['vektor sifar', 'sifar'] }
        ],
        hint: 'Mula dan akhir di tempat yang sama bermakna tiada anjakan.',
        fillSol: [
          'Jarak = semua laluan = 400 m.',
          'MULA dan AKHIR berada di titik yang sama.',
          'Sesaran = 0 m, kerana tiada garis lurus antara mula dan akhir.',
          'Sesaran 0 ialah <b>vektor sifar</b>.'
        ]
      }
    ],
    stages: {
      t1: {
        skill: 'kenal skalar dan vektor',
        help: 'Lihat Nota dan Contoh 1.',
        qs: [
          {
            n: 'Q1', title: 'Kenal pasti',
            stem: 'Tandakan sama ada setiap kuantiti ialah skalar atau vektor.',
            inputs: [
              { label: '(a) masa · 2 jam', kind: 'sel', opts: ['Skalar', 'Vektor'], ans: 0 },
              { label: '(b) daya · 10 N ke kiri', kind: 'sel', opts: ['Skalar', 'Vektor'], ans: 1 },
              { label: '(c) isi padu · 1.5 L', kind: 'sel', opts: ['Skalar', 'Vektor'], ans: 0 }
            ],
            sol: ['(a) Ada saiz sahaja → skalar.', '(b) Ada saiz (10 N) dan arah (kiri) → vektor.', '(c) Ada saiz sahaja → skalar.']
          },
          {
            n: 'Q2', title: 'Kenal pasti',
            stem: 'Tandakan sama ada setiap kuantiti ialah skalar atau vektor.',
            inputs: [
              { label: '(a) halaju · 80 km/j ke barat', kind: 'sel', opts: ['Skalar', 'Vektor'], ans: 1 },
              { label: '(b) suhu · 32 °C', kind: 'sel', opts: ['Skalar', 'Vektor'], ans: 0 },
              { label: '(c) sesaran · 3 km ke selatan', kind: 'sel', opts: ['Skalar', 'Vektor'], ans: 1 }
            ],
            sol: ['(a) Ada saiz dan arah (barat) → vektor.', '(b) Suhu ada saiz sahaja → skalar.', '(c) Ada saiz dan arah (selatan) → vektor.']
          },
          {
            n: 'Q3', title: 'Padankan',
            stem: 'Pilih kuantiti vektor yang sepadan dengan setiap skalar.',
            inputs: [
              { label: 'jarak ↔', kind: 'sel', opts: ['sesaran', 'halaju', 'berat'], ans: 0 },
              { label: 'laju ↔', kind: 'sel', opts: ['sesaran', 'halaju', 'berat'], ans: 1 },
              { label: 'jisim ↔', kind: 'sel', opts: ['sesaran', 'halaju', 'berat'], ans: 2 }
            ],
            sol: ['Jarak (skalar) ↔ sesaran (vektor).', 'Laju (skalar) ↔ halaju (vektor).', 'Jisim (skalar) ↔ berat (vektor).']
          },
          {
            n: 'Q4', title: 'Label rajah',
            stem: 'Rajah menunjukkan dua laluan dari rumah ke sekolah. Tulis <b>jarak</b> atau <b>sesaran</b> untuk (a) dan (b).',
            diag: route,
            inputs: [
              { label: '(a) laluan berbelok', kind: 'sel', opts: ['jarak', 'sesaran'], ans: 0 },
              { label: '(b) garis lurus', kind: 'sel', opts: ['jarak', 'sesaran'], ans: 1 }
            ],
            sol: ['(a) Laluan berbelok ialah semua jarak yang dilalui → jarak.', '(b) Garis lurus dari MULA ke AKHIR ialah sesaran.']
          },
          {
            n: 'Q5', title: 'Pilih',
            stem: 'Antara anak panah <b>A (→)</b>, <b>B (←)</b> dan <b>C (↑)</b>, yang manakah menunjukkan 5 m ke kiri?',
            hint: 'Kiri ialah arah ke kiri muka surat (←).',
            inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['A', 'B', 'C'], ans: 1 }],
            sol: ['Kiri = arah ←. Anak panah B.']
          }
        ]
      },
      t2: {
        skill: 'kira jarak dan sesaran dengan rajah berlabel',
        help: 'Lihat Contoh 2.',
        qs: [
          {
            n: 'Q6', title: 'Isi langkah',
            stem: 'Berjalan 8 m ke timur, kemudian 15 m ke utara.',
            hint: 'Jarak: jumlahkan semua laluan. Sesaran: Pythagoras (akhir = sisi miring).',
            inputs: [
              { label: 'Jarak = 8 + 15 =', kind: 'num', ans: 23, unit: 'm' },
              { label: 'Sesaran = √(8² + 15²) =', kind: 'num', ans: 17, unit: 'm' }
            ],
            sol: ['Jarak = 8 + 15 = 23 m.', 'Sesaran = √(8² + 15²) = √(64 + 225) = √289 = 17 m.']
          },
          {
            n: 'Q7', title: 'Baca data',
            stem: 'Berjalan 5 km ke timur, kemudian 2 km ke barat (patah balik).',
            diag: {
              x0: -1, x1: 6, y0: -1, y1: 1, cell: 44, alt: 'Garis nombor 5 km timur dan 2 km barat',
              vecs: [
                { a: [0, 0], b: [5, 0], c: 'b', lab: '5 km ke timur', lo: [-30, -8] },
                { a: [5, 0], b: [3, 0], c: 'd', dash: true, lab: '2 km ke barat', lo: [-26, 16] }
              ]
            },
            inputs: [
              { label: 'Jarak = 5 + 2 =', kind: 'num', ans: 7, unit: 'km' },
              { label: 'Sesaran = 5 − 2 =', kind: 'num', ans: 3, unit: 'km' },
              { label: 'Arah sesaran:', kind: 'txt', ans: ['timur', 'ke timur'] }
            ],
            sol: ['Jarak: 5 + 2 = 7 km (semua laluan).', 'Sesaran: 5 − 2 = 3 km.', 'Hasil positif ke arah timur, jadi sesaran 3 km ke timur.']
          },
          {
            n: 'Q8', title: 'Basikal',
            stem: 'Basikal bergerak 9 km ke utara, kemudian 12 km ke timur.',
            hint: 'Pythagoras: √(9² + 12²) = √225.',
            inputs: [
              { label: 'Jarak =', kind: 'num', ans: 21, unit: 'km' },
              { label: 'Sesaran =', kind: 'num', ans: 15, unit: 'km' }
            ],
            sol: ['Jarak = 9 + 12 = 21 km.', 'Sesaran = √(9² + 12²) = √(81 + 144) = √225 = 15 km.']
          }
        ]
      },
      t3: {
        skill: 'kira sendiri dan semak jawapan',
        help: 'Lihat Contoh 2.',
        qs: [
          {
            n: 'Q9', title: 'Kucing',
            stem: 'Kucing berlari 5 m ke timur, kemudian 12 m ke utara.',
            inputs: [
              { label: 'Jarak =', kind: 'num', ans: 17, unit: 'm' },
              { label: 'Sesaran =', kind: 'num', ans: 13, unit: 'm' }
            ],
            sol: ['Jarak = 5 + 12 = 17 m.', 'Sesaran = √(5² + 12²) = √169 = 13 m.']
          },
          {
            n: 'Q10', title: 'Anggar dahulu',
            stem: 'Pemandu e-hailing: 15 km ke selatan, kemudian 20 km ke barat. Anggar dahulu: sesaran lebih atau kurang daripada 35 km?',
            inputs: [
              { label: 'Anggaran', kind: 'sel', opts: ['Lebih daripada 35 km', 'Kurang daripada 35 km'], ans: 1 },
              { label: 'Sesaran =', kind: 'num', ans: 25, unit: 'km' }
            ],
            sol: ['Jarak = 15 + 20 = 35 km. Sesaran pasti lebih pendek daripada jarak.', 'Sesaran = √(15² + 20²) = √625 = 25 km.']
          },
          {
            n: 'Q11', title: 'Pilih dan terangkan',
            stem: 'Hana berjalan 14 m. Dia kata sesarannya 20 m. Masuk akal tak? Kenapa?',
            open: true,
            model: 'Tidak. Sesaran tidak boleh lebih daripada jarak. Hana berjalan 14 m, jadi sesaran paling besar ialah 14 m.'
          }
        ]
      },
      t4: {
        skill: 'bandingkan laluan dan kerja ke belakang',
        help: 'Lihat Nota dan Contoh 3.',
        qs: [
          {
            n: 'Q12', title: 'Pilih dan terangkan',
            stem: 'Laluan A: 600 m ke utara, kemudian 800 m ke timur. Laluan B: jalan pintas lurus ke tempat yang sama.',
            hint: 'Sesaran hanya bergantung pada titik mula dan akhir, bukan pada laluan.',
            inputs: [
              { label: '(a) Jarak A =', kind: 'num', ans: 1400, unit: 'm' },
              { label: 'Jarak B =', kind: 'num', ans: 1000, unit: 'm' },
              { label: '(b) Sesaran sama atau tidak?', kind: 'sel', opts: ['Sama', 'Tidak sama'], ans: 0 }
            ],
            sol: [
              'Jarak A = 600 + 800 = 1 400 m.',
              'Laluan B ialah garis lurus: jarak B = √(600² + 800²) = √1 000 000 = 1 000 m.',
              'Kedua-dua laluan menuju tempat yang sama, jadi sesaran sama (1 000 m).'
            ]
          },
          {
            n: 'Q13', title: 'Kerja ke belakang',
            stem: 'Sesaran = 10 km. Mula-mula 6 km ke timur, kemudian x km ke utara. Cari x dan jarak.',
            diag: {
              x0: -1, x1: 7, y0: -1, y1: 6, cell: 36, alt: 'Segi tiga sesaran, tidak mengikut skala',
              vecs: [
                { a: [0, 0], b: [6, 0], c: 'b', lab: '6 km', lo: [-6, 16] },
                { a: [6, 0], b: [6, 5], c: 'd', lab: 'x km', lo: [8, 0] },
                { a: [0, 0], b: [6, 5], c: 'g', dash: true, lab: '10 km', lo: [-30, -4] }
              ],
              caption: 'Tidak mengikut skala.'
            },
            inputs: [
              { label: 'x =', kind: 'num', ans: 8, unit: 'km' },
              { label: 'Jarak =', kind: 'num', ans: 14, unit: 'km' }
            ],
            hint: 'Pythagoras: 10² = 6² + x², jadi x² = 100 − 36.',
            sol: ['10² = 6² + x² → 100 = 36 + x².', 'x² = 100 − 36 = 64, jadi x = 8 km.', 'Jarak = 6 + 8 = 14 km.']
          }
        ]
      }
    },
    quick: {
      help: 'SP1 salah: Nota (Idea utama). SP2 salah: Contoh 2. SP3 sukar: Komik dan Contoh 3.',
      qs: [
        {
          title: 'Asas', stem: 'Daya 25 N ke bawah: skalar atau vektor?',
          inputs: [{ label: 'Jawapan', kind: 'sel', opts: ['Skalar', 'Vektor'], ans: 1 }],
          sol: ['Daya ada saiz (25 N) dan arah (ke bawah), jadi vektor.']
        },
        {
          title: 'Aplikasi', stem: '8 m ke timur, kemudian 6 m ke selatan. Cari sesaran.',
          inputs: [{ label: 'Sesaran =', kind: 'num', ans: 10, unit: 'm' }],
          sol: ['Sesaran = √(8² + 6²) = √(64 + 36) = √100 = 10 m.']
        },
        {
          title: 'Terangkan', stem: 'Kenapa sesaran = 0 selepas satu pusingan penuh?', open: true,
          model: 'Kerana mula dan akhir di titik yang sama. Tiada garis lurus antara keduanya, jadi tiada anjakan.'
        }
      ]
    },
    mind: {
      formula: 'Vektor = saiz + arah',
      example: '400 m utara + 300 m timur',
      steps: 'Sesaran = √(400² + 300²) = 500 m'
    },
    mis: 'Pelajar fikir nombor besar atau unit “hebat” bermaksud vektor, atau tambah 400 + 300 untuk mendapat sesaran. Minta pelajar bulatkan kata arah dalam soalan. Bina laluan sebenar: 4 langkah ke depan, 3 langkah ke kanan, kemudian ukur garis lurus.'
  });
})();
