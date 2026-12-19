---
sidebar_position: 4
---

# Performa, Memory Layout & Profiling

Menulis Rust tidak otomatis membuat kodemu yang tercepat jika terjadi alokasi heap berlebihan atau *cache miss*. Di tahap Expert, kita mengukur dulu baru mengoptimalkan.

## 1. Memory Layout, Alignment & Padding

Compiler Rust boleh mengurutkan ulang field struct untuk meminimalkan *padding* (ruang kosong). Lihat contoh ukuran struct:

```rust
struct TidakOptimal(u8, u64, u8); // Rust mengurutkan otomatis menjadi 16 byte!

#[repr(C)]
struct UrutanC(u8, u64, u8);      // Urutan dipaksa seperti C -> 24 byte (banyak padding!)
```

Gunakan `#[repr(C)]` hanya saat berinteraksi dengan **FFI / protokol biner / hardware**.

## 2. Checklist Optimasi Idiomatis di Rust
1. **Hindari `.clone()` yang tidak perlu** — pinjam dengan `&str`, `&[T]`, atau gunakan `Cow<'a, B>`.
2. **Pre-alokasi kapasitas** — gunakan `Vec::with_capacity(n)` atau `String::with_capacity(n)` jika ukuran akhir kira-kira sudah diketahui.
3. **Reuse buffer di dalam loop** — panggil `buf.clear()` di dalam loop alih-alih membuat `String::new()` berulang kali.
4. **Pilih allocator cepat** (opsional) — seperti `mimalloc` atau `jemalloc` untuk beban kerja alokasi tinggi.
5. **Ukur dengan `criterion`**, jangan menebak!

## 3. Konfigurasi `Cargo.toml` untuk Binary Produksi

```toml title="Cargo.toml"
[profile.release]
opt-level = 3
lto = "thin"         # Link-Time Optimization (atau "fat" untuk performa puncak)
codegen-units = 1    # Optimasi lintas modul maksimal (build lebih lambat)
strip = true         # Buang simbol debug untuk ukuran binary lebih kecil
```

## 4. Tools Profiling Ekosistem Rust
- **Benchmarking**: `cargo bench` dengan crate **`criterion`**.
- **CPU Profiling**: **`cargo-flamegraph`** (`cargo flamegraph`) untuk melihat *hot path* secara visual.
- **Ukuran Binary**: `cargo bloat` untuk mengetahui fungsi/crate mana yang paling memakan ruang.
