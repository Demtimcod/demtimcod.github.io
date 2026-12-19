---
sidebar_position: 2
---

# Selector CSS

Selector menentukan elemen HTML mana yang akan menerima aturan gaya CSS.

## 1. Selector Dasar

| Nama | Contoh | Deskripsi |
| --- | --- | --- |
| Tag Selector | `h1` | Memilih semua elemen dengan tag tertentu. |
| Class Selector | `.card` | Memilih semua elemen dengan class tersebut (bisa dipakai ulang). |
| ID Selector | `#header` | Memilih elemen dengan ID unik (maksimal 1 per halaman). |
| Attribute Selector | `input[type="text"]` | Memilih elemen berdasarkan atribut tertentu. |
| Universal Selector | `*` | Memilih semua elemen di halaman. |

```css
/* Class selector (paling sering digunakan) */
.tombol-utama {
  background-color: #2563eb;
  color: white;
}

/* ID selector */
#judul-utama {
  font-size: 2rem;
}

/* Attribute selector */
input[type="text"] {
  border: 1px solid #94a3b8;
}
```

## 2. Combinators (Relasi Antar Elemen)

```css
/* Descendant: semua <p> di dalam .artikel */
.artikel p { line-height: 1.7; }

/* Direct child: hanya <li> anak langsung dari <ul> */
ul > li { list-style: disc; }

/* Adjacent sibling: <p> yang tepat berada setelah <h2> */
h2 + p { margin-top: 0; }
```

## 3. Pseudo-class & Pseudo-element

- **Pseudo-class (`:`)**: memilih elemen berdasarkan **state** tertentu (`:hover`, `:focus-visible`, `:first-child`, `:nth-child(2n)`).
- **Pseudo-element (`::`)**: menata **bagian virtual** dari elemen (`::before`, `::after`, `::placeholder`).

```css
.tombol-utama:hover {
  background-color: #1d4ed8;
}

.tombol-utama:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}

input::placeholder {
  color: #64748b;
}
```

:::tip Gunakan Class untuk Styling
Hindari menggunakan `#id` untuk styling CSS karena *specificity*-nya terlalu tinggi sehingga sulit ditimpa nanti. Simpan `id` untuk anchor link dan hubungan `<label for="...">`.
:::
