## Deskripsi Proyek
1. **API** menggunakan **Next.js**
2. **Aplikasi Produk (Client)** menggunakan **Flutter**

Proyek ini dibuat untuk memenuhi kebutuhan tugas perkuliahan dengan arsitektur terpisah antara backend dan frontend.

---

## Struktur Folder

```
ony-project/
├── api/        # Next.js REST API
├── mobile/     # Flutter product application
└── README.md
```

---

## Teknologi yang Digunakan

### Backend (API)

* Next.js
* Node.js
* JavaScript

### Frontend (Mobile App)

* Flutter
* Dart

---

## Cara Menjalankan Proyek

### Menjalankan API (Next.js)

```bash
cd api
npm install
npm run dev
```

API akan berjalan di:

```
http://localhost:3000/api
```

---

### Menjalankan Aplikasi Flutter

```bash
cd mobile
flutter pub get
flutter run
```

---

## Konsep Arsitektur

* Backend dan frontend dipisahkan dalam satu repository (monorepo)
* Flutter berperan sebagai client yang mengonsumsi API dari Next.js
* API berfungsi sebagai penyedia data produk

---

## Tujuan Pembuatan

* Memahami integrasi API dengan aplikasi mobile
* Menerapkan konsep client-server
* Memenuhi tugas praktikum/perkuliahan

---

## Author

**ClaireFearless**
