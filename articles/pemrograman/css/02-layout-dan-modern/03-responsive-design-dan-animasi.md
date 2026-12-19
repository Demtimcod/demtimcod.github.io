---
sidebar_position: 3
---

# Responsive Design, Transisi & Animasi

## 1. Pendekatan Mobile-First (`@media`)

Mulailah menulis gaya dasar untuk layar ponsel, lalu tambahkan penyesuaian untuk layar lebih besar dengan `min-width`:

```css
.layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
  .layout {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .layout {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

## 2. Transisi & Animasi Halus (GPU-Friendly)

Untuk performa 60fps, prioritaskan menganimasikan **`transform`** dan **`opacity`** (hindari menganimasikan `width`, `height`, atau `top`/`left`).

```css
.kartu {
  transition: transform 200ms ease, box-shadow 200ms ease;
}

.kartu:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

/* Hormati preferensi pengguna yang sensitif terhadap gerakan! */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
