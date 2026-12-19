---
sidebar_position: 3
---

# Performa, Gambar Responsif & Best Practices

## 1. Gambar Responsif (`srcset` & `<picture>`)

Kirim ukuran gambar sesuai layar perangkat agar halaman cepat dibuka di ponsel:

```html
<img
  src="hero-800.jpg"
  srcset="hero-400.jpg 400w, hero-800.jpg 800w, hero-1600.jpg 1600w"
  sizes="(max-width: 600px) 400px, (max-width: 1024px) 800px, 1600px"
  alt="Banner utama"
  loading="lazy"
  decoding="async"
/>
```

## 2. Optimasi Muat Script & Resource Hints

- Letakkan `<script src="app.js" defer></script>` di `<head>` agar JS diunduh paralel tanpa memblokir rendering HTML.
- Gunakan `rel="preconnect"` untuk domain penting (misalnya CDN font).

## 3. Checklist HTML Siap Produksi
- [ ] Memiliki `<!DOCTYPE html>`, `<html lang="id">`, `charset`, dan `viewport`
- [ ] Hanya satu `<h1>` per halaman dan urutan heading tidak melompat
- [ ] Semua gambar punya `alt`, `width`, `height`, serta `loading="lazy"` untuk gambar di bawah layar pertama
- [ ] Semua `<input>` terhubung dengan `<label for="...">`
- [ ] Menggunakan elemen semantik (`header`, `nav`, `main`, `article`, `footer`)
- [ ] Lulus audit **Lighthouse** (Accessibility & SEO) di Chrome DevTools
