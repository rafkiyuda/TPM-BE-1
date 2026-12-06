# 🔧 BengkelKu — Sistem Antrian Servis Motor

Mini Project 1 Back End (TPM). Aplikasi web sederhana berbasis **HTML + Vanilla JavaScript (ES Modules)**.

## Tema
**BengkelKu** adalah prototype sistem antrian servis motor untuk bengkel kecil.
Petugas bengkel bisa mencatat motor yang masuk (nama pemilik, email, plat nomor, jenis servis, estimasi biaya),
lalu mengedit atau menghapus antrian tersebut.

## Fitur
- **Form input** dengan tipe text, email, select, dan number + label dan pesan validasi.
- **Daftar antrian dinamis** (tabel) dibuat dengan `querySelector`, `createElement`, `textContent` — tanpa `innerHTML` untuk data user (aman dari DOM-based XSS).
- **Tambah, Edit, Hapus** data di memori (array of objects).
- **Pencarian** berdasarkan nama / plat nomor.
- **Ringkasan** jumlah antrian dan total estimasi biaya.
- **Simulasi async** (`async/await`, `Promise`, `setTimeout`) untuk loading data awal dan menyimpan data, dengan `try...catch` (ada peluang 10% gagal untuk mensimulasikan error).

## Konsep JavaScript yang dipakai
| Konsep | Lokasi |
|---|---|
| Arrow function, template literal | semua file |
| Destructuring | `state.js`, `render.js`, `app.js` |
| Spread operator | `state.js` (`getServices`, `addService`, `updateService`) |
| `push`, `map`, `filter`, `find`, `findIndex`, `forEach` | `state.js`, `render.js` |
| `import` / `export` | semua file di `src/` |
| `async/await`, `Promise`, `try...catch` | `asyncSim.js`, `app.js` |

## Struktur Folder
```
├── index.html
├── css/style.css
├── src/
│   ├── data/state.js      # data manager (CRUD array)
│   ├── utils/helpers.js   # id generator, format rupiah, validasi
│   ├── utils/asyncSim.js  # simulasi delay & error server
│   ├── ui/render.js       # fungsi tampilan DOM
│   └── app.js             # entry point + event handler
├── .gitignore
├── package.json
└── README.md
```

## Cara Menjalankan
ES Modules tidak bisa dibuka langsung lewat `file://`, jadi harus pakai local static server.

**Opsi 1 — VS Code Live Server**
1. Install extension **Live Server**.
2. Buka folder project, klik kanan `index.html` → **Open with Live Server**.

**Opsi 2 — npx serve** (butuh Node.js)
```bash
npm start
```
Lalu buka alamat yang muncul (biasanya `http://localhost:3000`).
