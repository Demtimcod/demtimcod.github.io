---
sidebar_position: 3
---

# Box Model & Satuan Ukuran CSS

Setiap elemen HTML di browser pada dasarnya adalah sebuah **kotak persegi panjang** yang terdiri dari 4 lapisan:

```text
+-----------------------------------+
|              Margin               |  (jarak di luar border)
|  +-----------------------------+  |
|  |           Border            |  |  (garis tepi)
|  |  +-----------------------+  |  |
|  |  |        Padding        |  |  |  (jarak di dalam border)
|  |  |  +-----------------+  |  |  |
|  |  |  |     Content     |  |  |  |  (teks / gambar)
|  |  |  +-----------------+  |  |  |
|  |  +-----------------------+  |  |
|  +-----------------------------+  |
+-----------------------------------+
```

## Wajib di Awal Proyek: `box-sizing: border-box`

Secara default (`content-box`), `padding` dan `border` akan **menambah** lebar total elemen sehingga layout sering melebar keluar batas. Selalu pasang reset ini:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

Dengan `border-box`, jika kamu menulis `width: 300px; padding: 20px;`, lebar total kotak **tetap 300px**.

## Satuan Ukuran CSS yang Tepat

| Satuan | Jenis | Kapan Dipakai? |
| --- | --- | --- |
| `px` | Absolut | Border tipis (`1px`), bayangan kecil |
| `rem` | Relatif ke `<html>` font-size (default `16px`) | **Font-size, padding, margin, spacing konsisten** |
| `em` | Relatif ke font-size elemen induk | Elemen yang skalanya ikut teks di dalamnya |
| `%` | Relatif ke parent | Lebar kolom/container fleksibel |
| `vw` / `vh` / `dvh` | Relatif ke viewport | Hero full-height (`min-height: 100dvh`) |
| `clamp()` | Fluida (min, ideal, max) | Tipografi responsif tanpa media query |

```css
h1 {
  font-size: clamp(1.75rem, 4vw, 3rem);
}
```
