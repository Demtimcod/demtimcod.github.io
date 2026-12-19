---
sidebar_position: 4
---

# Cascade, Specificity & Warna Modern

## 1. Bagaimana Browser Memilih Aturan yang Menang?

Saat beberapa aturan CSS menargetkan elemen yang sama, browser memutus pemenang berdasarkan:
1. **Specificity** (bobot selector):
   - Inline style (`style="..."`): `(1, 0, 0)`
   - ID (`#id`): `(0, 1, 0)`
   - Class / Attribute / Pseudo-class (`.btn`, `:hover`): `(0, 0, 1)` — nilai sama dengan `(0, 1, 0)` di kolom class
   - Tag / Pseudo-element (`p`, `::before`): paling rendah
2. **Urutan sumber (Source Order)**: jika specificity sama, aturan yang ditulis **paling bawah** yang menang.

:::danger Hindari `!important`
Gunakan `!important` hanya untuk utilitas darurat. Terlalu banyak `!important` membuat stylesheet sulit diprediksi dan di-debug.
:::

## 2. Warna & Tipografi yang Nyaman Dibaca

```css
body {
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  line-height: 1.6;
  color: #1e293b;
  background-color: #f8fafc;
}

.kontainer-teks {
  max-width: 65ch; /* panjang baris ideal 45-75 karakter */
}
```

Pastikan rasio kontras teks dan latar memenuhi standar aksesibilitas minimal **4.5:1** untuk teks normal (bisa dicek langsung di Chrome DevTools).
