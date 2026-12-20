import json, sys
from pathlib import Path
root = Path(sys.argv[1])

def cues_for(text, dur):
    words = text.split(); chunks = []; cur = []
    for w in words:
        cur.append(w)
        if w[-1] in '.?!' or len(cur) >= 11:
            chunks.append(cur); cur = []
    if cur: chunks.append(cur)
    total = len(words); t = 0.0; out = []
    for c in chunks:
        d = dur * len(c) / total
        out.append({'start_s': round(t, 3), 'end_s': round(t + d, 3), 'text': ' '.join(c)}); t += d
    out[-1]['end_s'] = float(dur)
    return out

S = []
S.append(dict(id='01-real-life-hook', title='Situasi Harian (Everyday Life Hook)', duration_s=24,
 objective='Kenal situasi harian: kopi panas yang semakin sejuk. Tiada formula dalam adegan pembukaan.',
 narration='Pernah buat kopi, tetapi terpaksa tunggu kerana terlalu panas? Selepas beberapa minit, kopi semakin sejuk. Adakah kita boleh anggarkan masa menunggu?',
 on_screen=['Kopi terlalu panas?', 'Kopi semakin sejuk...', 'Berapa lama perlu menunggu?'],
 visuals=['Cawan kopi dengan wap, pencahayaan low-key navy (cinematic)', 'Termometer dan jam sebagai analogi visual; tiada nombor', 'Cahaya oren (panas) beralih ke teal (sejuk) secara beransur-ansur'],
 transition='Fade in dari navy; fade out ke navy pada 23.2-24 s', math=[],
 cues=[{'start_s': 0.0, 'end_s': 7.0, 'text': 'Pernah buat kopi, tetapi terpaksa tunggu kerana terlalu panas?'},
       {'start_s': 7.0, 'end_s': 14.0, 'text': 'Selepas beberapa minit, kopi semakin sejuk.'},
       {'start_s': 14.0, 'end_s': 23.6, 'text': 'Adakah kita boleh anggarkan masa menunggu?'}],
 notes=['0.0-0.8 s: fade in; cawan muncul dari gelap.',
        '0.8-4.0 s: on-screen "Kopi terlalu panas?"; wap kuat, cahaya oren.',
        '7-14 s: wap nipis, cahaya beralih ke teal, turus termometer turun, jam bergerak.',
        '9.5-14 s: on-screen "Kopi semakin sejuk..."',
        '14-20 s: wap hilang; cawan kembali tenang.',
        '17-23 s: on-screen "Berapa lama perlu menunggu?"',
        'Tiada nombor, simbol atau formula dalam adegan ini.'],
 assets=['output/section-01-real-life-hook.mp4 (silent, 1920x1080, 30 fps)'], status='rendered'))
S.append(dict(id='02-problem-discovery', title='Kenal Pasti Masalah (Problem Discovery)', duration_s=25,
 objective='Nyatakan soalan yang boleh dimodelkan dengan matematik.',
 narration='Bayangkan kopi baru dibancuh pada suhu 80 darjah Celsius, dalam bilik pada suhu 24 darjah. Kita mahu tahu bila kopi sampai 38 darjah. Semua nilai ini ialah andaian untuk belajar, bukan bacaan sebenar.',
 on_screen=['80°C → ? → 38°C', 'Suhu bilik: 24°C', 'Nilai andaian (rekaan)'],
 visuals=['Cawan dengan termometer berlabel', 'Dua kotak: "Diketahui" dan "Dicari"'], transition='Cut', math=[], assets=['output/section-02-problem-discovery.mp4 (silent, 1920x1080, 30 fps, 25 s)'], status='rendered', notes=['0-2 s: kopi dan termometer.', '1-7 s: turus naik ke 80°C.', '2 s: kotak Diketahui masuk.', '7.5 s: garis 24°C bilik.', '12 s: garis 38°C dan kotak Dicari masuk.', '20 s: nota andaian rekaan.']))
