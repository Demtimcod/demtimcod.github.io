---
sidebar_position: 4
---

# Mini-Project Dasar: Konverter Suhu CLI

Sebelum masuk ke topik besar **Ownership**, mari kita kunci pemahaman Tahap 1 dengan membangun satu program CLI lengkap yang membaca input pengguna dari terminal, melakukan parsing, memvalidasi error sederhana, dan memakai `loop` + fungsi.

## Tujuan Proyek
Membuat program terminal interaktif untuk mengonversi suhu antara **Celsius**, **Fahrenheit**, dan **Kelvin**.

## Kode Lengkap

Buat proyek baru dengan `cargo new konverter_suhu`, lalu isi `src/main.rs`:

```rust title="src/main.rs"
use std::io;

fn celsius_ke_fahrenheit(c: f64) -> f64 {
    (c * 9.0 / 5.0) + 32.0
}

fn celsius_ke_kelvin(c: f64) -> f64 {
    c + 273.15
}

fn baca_baris() -> String {
    let mut input = String::new();
    io::stdin()
        .read_line(&mut input)
        .expect("Gagal membaca input dari terminal");
    input.trim().to_string()
}

fn main() {
    println!("=== Konverter Suhu Rust CLI ===");

    loop {
        println!("\nMasukkan suhu dalam Celsius (atau ketik 'q' untuk keluar):");
        let teks = baca_baris();

        if teks.eq_ignore_ascii_case("q") {
            println!("Sampai jumpa!");
            break;
        }

        let celsius: f64 = match teks.parse() {
            Ok(angka) => angka,
            Err(_) => {
                println!("Input tidak valid! Harap masukkan angka.");
                continue;
            }
        };

        let fahrenheit = celsius_ke_fahrenheit(celsius);
        let kelvin = celsius_ke_kelvin(celsius);

        println!("{celsius:.2}°C = {fahrenheit:.2}°F = {kelvin:.2}K");
    }
}
```

Jalankan dengan:

```bash
cargo run
```

## Hal Penting yang Baru Kamu Rasakan
1. `String::new()` dan `read_line(&mut input)` — kita meminjamkan variabel secara mutable (`&mut`). Ini akan kita bedah tuntas di **Tahap 2**.
2. `match teks.parse()` mengembalikan `Ok(angka)` atau `Err(_)` — Rust memaksa kita menangani kemungkinan input bukan angka. Ini akan kita bedah di **Tahap 3**.
3. Format cetak `{celsius:.2}` menampilkan 2 angka di belakang koma.

## Tantangan Tambahan (Opsional)
1. Tambahkan menu pilihan: `(1) C -> F`, `(2) F -> C`, `(3) C -> K`.
2. Tolak suhu di bawah *absolute zero* (`-273.15°C`).

## Checkpoint Tahap 1
Kamu siap lanjut ke **Tahap 2: Ownership & Memori** jika kamu sudah nyaman dengan:
- [ ] Perbedaan `let`, `let mut`, `const`, dan shadowing
- [ ] Memilih tipe integer/float/bool/char/tuple/array yang tepat
- [ ] Membedakan statement dan expression (penggunaan `;`)
- [ ] Menulis fungsi dan kontrol alur `if`, `loop`, `while`, `for`
