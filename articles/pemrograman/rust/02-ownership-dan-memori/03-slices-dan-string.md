---
sidebar_position: 3
---

# Slices & String di Rust

Salah satu kebingungan paling umum bagi pemula Rust adalah: **mengapa ada `String` dan `&str`?**

Jawabannya menjadi sangat jelas setelah kita memahami **slice** — yaitu *fat pointer* (pasangan `ptr` + `len`) yang meminjam sebagian contiguous memory tanpa mengambil ownership.

## 1. Perbandingan `String` vs `&str`

| Tipe | Kepemilikan | Lokasi Data | Bisa Dimutasi? |
| --- | --- | --- | --- |
| `String` | **Owned** (pemilik memori) | Heap | Ya (jika `mut`) |
| `&str` | **Borrowed** (string slice) | Heap, Stack, atau Binary (string literal) | Tidak (read-only) |

```text
s: String (di Stack)             Data UTF-8 (di Heap)
+---------+                      +---+---+---+---+---+---+---+
| ptr  ---+--------------------> | H | a | l | o |   | R | u | ...
| len: 9  |                      +---+---+---+---+---+---+---+
| cap: 9  |                        ^
+---------+                        |
                                   |
slice: &str = &s[0..4]             |
+---------+                        |
| ptr  ---+------------------------+
| len: 4  |
+---------+
```

## 2. Mengapa Parameter Fungsi Sebaiknya `&str`?

```rust title="kurang fleksibel"
fn sapa_kurang(nama: &String) {
    println!("Halo, {nama}");
}
```

```rust title="idiomatis ✅ (terima &String maupun &str literal)"
fn sapa(nama: &str) {
    println!("Halo, {nama}");
}

fn main() {
    let nama_heap = String::from("Budi");
    let nama_literal = "Siti"; // bertipe &'static str

    sapa(&nama_heap);   // bekerja otomatis lewat Deref Coercion!
    sapa(nama_literal); // bekerja langsung!
    sapa(&nama_heap[0..2]); // bahkan menerima slice sebagian!
}
```

## 3. UTF-8 di Rust (Kenapa Tidak Bisa `s[0]`?)

Di Rust, `String` dan `&str` **selalu dijamin valid UTF-8**. Satu karakter seperti `'🦀'` memakan **4 byte**, sehingga mengindeks berdasarkan byte `s[0]` berisiko membelah satu karakter di tengah!

```rust
let teks = "Halo 🦀";

// Iterasi per karakter Unicode (aman)
for c in teks.chars() {
    println!("{c}");
}

// Iterasi per byte mentah
for b in teks.bytes() {
    println!("{b}");
}
```

:::warning Waspada Slicing String
`&teks[0..6]` pada `"Halo 🦀"` akan *panic* saat runtime karena byte indeks ke-5 hingga ke-8 adalah bagian dari satu karakter emoji `'🦀'`.
:::

## 4. Array Slice (`&[T]`)

Sama seperti `&str` untuk teks, `&[T]` adalah slice generik untuk meminjam sebagian dari array `[T; N]` maupun `Vec<T>`:

```rust
fn jumlahkan(angka: &[i32]) -> i32 {
    angka.iter().sum()
}

fn main() {
    let arr = [1, 2, 3, 4, 5];
    let sebagian = &arr[1..4]; // [2, 3, 4]
    println!("Jumlah sebagian: {}", jumlahkan(sebagian));
}
```

## Ringkasan & Latihan Mini
- Gunakan `String` saat struct atau fungsi perlu **memiliki** teksnya.
- Gunakan `&str` untuk **parameter fungsi** yang hanya perlu membaca teks.
- Gunakan `&[T]` sebagai parameter fungsi alih-alih `&Vec<T>`.
- **Latihan:** Tulis fungsi `fn kata_pertama(s: &str) -> &str` yang mengembalikan kata pertama sebelum spasi (gunakan `.bytes().enumerate()` atau `.split_whitespace().next()`).
