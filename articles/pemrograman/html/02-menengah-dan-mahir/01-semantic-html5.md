---
sidebar_position: 1
---

# Semantic HTML5

Salah satu ciri developer HTML tingkat lanjut adalah **berhenti menumpuk `<div>` untuk segalanya** (*div soup*). **Semantic HTML** menggunakan tag yang menjelaskan **makna** konten di dalamnya.

## Perbandingan Non-Semantic vs Semantic

```html title="kurang baik ❌ (div soup)"
<div class="header">...</div>
<div class="nav">...</div>
<div class="main">
  <div class="article">...</div>
</div>
<div class="footer">...</div>
```

```html title="semantic HTML5 ✅"
<body>
  <header>
    <nav aria-label="Navigasi Utama">
      <a href="/">Beranda</a>
      <a href="/artikel">Artikel</a>
    </nav>
  </header>

  <main>
    <article>
      <h1>Judul Artikel</h1>
      <section>
        <h2>Pembahasan</h2>
        <p>Konten utama artikel...</p>
      </section>
    </article>

    <aside>
      <h2>Artikel Terkait</h2>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 DemtimCod</p>
  </footer>
</body>
```

## Manfaat Semantic HTML
1. **SEO lebih kuat**: mesin pencari lebih akurat memahami struktur dan topik utama halaman.
2. **Aksesibilitas**: pengguna *screen reader* dapat langsung melompat ke landmark `<main>`, `<nav>`, atau `<footer>`.
3. **Kode mudah dirawat**: tim langsung tahu peran setiap bagian halaman tanpa menebak nama class.

## Elemen Semantik Tambahan
- `<details>` dan `<summary>`: membuat *accordion* interaktif **tanpa JavaScript**!
- `<dialog>`: komponen modal bawaan browser.
- `<time datetime="2026-12-19">19 Des 2026</time>`: format tanggal yang dapat dibaca mesin.
