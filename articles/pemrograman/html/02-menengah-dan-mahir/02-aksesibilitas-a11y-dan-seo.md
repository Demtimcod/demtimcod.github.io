---
sidebar_position: 2
---

# Aksesibilitas (A11y) & SEO Dasar

Web dirancang untuk **semua orang**, termasuk pengguna dengan keterbatasan penglihatan, motorik, atau koneksi lambat.

## 1. Prinsip Aksesibilitas (WCAG & ARIA)
- **Aturan Emas ARIA**: *"Jangan pakai ARIA jika elemen HTML semantik sudah ada."* Gunakan `<button>` (bukan `<div onclick="...">`) karena `<button>` otomatis mendukung fokus keyboard (`Tab`, `Enter`, `Space`).
- **Teks alternatif**: selalu beri `alt` bermakna pada gambar informatif; gunakan `alt=""` untuk gambar dekoratif.
- **Skip link**: sediakan tautan tersembunyi di awal halaman agar pengguna keyboard bisa melompati navigasi.
- **Label eksplisit**: gunakan `aria-label` pada tombol ikon saja (misalnya tombol tutup `×`).

```html
<button type="button" aria-label="Tutup menu navigasi">×</button>
```

## 2. Metadata SEO & Open Graph

Tambahkan di dalam `<head>` agar halaman tampil menarik saat dicari di Google atau dibagikan di WhatsApp/Discord/X:

```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Belajar HTML Lengkap | DemtimCod Docs</title>
  <meta
    name="description"
    content="Panduan belajar HTML5 dari dasar hingga mahir lengkap dengan semantik dan aksesibilitas."
  />

  <!-- Open Graph (media sosial) -->
  <meta property="og:title" content="Belajar HTML Lengkap" />
  <meta property="og:description" content="Panduan HTML5 modern untuk pemula hingga mahir." />
  <meta property="og:type" content="article" />
  <meta property="og:image" content="https://example.com/cover.jpg" />
</head>
```
