---
sidebar_position: 1
---

# Generics & Traits

Jika Ownership adalah jiwa keamanan Rust, maka **Generics & Traits** adalah tulang punggung abstraksinya. Keduanya memungkinkan kamu menulis kode yang sangat reusable **tanpa mengorbankan performa runtime**.

## 1. Generics & Monomorphization

```rust
fn nilai_terbesar<T: PartialOrd>(daftar: &[T]) -> Option<&T> {
    let mut maks = daftar.first()?;
    for item in &daftar[1..] {
        if item > maks {
            maks = item;
        }
    }
    Some(maks)
}
```

:::info Zero-Cost Abstraction lewat Monomorphization
Saat kompilasi, Rust menghasilkan versi spesifik dari fungsi generik untuk setiap tipe konkret yang dipakai (misalnya `nilai_terbesar_i32` dan `nilai_terbesar_f64`). Artinya, **tidak ada overhead runtime**!
:::

## 2. Traits (Kontrak Perilaku)

`trait` mirip dengan *interface* di bahasa lain, tetapi lebih fleksibel — kamu bisa mengimplementasikan trait buatanmu untuk tipe yang sudah ada (selama memenuhi **Orphan Rule**: minimal *trait* atau *tipe*-nya berasal dari crate milikmu).

```rust
trait Ringkas {
    fn ringkasan(&self) -> String;

    // Default implementation
    fn cetak(&self) {
        println!("[Ringkasan] {}", self.ringkasan());
    }
}

struct Artikel {
    judul: String,
    penulis: String,
}

impl Ringkas for Artikel {
    fn ringkasan(&self) -> String {
        format!("{} oleh {}", self.judul, self.penulis)
    }
}
```

## 3. Trait Bounds (`impl Trait` & `where`)

```rust
// Sintaks ringkas
fn tampilkan(item: &impl Ringkas) {
    item.cetak();
}

// Sintaks `where` (paling bersih jika banyak bound)
fn bandingkan_dan_cetak<T, U>(a: &T, b: &U)
where
    T: Ringkas + std::fmt::Debug,
    U: Ringkas,
{
    a.cetak();
    b.cetak();
}
```

## 4. Static Dispatch vs Dynamic Dispatch (`dyn Trait`)

| Aspek | Static (`impl Trait` / `<T: Trait>`) | Dynamic (`&dyn Trait` / `Box<dyn Trait>`) |
| --- | --- | --- |
| Resolusi method | Compile-time (monomorphization) | Runtime (via **vtable**) |
| Kecepatan | Maksimal (bisa di-inline) | Sedikit overhead pointer indirection |
| Koleksi heterogen | Tidak bisa langsung (`Vec<T>` harus satu tipe) | **Bisa!** (`Vec<Box<dyn Trait>>`) |
| Ukuran binary | Bisa lebih besar (duplikasi kode) | Lebih kecil |

```rust
let koleksi: Vec<Box<dyn Ringkas>> = vec![
    Box::new(Artikel {
        judul: "Belajar Rust".into(),
        penulis: "DemtimCod".into(),
    }),
];
```

## Ringkasan & Latihan Mini
- Generics + Traits di-resolve saat kompilasi (**static dispatch**).
- Gunakan `dyn Trait` ketika butuh menyimpan berbagai tipe berbeda dalam satu koleksi.
- **Latihan:** Buat trait `HitungLuas` dengan method `fn luas(&self) -> f64`. Implementasikan untuk struct `Lingkaran` dan `Persegi`, lalu buat fungsi `fn total_luas(bentuk: &[&dyn HitungLuas]) -> f64`.
