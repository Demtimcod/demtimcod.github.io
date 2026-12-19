---
sidebar_position: 2
---

# Tipe Data & Operasi

Rust adalah bahasa **statically typed** — setiap nilai harus diketahui tipenya saat kompilasi. Namun Rust punya *type inference* yang kuat, sehingga kamu hanya perlu menuliskan tipe secara eksplisit saat konteksnya ambigu.

Tipe data dasar di Rust terbagi menjadi dua kelompok: **Scalar** (nilai tunggal) dan **Compound** (kumpulan nilai).

## 1. Tipe Scalar

### a. Integer (Bilangan Bulat)

| Panjang Bit | Signed (bisa negatif) | Unsigned (non-negatif) |
| --- | --- | --- |
| 8-bit | `i8` | `u8` |
| 16-bit | `i16` | `u16` |
| 32-bit (default) | `i32` | `u32` |
| 64-bit | `i64` | `u64` |
| 128-bit | `i128` | `u128` |
| Arsitektur CPU | `isize` | `usize` |

Gunakan `usize` untuk indeks array/slice dan ukuran koleksi (karena mengikuti arsitektur 32-bit atau 64-bit).

```rust
let desimal = 98_222;      // underscore untuk keterbacaan
let hex = 0xff;            // heksadesimal
let oktal = 0o77;          // oktal
let biner = 0b1111_0000;   // biner
let byte = b'A';           // u8
```

:::info Perilaku Integer Overflow
- Mode **debug** (`cargo run`): program akan *panic* jika terjadi overflow (misal `u8` bernilai `255 + 1`).
- Mode **release** (`cargo run --release`): melakukan *two's complement wrapping* (`255 + 1` menjadi `0`).

Jika kamu ingin perilaku eksplisit, gunakan method seperti `.wrapping_add()`, `.checked_add()`, atau `.saturating_add()`.
:::

### b. Floating-Point (Desimal)
- `f64` (default, presisi ganda — direkomendasikan)
- `f32` (presisi tunggal)

```rust
let pi = 3.14159;      // f64
let suhu: f32 = 36.5;  // f32
```

### c. Boolean (`bool`) & Karakter (`char`)
- `bool`: `true` atau `false` (1 byte).
- `char`: satu nilai **Unicode Scalar Value** (4 byte!), ditulis dengan **kutip tunggal** `'a'`. Bisa menyimpan huruf, aksen, bahkan emoji.

```rust
let aktif: bool = true;
let huruf: char = 'Z';
let emoji: char = '🦀';
```

## 2. Operasi Dasar & Konversi Tipe (`as`)

Rust **tidak** melakukan konversi tipe numerik secara implisit. Ini mencegah bug presisi tersembunyi.

```rust title="konversi eksplisit ✅"
fn main() {
    let a: i32 = 10;
    let b: f64 = 2.5;
    let hasil = (a as f64) * b;
    println!("Hasil: {hasil}");
}
```

```rust title="tanpa konversi ❌"
let a: i32 = 10;
let b: f64 = 2.5;
let hasil = a * b; // ERROR: cannot multiply `i32` by `f64`
```

## 3. Tipe Compound

### a. Tuple
Mengelompokkan beberapa nilai dengan tipe yang **boleh berbeda**. Ukurannya tetap (*fixed size*).

```rust
fn main() {
    let pengguna: (&str, i32, bool) = ("Budi", 25, true);

    // Destructuring
    let (nama, umur, aktif) = pengguna;
    println!("{nama}, {umur} tahun, aktif: {aktif}");

    // Akses dengan titik dan indeks
    println!("Nama: {}", pengguna.0);
}
```

Tuple kosong `()` disebut **unit type** — merepresentasikan "tidak ada nilai bermakna".

### b. Array
Menyimpan beberapa nilai dengan tipe yang **harus sama** dan ukuran **tetap** di dalam Stack.

```rust
fn main() {
    let angka: [i32; 5] = [10, 20, 30, 40, 50];
    let nol_semua = [0; 4]; // sama dengan [0, 0, 0, 0]

    println!("Elemen pertama: {}", angka[0]);
    println!("Panjang array: {}", nol_semua.len());
}
```

:::warning Bounds Checking saat Runtime
Berbeda dengan C/C++ yang bisa membaca memori acak (*buffer overflow*), jika kamu mengakses `angka[10]`, Rust langsung menghentikan program dengan *panic* sehingga memori tetap aman.
:::

## Ringkasan & Latihan Mini
- Rust tidak pernah mengonversi tipe angka secara diam-diam — selalu eksplisit.
- `char` di Rust berukuran 4 byte (Unicode), bukan 1 byte seperti di C.
- Tuple untuk nilai campuran berjumlah tetap; Array untuk nilai sejenis berjumlah tetap di Stack.
- **Latihan:** Buat tuple `(nama_produk, harga_satuan_f64, jumlah_u32)`, hitung total harga dengan konversi tipe eksplisit, lalu tampilkan.
