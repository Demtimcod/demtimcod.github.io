---
sidebar_position: 3
---

# Atribut, Teks, Link & Media

## 1. Atribut HTML

Atribut memberikan informasi tambahan pada elemen dan selalu ditulis di dalam **tag pembuka** dengan format `nama="nilai"`.

```html
<a href="https://demtimcod.github.io" target="_blank" rel="noopener noreferrer">
  Kunjungi DemtimCod
</a>
```

Atribut global yang sering dipakai: `id` (unik per halaman), `class` (bisa dipakai banyak elemen), `title`, `hidden`, `data-*` (metadata kustom).

:::warning Keamanan `target="_blank"`
Saat membuka tautan ke situs eksternal di tab baru, biasakan menambahkan `rel="noopener noreferrer"` untuk menjaga privasi dan keamanan tab asal.
:::

## 2. Hierarki Heading & Format Teks

Gunakan `<h1>` hanya **satu kali** sebagai judul utama halaman, lalu lanjutkan berurutan (`<h2>` → `<h3>`) tanpa melompati level:

```html
<h1>Judul Utama Artikel</h1>
<h2>Sub Judul Bagian</h2>
<p>Teks <strong>penting secara semantik</strong> dan <em>ditekankan</em>.</p>
<blockquote>Kutipan penting dari narasumber.</blockquote>
<p>Gunakan tag <code>console.log()</code> untuk debugging.</p>
```

## 3. Gambar, Audio & Video

```html
<!-- Gambar wajib memiliki alt yang deskriptif -->
<figure>
  <img
    src="images/koding.jpg"
    alt="Developer menulis kode di laptop"
    width="800"
    height="450"
    loading="lazy"
  />
  <figcaption>Ilustrasi sesi belajar pemrograman.</figcaption>
</figure>

<!-- Audio & Video native HTML5 -->
<video controls width="640" poster="thumb.jpg">
  <source src="tutorial.mp4" type="video/mp4" />
  Browser Anda tidak mendukung elemen video.
</video>
```

:::tip Hindari Layout Shift (CLS)
Selalu cantumkan `width` dan `height` pada `<img>` agar browser dapat menyiapkan ruang sebelum gambar selesai diunduh.
:::