S.append(dict(id='03-math-bridge', title='Dari Kehidupan ke Matematik (Everyday Life to Mathematics)', duration_s=40,
 objective='Tukar situasi kepada jadual dan graf.',
 narration='Kita catat suhu setiap 10 minit. Pada 0 minit, suhu ialah 80 darjah. Pada 10 minit, 52 darjah. Pada 20 minit, 38 darjah. Pada 30 minit, 31 darjah. Graf menurun dengan cepat pada mulanya, kemudian semakin perlahan.',
 on_screen=['Jadual: masa dan suhu', 'Graf: suhu melawan masa'],
 visuals=['Jadual animasi', 'Titik-titik diplot satu demi satu di atas graf'], transition='Slide graf ke ruang kanan', assets=['output/section-03-math-bridge.mp4 (silent, 1920x1080, 30 fps, 40 s)'], status='rendered', notes=['0-4 s: jadual dan paksi graf.', '4 s: bacaan 0 minit (80 °C) muncul; lengkung bermula.', '9, 14, 19 s: bacaan 10, 20, 30 minit muncul satu demi satu.', '30 s: garis bilik 24 °C, anotasi "Turun cepat dahulu" dan "Kemudian semakin perlahan".'],
 math=['Titik model: (0, 80), (10, 52), (20, 38), (30, 31)', 'Semakan beza suhu dari 24: 56, 28, 14, 7']))
S.append(dict(id='04-concept-visualisation', title='Visualisasi Konsep (Concept Visualisation)', duration_s=45,
 objective='Fahami corak: beza suhu berkurang separuh setiap 10 minit.',
 narration='Ukur beza suhu kopi dengan suhu bilik. Pada mulanya bezanya ialah 56 darjah. Selepas 10 minit, beza tinggal separuh, iaitu 28 darjah. Selepas 20 minit, tinggal 14 darjah. Setiap 10 minit, beza didarab dengan satu per dua. Corak ini dipanggil pereputan eksponen (exponential decay).',
 on_screen=['Beza = suhu kopi - suhu bilik', '56 → 28 → 14', '× 1/2 setiap 10 minit'],
 visuals=['Bar beza suhu yang separuh-separuh', 'Lengkung dengan titik pada 0, 10 dan 20 minit'], transition='Dissolve', math=['Beza: 56 → 28 → 14 → 7 (setiap 10 minit darab 1/2)'], assets=['output/section-04-concept-visualisation.mp4 (silent, 1920x1080, 30 fps, 45 s)'], status='rendered', notes=['3 s: bar 56 °C muncul.', '11 s: bar 28 °C, "× 1/2".', '18.5 s: bar 14 °C.', '26 s: bar 7 °C (30 min).', '30-36 s: lengkung beza dilukis; titik 0, 10, 20, 30 min.', '36 s: "× 1/2 setiap 10 minit".', '40 s: nama konsep "Pereputan eksponen (exponential decay)".']))
S.append(dict(id='05-formula-breakdown', title='Kenali Formula (Formula Breakdown)', duration_s=40,
 objective='Kenal pasti maksud dan unit setiap simbol dalam formula.',
 narration='Formula model ialah T(t) sama dengan 24 tambah 56 darab satu per dua, dipangkat t per 10. T(t) ialah suhu kopi pada masa t, dalam darjah Celsius. 24 ialah suhu bilik. 56 ialah beza suhu pada mulanya. Satu per dua ialah faktor separuh bagi setiap 10 minit. t ialah masa dalam minit.',
 on_screen=['T(t) = 24 + 56 × (1/2)^(t/10)', 'T: °C   |   t: minit', '1/2 dan t/10 tiada unit'],
 visuals=['Formula dibina sebutan demi sebutan dengan warna tetap', 'Setiap simbol disorot apabila dibacakan'], transition='Cut', assets=['output/section-05-formula-breakdown.mp4 (silent, 1920x1080, 30 fps, 40 s)'], status='rendered', notes=['3-9 s: formula dibina sebutan demi sebutan (T(t), =, 24, +, 56, ×, (1/2), (t/10)).', '13 s: kad T(t); 17.5 s: kad 24; 22 s: kad 56; 27 s: kad (1/2)^(t/10); 32 s: kad t.', 'Setiap kad menyorot sebutan formula yang sepadan.', '36 s: teaser ke Seksyen 06.'],
 math=['T(t) = 24 + 56 × (1/2)^(t/10), t ≥ 0', 'T(t): suhu pada masa t (°C); t: masa (min); 24: suhu bilik (°C); 56: beza awal 80 - 24 (°C); 1/2: faktor separuh setiap 10 min']))
