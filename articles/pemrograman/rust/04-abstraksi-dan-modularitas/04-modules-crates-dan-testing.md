---
sidebar_position: 4
---

# Modules, Crates, Workspaces & Testing

Saat proyekmu berkembang dari satu file `main.rs` menjadi aplikasi produksi, kamu perlu mengorganisasi kode dengan **module system** dan menjamin kualitasnya dengan **testing bawaan Cargo**.

## 1. Hierarki Module System

- **Package**: satu proyek Cargo (punya satu `Cargo.toml`).
- **Crate**: unit kompilasi terkecil (binary crate `src/main.rs` atau library crate `src/lib.rs`).
- **Module (`mod`)**: mengelompokkan kode di dalam crate dan mengatur **visibilitas** (`pub` vs private).

Secara default, **semua item di Rust bersifat private**. Tambahkan `pub` untuk mengeksposnya ke luar modul.

```text
src/
├── main.rs        # crate root (binary)
├── lib.rs         # crate root (library)
└── math/
    ├── mod.rs     # atau gunakan src/math.rs (gaya modern Rust 2018+)
    └── dasar.rs
```

```rust title="src/lib.rs"
pub mod math {
    pub fn tambah(a: i32, b: i32) -> i32 {
        a + b
    }
}
```

## 2. Cargo Workspaces (Untuk Monorepo / Proyek Besar)

```toml title="Cargo.toml (root)"
[workspace]
resolver = "2"
members = [
    "crates/core",
    "crates/cli",
    "crates/server",
]
```

Keuntungan: semua sub-crate berbagi satu `Cargo.lock` dan satu folder `target/`, mempercepat kompilasi secara drastis.

## 3. Pengujian Bawaan (`cargo test`)

Rust menyediakan 3 jenis pengujian langsung tanpa library tambahan:
1. **Unit test**: di dalam file yang sama dengan `#[cfg(test)] mod tests`.
2. **Integration test**: file terpisah di folder `tests/`.
3. **Doc test**: contoh kode di dalam komentar `///` ikut dikompilasi dan diuji!

```rust
/// Menjumlahkan dua angka.
///
/// # Contoh
/// ```
/// assert_eq!(my_crate::tambah(2, 3), 5);
/// ```
pub fn tambah(a: i32, b: i32) -> i32 {
    a + b
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn uji_tambah() {
        assert_eq!(tambah(2, 3), 5);
    }

    #[test]
    #[should_panic]
    fn uji_panic() {
        panic!("memang diharapkan panic");
    }
}
```

Jalankan dengan `cargo test`.

## Ringkasan & Checkpoint Tahap 4
Kamu siap naik ke **Tahap 5: Smart Pointers & Concurrency** jika sudah nyaman dengan:
- [ ] Menulis generic function/struct dengan trait bounds & memahami `dyn Trait`
- [ ] Membaca & memperbaiki anotasi lifetime dasar `'a`
- [ ] Memakai closure & iterator chaining (`map`, `filter`, `fold`, `collect`)
- [ ] Memisahkan kode ke modul `pub` dan menulis unit test
