---
sidebar_position: 1
---

# Flexbox (Layout 1 Dimensi)

**Flexbox** adalah senjata utama untuk mengatur elemen dalam **satu arah** — baris horizontal (`row`) atau kolom vertikal (`column`). Cocok untuk navbar, grup tombol, perataan tengah, dan kartu sejajar.

```css
.navbar {
  display: flex;
  flex-direction: row;
  justify-content: space-between; /* sumbu utama (main axis) */
  align-items: center;            /* sumbu silang (cross axis) */
  gap: 1rem;
  flex-wrap: wrap;
}
```

## Properti Penting pada Flex Container & Item
- **`gap`**: memberi jarak antar item secara bersih tanpa trik margin negatif.
- **`justify-content`**: `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`.
- **`align-items`**: `stretch`, `center`, `flex-start`, `flex-end`.
- **`flex: 1`** (pada item): membiarkan item membesar mengisi ruang kosong yang tersedia.

## Trik Klasik: Perataan Tengah Sempurna
```css
.tengah {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100dvh;
}
```
