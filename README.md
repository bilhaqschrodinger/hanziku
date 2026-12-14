# HanziKu — Studio Hafal Aksara

Aplikasi web statis untuk latihan menghafal **Hanzi** secara interaktif, berbahasa Indonesia. Tanpa build tool dan tanpa server — cukup buka `index.html` di browser.

## Fitur

- **7 mode latihan:** Tebak (Hanzi ke Arti, Arti ke Hanzi, Hanzi ke Pinyin/Nada, dan Suara ke Hanzi), Cocokkan, Rakit, Kartu & Tulis (dengan kanvas Tianzi Ge & undo goresan), Percakapan, Asal-Usul, dan Kamus.
- **10 skenario percakapan harian** (Pilih Balasan & Susun Kalimat) + **10 pola kalimat inti HSK 1–2**, lengkap dengan audio normal/pelan dan klik Hanzi langsung di dalam balon chat.
- **144 Hanzi** dalam 12 kategori tematik (HSK 1–2), lengkap dengan asal-usul sejarah & filosofi bentuknya.
- **Pelacakan mastery** per karakter (Baru → Belajar → Familiar → Hafal) dan **streak harian**.
- **Audio pelafalan** memakai Web Speech API.
- **Progres tersimpan di `localStorage`** dengan dukungan **Ekspor / Impor backup JSON** agar progres bisa dipindahkan antar perangkat atau antara lokal dan GitHub Pages.

## Menjalankan

Buka `index.html` langsung, atau jalankan server statis lokal:

```bash
python -m http.server 8000
```

Lalu buka <http://localhost:8000>.

## Struktur proyek

| File | Fungsi |
| --- | --- |
| `index.html` | Markup dan layout utama |
| `styles.css` | Seluruh styling |
| `js/app.js` | Logika mode dan interaksi |
| `js/storage.js` | Penyimpanan progres (localStorage) |
| `js/audio.js` | Efek suara dan pelafalan |
| `data/hanzi.js` | Data Hanzi dan kategori |
| `data/origins.js` | Asal-usul karakter |
| `data/conversations.js` | Skenario dialog percakapan harian |

## Teknologi

HTML, CSS, dan JavaScript murni (vanilla) — tanpa framework dan tanpa dependensi eksternal selain Google Fonts.
