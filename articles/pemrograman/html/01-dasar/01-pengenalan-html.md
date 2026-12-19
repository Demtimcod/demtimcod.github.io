---
sidebar_position: 1
---

# Pengenalan HTML

**HTML (HyperText Markup Language)** adalah bahasa markup yang digunakan untuk membuat dan menyusun struktur halaman web. HTML menggunakan elemen-elemen seperti judul, paragraf, gambar, link, dan formulir agar browser tahu cara menampilkan konten tersebut.

## Sejarah Singkat HTML

HTML pertama kali dikembangkan oleh Tim Berners-Lee pada akhir 1980-an untuk memudahkan berbagi dokumen di web. Versi resmi pertama, HTML 1.0, dirilis pada 1993, lalu berkembang melalui HTML 2.0 (1995), HTML 3.2 (1997), dan HTML 4.01 (1999). **HTML5** (standar hidup saat ini) membawa fitur modern seperti elemen semantik, dukungan native audio/video, Canvas, dan berbagai Web API.

## Kenapa Belajar HTML?

- **Fondasi seluruh web**: setiap website, framework (React, Vue, Next.js), hingga email template pada akhirnya menghasilkan HTML.
- **Mudah dipelajari, berdampak besar**: HTML yang rapi langsung meningkatkan keterbacaan, SEO, dan aksesibilitas.
- **Pintu masuk**: menjadi dasar wajib sebelum mempelajari CSS dan JavaScript.

## Struktur Dasar Dokumen HTML5

```html title="index.html"
<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Judul Halaman</title>
  </head>
  <body>
    <h1>Ini adalah heading utama</h1>
    <p>Ini adalah paragraf pertama.</p>
    <a href="https://example.com">Ini adalah link</a>
  </body>
</html>
```

Penjelasan:
- `<!DOCTYPE html>`: memberi tahu browser bahwa dokumen menggunakan standar **HTML5**.
- `<html lang="id">`: elemen akar (*root*). Atribut `lang="id"` membantu browser dan *screen reader* mengenali bahasa konten.
- `<head>`: menyimpan metadata (encoding karakter, viewport responsif, judul tab, link CSS).
- `<meta name="viewport" ...>`: wajib agar tampilan rapi di layar ponsel.
- `<body>`: berisi seluruh konten utama yang terlihat di halaman web.
- `<h1>`, `<p>`, `<a>`: tag untuk heading, paragraf, dan tautan (*hyperlink*).
