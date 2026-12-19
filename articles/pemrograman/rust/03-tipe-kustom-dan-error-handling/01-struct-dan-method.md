---
sidebar_position: 1
---

# Struct & Method

`struct` memungkinkan kita mengelompokkan data yang saling berhubungan menjadi satu tipe kustom yang bermakna. Rust tidak memakai class/inheritance tradisional — alih-alih, Rust menggunakan **struct + trait + komposisi**.

## 1. Tiga Jenis Struct

```rust
// 1. Named struct (paling umum)
#[derive(Debug, Clone)]
struct Pengguna {
    nama: String,
    umur: u8,
    aktif: bool,
}

// 2. Tuple struct (berguna untuk membungkus tipe -> Newtype pattern)
struct Koordinat(f64, f64);

// 3. Unit-like struct (tanpa field, berguna untuk marker trait)
struct PenandaKosong;
```

Gunakan *struct update syntax* `..lama` untuk menyalin field lain:

```rust
let p1 = Pengguna {
    nama: String::from("Andi"),
    umur: 24,
    aktif: true,
};

let p2 = Pengguna {
    nama: String::from("Rina"),
    ..p1 // umur & aktif disalin dari p1
};
```

## 2. Blok `impl`, Method & Associated Function

Di dalam `impl`, parameter pertama menentukan bagaimana method berinteraksi dengan ownership:
- `&self` → meminjam secara immutable (paling umum untuk membaca).
- `&mut self` → meminjam secara mutable (untuk mengubah state).
- `self` → mengambil ownership (biasanya untuk transformasi/konsumsi objek).
- Tanpa `self` → **associated function** (sering dipakai sebagai constructor `new`, dipanggil dengan `::`).

```rust
#[derive(Debug)]
struct PersegiPanjang {
    lebar: f64,
    tinggi: f64,
}

impl PersegiPanjang {
    // Associated function (constructor konvensional)
    fn new(lebar: f64, tinggi: f64) -> Self {
        Self { lebar, tinggi }
    }

    // Method baca-saja
    fn luas(&self) -> f64 {
        self.lebar * self.tinggi
    }

    // Method yang memodifikasi state
    fn skala(&mut self, faktor: f64) {
        self.lebar *= faktor;
        self.tinggi *= faktor;
    }

    // Method yang mengonsumsi self
    fn jadi_tuple(self) -> (f64, f64) {
        (self.lebar, self.tinggi)
    }
}

fn main() {
    let mut pp = PersegiPanjang::new(4.0, 3.0);
    println!("Luas awal: {}", pp.luas());
    pp.skala(2.0);
    println!("Luas setelah skala: {} ({pp:?})", pp.luas());
}
```

## Ringkasan & Latihan Mini
- `#[derive(Debug)]` memungkinkan struct dicetak dengan `{:?}` atau `{:#?}`.
- Pilih `&self` secara default; gunakan `&mut self` hanya saat perlu mutasi, dan `self` saat ingin memindahkan/mengonsumsi nilai.
- **Latihan:** Buat struct `RekeningBank` dengan field `pemilik: String` dan `saldo: f64`. Tambahkan method `setor(&mut self, jumlah: f64)`, `tarik(&mut self, jumlah: f64) -> bool`, dan `cek_saldo(&self) -> f64`.
