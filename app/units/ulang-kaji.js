/* Ulang Kaji Campuran (Mixed Revision) — S1 hingga S8
   Susunan mengikut Buku Kerja Unit 5, m.s. 44–45. */
window.VECTOR_REVIEW = {
  title: 'Ulang Kaji Campuran',
  en: 'Mixed Revision',
  intro: 'Jawab semua soalan tanpa melihat Nota. Jika ada soalan yang salah, kembali ke bahagian yang dinyatakan dalam Semakan Kendiri di bawah.',
  groups: [
    {
      name: 'S1–S4',
      title: 'Asas: magnitud, lajur dan skalar',
      qs: [
        {
          n: 'S1', title: 'Jarak dan sesaran',
          stem: 'Bas bergerak 9 km ke utara, kemudian 12 km ke barat. (a) Cari jarak yang dilalui. (b) Cari magnitud sesaran.',
          inputs: [
            { label: '(a) Jarak =', kind: 'num', ans: 21, unit: 'km' },
            { label: '(b) Sesaran =', kind: 'num', ans: 15, unit: 'km' }
          ],
          sol: ['(a) Jarak = 9 + 12 = 21 km.', '(b) Sesaran: √(9² + 12²) = √225 = 15 km.']
        },
        {
          n: 'S2', title: 'Magnitud',
          stem: 'PQ ialah 4 unit ke kanan dan 7 unit ke bawah. Cari |PQ| dalam 2 titik perpuluhan.',
          inputs: [{ label: '|PQ| ≈', kind: 'num', ans: 8.06, unit: 'unit' }],
          sol: ['|PQ| = √(4² + (−7)²) = √65 ≈ 8.06 unit.']
        },
        {
          n: 'S3', title: 'Segi enam sekata',
          stem: 'ABCDEF ialah heksagon sekata. Vektor manakah sama dengan −BC? Dan yang manakah sama dengan BC?',
          inputs: [
            { label: '−BC =', kind: 'txt', ans: ['EF'] },
            { label: 'BC =', kind: 'txt', ans: ['FE'] }
          ],
          sol: ['Sisi bertentangan dalam heksagon sekata sama panjang dan selari, dengan arah berlawanan: EF = −BC.', 'Maka BC = FE.']
        },
        {
          n: 'S4', title: 'Mendarab dengan skalar',
          stem: '|a| = 7 unit. (a) Cari |−3a|. (b) Berbanding a, apakah arah −3a?',
          inputs: [
            { label: '(a) |−3a| =', kind: 'num', ans: 21, unit: 'unit' },
            { label: '(b) Arah', kind: 'sel', opts: ['Sama', 'Bertentangan'], ans: 1 }
          ],
          sol: ['(a) |−3a| = 3 × 7 = 21 unit.', '(b) k = −3 < 0, jadi arah bertentangan.']
        }
      ]
    },
    {
      name: 'S5–S8',
      title: 'Lanjutan: satah Cartes, hukum dan gabungan',
      qs: [
        {
          n: 'S5', title: 'Titik dan vektor kedudukan',
          stem: 'P ialah (−2, 6). (a) Tulis OP dalam bentuk i dan j. (b) Cari |OP| dalam 2 titik perpuluhan.',
          inputs: [
            { label: '(a) OP =', kind: 'txt', ans: ['-2i+6j', '-2i + 6j'] },
            { label: '(b) |OP| ≈', kind: 'num', ans: 6.32, unit: 'unit' }
          ],
          sol: ['(a) OP = −2i + 6j.', '(b) |OP| = √(4 + 36) = √40 ≈ 6.32 unit.']
        },
        {
          n: 'S6', title: 'Titik tengah dalam segi empat selari',
          stem: 'OABC ialah segi empat selari dengan OA = a dan OC = c. N ialah titik tengah CB. Tulis ON dalam sebutan a dan c.',
          hint: 'CB = OA = a. N ialah titik tengah CB.',
          inputs: [{ label: 'ON =', kind: 'txt', ans: ['c+½a', 'c+1/2a', 'c+0.5a', 'c + ½a'] }],
          sol: ['ON = OC + CN = c + ½CB = c + ½a.']
        },
        {
          n: 'S7', title: 'Trapezium',
          stem: 'Dalam trapezium ABCD: AB = 3y, BC = 2x dan AD = 4x. Tulis DB, AC dan CD dalam sebutan x dan y.',
          hint: 'DB = DA + AB. AC = AB + BC. CD = CA + AD.',
          inputs: [
            { label: 'DB =', kind: 'txt', ans: ['-4x+3y', '−4x+3y'] },
            { label: 'AC =', kind: 'txt', ans: ['2x+3y', '3y+2x'] },
            { label: 'CD =', kind: 'txt', ans: ['2x-3y', '2x−3y'] }
          ],
          sol: ['DA = −AD = −4x, jadi DB = −4x + 3y.', 'AC = AB + BC = 3y + 2x.', 'CD = CA + AD = −(2x + 3y) + 4x = 2x − 3y.']
        },
        {
          n: 'S8', title: 'Gabungan lajur',
          stem: 'a = (2, −1) dan b = (−1, 3). (a) Tulis 3a + 2b dalam bentuk i dan j. (b) Cari magnitudnya. (c) Cari vektor unit bagi 3a + 2b, nilai i-nya dalam 1 titik perpuluhan.',
          inputs: [
            { label: '(a) 3a + 2b =', kind: 'txt', ans: ['4i+3j', '4i + 3j'] },
            { label: '(b) Magnitud =', kind: 'num', ans: 5, unit: 'unit' },
            { label: '(c) Koefisien i bagi vektor unit ≈', kind: 'num', ans: 0.8, tol: 0.01 }
          ],
          sol: ['(a) 3(2, −1) + 2(−1, 3) = (6 − 2, −3 + 6) = (4, 3) = 4i + 3j.', '(b) |(4, 3)| = √25 = 5 unit.', '(c) Vektor unit = (4/5)i + (3/5)j. Koefisien i = 0.8.']
        }
      ]
    }
  ],
  // Pemetaan S1–S8 kepada unit (untuk jadual spesifikasi)
  unitOf: { S1: '5.1.1', S2: '5.1.2', S3: '5.1.3', S4: '5.1.4', S5: '5.2', S6: '5.3.2', S7: '5.3.3', S8: '5.3.1' },
  checklist: [
    'Ada arah? Jika ada, gunakan vektor, bukan skalar.',
    'Atas x, bawah y: lajur (x, y) mesti ikut urutan ini.',
    'Pepenjuru dari titik mula: gunakan a + b, bukan a − b.',
    'Jangan tambah x + y: tambah x dengan x dan y dengan y.',
    'Kekalkan tanda −: −3a ialah 3 kali a, arah terbalik.',
    'Huruf pertama = titik mula: AB bermula di A.',
    'Huruf tengah sama: AB + BC = AC.',
    'Tolak negatif = tambah: a − (−b) = a + b.',
    'Akhir − mula: AB = OB − OA.'
  ]
};
