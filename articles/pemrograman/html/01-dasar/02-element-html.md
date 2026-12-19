---
sidebar_position: 2
---

# Elemen HTML

Elemen HTML adalah blok bangunan utama halaman web. Umumnya, sebuah elemen terdiri dari **tag pembuka**, **konten**, dan **tag penutup**.

```html
<p>Ini adalah paragraf.</p>
```

| Start Tag | Element Content | End Tag |
| --- | :---: | --- |
| `<p>` | Ini adalah paragraf | `</p>` |
| `<h1>` | Ini adalah heading | `</h1>` |
| `<br />` | *(tidak ada)* | *(tidak ada)* |

:::tip Void Elements (Elemen Kosong)
Beberapa elemen tidak memiliki konten maupun tag penutup — contohnya `<br>`, `<hr>`, `<img>`, `<input>`, dan `<meta>`. Di HTML5, menulis `<br>` maupun `<br />` sama-sama valid.
:::

## Elemen HTML Bersarang (Nesting)

Elemen HTML dapat berisi elemen lain di dalamnya. Pastikan urutan penutupan tag selalu benar (**last opened, first closed**):

```html title="benar ✅"
<p>Ini adalah teks <strong>sangat penting</strong> di paragraf.</p>
```

```html title="salah ❌ (tag bersilangan)"
<p>Ini adalah teks <strong>sangat penting</p> di paragraf.</strong>
```

## Jangan Melewatkan Tag Penutup

Walaupun browser terkadang masih bisa menampilkan halaman saat tag penutup lupa ditulis, hal ini bisa menyebabkan tata letak rusak dan sulit di-debug. Selalu tutup tag non-void dengan disiplin.

## Block-level vs Inline Elements

| Jenis | Perilaku | Contoh |
| --- | --- | --- |
| **Block** | Memulai baris baru dan mengambil lebar penuh parent | `<div>`, `<p>`, `<h1>`–`<h6>`, `<section>`, `<ul>` |
| **Inline** | Mengalir sebaris dengan teks, hanya selebar kontennya | `<span>`, `<a>`, `<strong>`, `<em>`, `<img>` |

## Huruf Kecil & Konvensi

Tag HTML tidak peka huruf besar/kecil (`<P>` sama dengan `<p>`), namun standar industri modern mewajibkan **huruf kecil** agar konsisten dan bersih.
