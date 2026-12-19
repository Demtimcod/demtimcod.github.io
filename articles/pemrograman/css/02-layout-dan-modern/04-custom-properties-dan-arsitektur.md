---
sidebar_position: 4
---

# Custom Properties (Variabel CSS) & Arsitektur

## 1. CSS Custom Properties & Dark Mode Mudah

Variabel CSS ditulis dengan awalan `--` di dalam `:root` dan dipanggil dengan `var(...)`:

```css
:root {
  --bg: #ffffff;
  --text: #0f172a;
  --primary: #2563eb;
  --radius: 0.75rem;
}

[data-theme="dark"] {
  --bg: #0f172a;
  --text: #f8fafc;
  --primary: #60a5fa;
}

body {
  background: var(--bg);
  color: var(--text);
}

.btn {
  background: var(--primary);
  border-radius: var(--radius);
}
```

## 2. Konvensi Penamaan Kelas (BEM)

Agar CSS tidak saling bertabrakan di proyek tim:
- **Block**: `.card`
- **Element**: `.card__title`, `.card__body`
- **Modifier**: `.card--featured`

## 3. Fitur CSS Modern yang Wajib Diketahui
- **CSS Nesting native**: menuliskan selector anak langsung di dalam blok parent tanpa Sass.
- **Container Queries (`@container`)**: komponen beradaptasi terhadap ukuran **container induknya**, bukan hanya lebar viewport.
- **`:has()` selector**: memilih parent berdasarkan kondisi elemen anaknya (misal `.card:has(img)`).
- **`@layer`**: mengatur prioritas stylesheet dengan sangat rapi (base, components, utilities).
