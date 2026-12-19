---
sidebar_position: 1
---

# Pengenalan CSS

## Apa itu CSS?

**CSS (Cascading Style Sheets)** adalah bahasa stylesheet yang digunakan untuk mengatur tampilan dan tata letak dokumen HTML. Dengan CSS, kita memisahkan **struktur konten** (HTML) dari **presentasi visual** (CSS), sehingga kode mudah dirawat dan digunakan ulang di banyak halaman.

## Struktur Dasar CSS

```css
selector {
  property: value;
}
```

| Bagian | Deskripsi |
| --- | --- |
| `selector` | Elemen HTML yang dipilih untuk diberi gaya. |
| `property` | Nama aturan visual yang ingin diubah (misal `color`, `font-size`). |
| `value` | Nilai untuk property tersebut (misal `#2563eb`, `16px`). |

## Tiga Metode Penulisan CSS

### 1. Inline CSS
Ditetapkan langsung pada tag HTML melalui atribut `style` (hindari untuk proyek besar karena sulit dirawat):
```html
<h1 style="color: red;">Ini adalah heading utama</h1>
```

### 2. Internal CSS
Diletakkan di dalam tag `<style>` di dalam `<head>` (cocok untuk satu halaman mandiri):
```html
<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <title>Internal CSS</title>
    <style>
      h1 {
        color: red;
      }
    </style>
  </head>
  <body>
    <h1>Aku merah</h1>
  </body>
</html>
```

### 3. External CSS (Rekomendasi Terbaik ✅)
Dipisahkan ke file `.css` tersendiri lalu dihubungkan dengan tag `<link>` di dalam `<head>`:

```text
├── index.html
└── style.css
```

```html title="index.html"
<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <title>External CSS</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <h1>Ini adalah Heading</h1>
    <p>Ini adalah paragraf.</p>
  </body>
</html>
```

```css title="style.css"
h1 {
  color: red;
}

p {
  font-size: 20px;
}
```

Pada materi berikutnya, kita akan mempelajari berbagai jenis **Selector CSS**.
