---
sidebar_position: 2
---

# CSS Grid (Layout 2 Dimensi)

Jika Flexbox untuk 1 dimensi (baris *atau* kolom), **CSS Grid** dirancang untuk **2 dimensi sekaligus** (baris *dan* kolom).

## Grid Kartu Responsif Tanpa Media Query!

Salah satu pola CSS modern paling ampuh:

```css
.grid-kartu {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}
```

Artinya: *"Buat sebanyak mungkin kolom berukuran minimal `260px` yang muat di layar, dan bagi sisa ruang secara merata (`1fr`)."*

## Layout Halaman Penuh dengan `grid-template-areas`

```css
.layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
  min-height: 100dvh;
}

header  { grid-area: header; }
aside   { grid-area: sidebar; }
main    { grid-area: main; }
footer  { grid-area: footer; }
```

## Kapan Pakai Flexbox vs Grid?
- **Flexbox**: komponen kecil/sebaris (navbar, tombol, badge, menu, toolbar).
- **Grid**: kerangka halaman besar, galeri foto, dashboard, daftar kartu.