S.append(dict(id='06-worked-solution', title='Penyelesaian Langkah demi Langkah (Step-by-Step Solution)', duration_s=80,
 objective='Selesaikan T(t) = 38 untuk mencari t menggunakan logaritma.',
 narration='Mula dengan formula, gantikan T dengan 38. Tolak 24: 14 sama dengan 56 darab satu per dua dipangkat t per 10. Bahagi dengan 56: satu per empat sama dengan satu per dua dipangkat t per 10. Kerana satu per empat ialah satu per dua kuasa dua, t per 10 ialah 2. Maka t ialah 20 minit. Dengan logaritma, t per 10 ialah ln satu per empat dibahagi ln satu per dua, iaitu 2. Semak: 24 tambah 56 darab satu per empat ialah 38.',
 on_screen=['38 = 24 + 56 × (1/2)^(t/10)', '14 = 56 × (1/2)^(t/10)', '1/4 = (1/2)^(t/10)', 't/10 = ln(1/4) / ln(1/2) = 2', 't = 20 minit'],
 visuals=['Setiap baris muncul satu per satu', 'Bar tolak 24 dan bahagi 56 dianimasikan'], transition='Fade antara baris', assets=['output/section-06-worked-solution.mp4 (silent, 1920x1080, 30 fps, 80 s)'], status='rendered', notes=['Baris muncul mengikut kedudukan perkataan pencetus dalam narasi: 2.9 s gantikan; 6.7 s tolak 24; 20.2 s bahagi 56; 42.4 s (1/2)^2; 49.2 s t = 20 minit; 54 s ln; 63.6 s bahagi ln(1/2); 70.4 s semakan.', 'Baris semasa diserlahkan; jawapan t = 20 minit kekal menyala.'],
 math=['38 = 24 + 56(1/2)^(t/10)', '14 = 56(1/2)^(t/10)', '1/4 = (1/2)^(t/10)  [1/4 = (1/2)^2]', 'ln(1/4) = (t/10) ln(1/2)', 't/10 = ln(1/4)/ln(1/2) = 2', 't = 20 minit', 'Semakan: T(20) = 24 + 56/4 = 38']))
S.append(dict(id='07-real-life-application', title='Kembali ke Kehidupan (Back to Everyday Life)', duration_s=25,
 objective='Tafsir jawapan dan had model.',
 narration='Dalam model ini, kopi sampai 38 darjah Celsius selepas 20 minit. Pada 30 minit, suhu ialah 31 darjah. Ingat, ini model ideal dengan andaian tetap. Kadar penyejukan sebenar boleh berbeza, jadi jangan gunakan model ini sebagai panduan keselamatan minuman.',
 on_screen=['20 minit', 'Suhu sasaran: 38°C', 'Model ideal, bukan bacaan sebenar'],
 visuals=['Cawan kembali dengan pencahayaan hangat', 'Titik 20 minit disorot pada graf'], transition='Cut', math=['T(20) = 38; T(30) = 31'], assets=['output/section-07-real-life-application.mp4 (silent, 1920x1080, 30 fps, 25 s)'], status='rendered', notes=['0.5 s: "20 minit" dan "Suhu sasaran: 38°C".', '2-13 s: lengkung model dilukis.', '8 s: titik 20 minit (38 °C) disorot.', '13 s: titik 30 minit (31 °C).', '16 s: kad "Model ideal, bukan bacaan sebenar" dan "Bukan panduan keselamatan minuman".']))
