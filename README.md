# HanziKu — Studio Hafal Aksara

Aplikasi web statis untuk latihan menghafal **Hanzi** secara interaktif, berbahasa Indonesia. Tanpa build tool dan tanpa server — cukup buka `index.html` di browser.

## Fitur

- **7 mode latihan:** Tebak, Cocokkan, Rakit, Kartu & Tulis, Percakapan, Asal-Usul, dan Kamus.
- **6 skenario percakapan harian** (Pilih Balasan & Susun Kalimat) lengkap dengan audio normal/pelan dan klik Hanzi langsung di dalam balon chat.
- **96 Hanzi** dalam 8 kategori: Angka & Dasar, Alam & Unsur, Orang & Keluarga, Kata Kerja Harian, Waktu & Tempat, Sifat & Perasaan, Makanan & Alam Sekitar, serta Percakapan Inti.
- **Pelacakan mastery** per karakter (Baru → Belajar → Familiar → Hafal) dan **streak harian**.
- **Audio pelafalan** memakai Web Speech API.
- **Progres tersimpan di `localStorage`**, jadi tetap jalan offline dan tanpa akun.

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
