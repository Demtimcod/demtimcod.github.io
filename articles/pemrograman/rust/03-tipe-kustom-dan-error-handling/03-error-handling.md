---
sidebar_position: 3
---

# Error Handling: `Result`, `?` & `panic!`

Rust tidak menggunakan `try/catch` exceptions. Sebaliknya, Rust memperlakukan error sebagai **nilai yang eksplisit** dalam sistem tipe.

## 1. Kapan `panic!` vs `Result<T, E>`?

- **`panic!`** (unrecoverable error): bug program yang tidak seharusnya terjadi (misalnya melanggar invarian internal, indeks di luar batas).
- **`Result<T, E>`** (recoverable error): kegagalan yang memang mungkin terjadi di dunia nyata (file tidak ditemukan, input user salah, koneksi jaringan putus).

```rust
enum Result<T, E> {
    Ok(T),
    Err(E),
}
```

## 2. Operator `?` (Propagasi Error yang Elegan)

Alih-alih menulis `match` berulang-ulang untuk meneruskan error ke pemanggil, gunakan operator **`?`**:

```rust
use std::fs::File;
use std::io::{self, Read};

fn baca_file(path: &str) -> Result<String, io::Error> {
    let mut file = File::open(path)?; // jika Err, langsung return Err!
    let mut isi = String::new();
    file.read_to_string(&mut isi)?;   // jika Err, langsung return Err!
    Ok(isi)
}
```

Bahkan `std::fs::read_to_string(path)` melakukan hal tersebut dalam satu baris.

:::tip Kapan Boleh Pakai `.unwrap()` dan `.expect()`?
- Saat menulis **prototipe cepat**, **unit test**, atau **contoh belajar**.
- Saat kamu 100% yakin nilai tidak mungkin `Err`/`None` (lebih baik gunakan `.expect("alasan mengapa ini tidak mungkin gagal")`).
- **Hindari** `.unwrap()` di jalur kode produksi yang menerima input eksternal.
:::

## 3. Combinator pada `Option` & `Result`

Combinator membuat transformasi nilai lebih ringkas dan fungsional:

```rust
fn parse_dan_kali_dua(s: &str) -> Result<i32, std::num::ParseIntError> {
    s.trim()
        .parse::<i32>()
        .map(|angka| angka * 2) // hanya berjalan jika Ok
}

fn ambil_port(env_val: Option<&str>) -> u16 {
    env_val
        .and_then(|s| s.parse().ok())
        .unwrap_or(8080) // nilai default jika None/gagal
}
```

## 4. Standar Industri di Ekosistem Rust

Saat proyekmu membesar dan punya banyak tipe error berbeda, ekosistem Rust memiliki dua crate standar:
- **`thiserror`**: terbaik untuk **library** — memudahkan membuat enum error kustom dengan `#[derive(Error)]`.
- **`anyhow`**: terbaik untuk **aplikasi/CLI/service** — menyediakan `anyhow::Result<T>` dengan konteks error (`.context("gagal memuat config")`).

## Ringkasan & Latihan Mini
- Perlakukan error yang dapat dipulihkan sebagai data dengan `Result<T, E>`.
- Operator `?` meneruskan error secara bersih ke pemanggil.
- **Latihan:** Buat fungsi `fn bagi(a: f64, b: f64) -> Result<f64, String>` yang mengembalikan `Err("Pembagi tidak boleh nol".into())` jika `b == 0.0`, lalu panggil menggunakan `match` dan combinator `.unwrap_or()`.
