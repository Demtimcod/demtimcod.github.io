---
sidebar_position: 2
---

# Enum & Pattern Matching

Jika `struct` merepresentasikan konsep **"DAN"** (seorang pengguna punya nama *dan* umur), maka `enum` di Rust merepresentasikan **"ATAU"** (*Algebraic Data Type* / *tagged union*). Keunggulannya: setiap varian enum bisa membawa **data yang berbeda-beda**.

## 1. Enum dengan Data Payload

```rust
enum Pesan {
    Keluar,                      // tanpa data
    Pindah { x: i32, y: i32 },   // seperti struct
    Teks(String),                // seperti tuple
    Warna(u8, u8, u8),           // tuple 3 elemen
}

impl Pesan {
    fn proses(&self) {
        match self {
            Pesan::Keluar => println!("Keluar dari aplikasi"),
            Pesan::Pindah { x, y } => println!("Pindah ke ({x}, {y})"),
            Pesan::Teks(isi) => println!("Pesan: {isi}"),
            Pesan::Warna(r, g, b) => println!("RGB({r}, {g}, {b})"),
        }
    }
}
```

## 2. Tidak Ada `null` — Gunakan `Option<T>`

Rust tidak memiliki `null`. Untuk menyatakan nilai yang **mungkin ada atau tidak ada**, standard library menyediakan:

```rust
enum Option<T> {
    Some(T),
    None,
}
```

```rust
fn cari_angka_genap(daftar: &[i32]) -> Option<i32> {
    for &n in daftar {
        if n % 2 == 0 {
            return Some(n);
        }
    }
    None
}

fn main() {
    let data = [1, 3, 5, 8, 9];
    match cari_angka_genap(&data) {
        Some(angka) => println!("Ditemukan angka genap: {angka}"),
        None => println!("Tidak ada angka genap"),
    }
}
```

## 3. `match` Bersifat Exhaustive

Compiler **mewajibkan** semua varian ditangani. Jika ada satu varian baru ditambahkan ke enum, compiler akan langsung menunjukkan semua titik `match` yang perlu diperbarui.

Gunakan `_` sebagai *wildcard* jika ingin menangani semua sisa kasus:

```rust
match angka {
    1 => println!("Satu"),
    2 | 3 => println!("Dua atau tiga"),
    4..=10 => println!("Antara 4 sampai 10"),
    x if x > 10 => println!("Lebih dari 10: {x}"), // match guard
    _ => println!("Lainnya"),
}
```

## 4. `if let` & `let else` (Gaya Ringkas)

Jika kamu hanya peduli pada **satu varian**:

```rust
let nilai: Option<i32> = Some(42);

// if let
if let Some(n) = nilai {
    println!("Nilainya adalah {n}");
}

// let else (Rust 1.65+) — sangat rapi untuk early return!
let Some(n) = nilai else {
    println!("Nilai kosong, kembali.");
    return;
};
println!("Lanjut memproses {n}");
```

## Ringkasan & Latihan Mini
- Enum Rust mampu menyimpan data berbeda di setiap varian.
- `Option<T>` menggantikan `null` sehingga *null pointer exception* mustahil terjadi.
- `let else` menjaga kode tetap datar tanpa nested `match` berlebihan.
- **Latihan:** Buat enum `StatusOrder` dengan varian `Pending`, `Diproses(String)`, `Selesai { total: u64 }`, dan `Dibatalkan { alasan: String }`. Tulis fungsi untuk memformat setiap status menjadi pesan ramah pengguna.