S.append(dict(id='08-knowledge-check', title='Semak Kefahaman (Knowledge Check)', duration_s=30,
 objective='Uji kefahaman dengan menggunakan model untuk meramal suhu.',
 narration='Selepas 30 minit, berapakah suhu kopi dalam model ini? Fikir dahulu. Tiga tempoh 10 minit bermaksud beza tinggal satu per lapan: 56 darab satu per lapan ialah 7. Maka suhu ialah 24 tambah 7, iaitu 31 darjah Celsius. Pilihan B ialah jawapan yang betul.',
 on_screen=['Selepas 30 minit, suhu = ?', 'A   19°C', 'B   31°C'],
 visuals=['Soalan, jeda 5 saat, kemudian jawapan B menyala', 'Penyelesaian ringkas ditunjuk selepas jawapan'], transition='Fade',
 math=['T(30) = 24 + 56 × (1/2)^3 = 24 + 56/8 = 24 + 7 = 31 °C'], assets=['output/section-08-knowledge-check.mp4 (silent, 1920x1080, 30 fps, 30 s)'], status='rendered', notes=['0-6 s: soalan dan pilihan A (19 °C) dan B (31 °C).', '6 s: "Fikir dahulu" (jeda; kad soalan berdenyut).', '7.5 s: baris 3 tempoh × 10 minit = 30 minit → (1/2)³.', '14 s: Beza = 56 × (1/2)³ = 56 ÷ 8 = 7 °C.', '19 s: T = 24 + 7 = 31 °C.', '26 s: pilihan B disahkan betul.']))

for s in S:
    s.setdefault('cues', cues_for(s['narration'], s['duration_s']))
    s.setdefault('notes', [])
    s.setdefault('assets', [])
    s.setdefault('status', 'planned')

project = {
 'topic': 'Logaritma dan Pereputan Eksponen: Bila kopi sejuk?',
 'objective': 'Menggunakan logaritma untuk mencari masa apabila suhu kopi mencapai nilai sasaran dalam model penyejukan eksponen.',
 'language': 'ms-MY (istilah matematik dalam Bahasa Inggeris)',
 'mode': 'section',
 'width': 1920, 'height': 1080, 'fps': 30,
 'assumptions': [
   'Contoh rekaan untuk pembelajaran; bukan bacaan eksperimen dan bukan data sebenar kopi.',
   'Suhu bilik 24 °C tetap; suhu awal 80 °C; beza suhu dengan bilik berkurang separuh setiap 10 minit (model ideal).',
   'Model ini bukan panduan keselamatan minuman.',
   'Narasi belum dirakam dan tiada sumber suara dalam Seksyen 01; sari kata ialah draf.'],
 'sources': ['Tiada sumber luaran; semua nilai ialah andaian pengajaran.'],
 'coffee_model': {'ambient': 24, 'initial': 80, 'half_life_min': 10, 'target': 38, 'answer_min': 20},
 'sections': S}
(root/'project.json').write_text(json.dumps(project, ensure_ascii=False, indent=2), encoding='utf-8')

def ts(x):
    h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60
    return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s - int(s)) * 1000)):03d}"

for s in S:
    d = root/'sections'/s['id']; d.mkdir(parents=True, exist_ok=True)
    lines = [f"# {s['title']}", '', f"Duration: {s['duration_s']} s", f"Status: {s['status']}", '',
             f"Objective: {s['objective']}", '', f"Narration (BM): {s['narration']}", '', 'On screen:']
    lines += [f"- {x}" for x in s['on_screen']] + ['', 'Visuals:'] + [f"- {x}" for x in s['visuals']]
    lines += ['', f"Transition: {s['transition']}", '', 'Math:'] + ([f"- {x}" for x in s['math']] or ['- (tiada)'])
    lines += ['', 'Timeline notes:'] + ([f"- {x}" for x in s['notes']] or ['- (belum ditetapkan)'])
    lines += ['', 'Cues:'] + [f"- {c['start_s']}-{c['end_s']} s: {c['text']}" for c in s['cues']]
    lines += ['', 'Assets: ' + ('; '.join(s['assets']) or 'belum ada')]
    (d/'storyboard.md').write_text('\n'.join(lines) + '\n', encoding='utf-8')
    srt = []
    for n, c in enumerate(s['cues'], 1):
        srt.append(f"{n}\n{ts(c['start_s'])} --> {ts(c['end_s'])}\n{c['text']}\n")
    (d/'captions.srt').write_text('\n'.join(srt), encoding='utf-8')
print('project.json and', len(S), 'section storyboards written')
