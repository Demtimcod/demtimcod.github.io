---
sidebar_position: 1
---

# Kurikulum & Pengenalan Rust

Selamat datang di jalur belajar **Rust dari Dasar hingga Expert**. Materi ini dirancang bukan sekadar sebagai daftar sintaks, melainkan dengan pendekatan **Progressive Mental Model Scaffolding** — setiap konsep baru dibangun tepat di atas model mental yang sudah kamu kuasai sebelumnya.

## Mengapa Belajar Rust?

Rust adalah bahasa pemrograman sistem modern yang menyelesaikan dilema klasik antara **kecepatan** dan **keamanan memori**:

| Bahasa | Performa | Keamanan Memori | Mekanisme |
| --- | --- | --- | --- |
| C / C++ | Sangat tinggi | Manual (rawan bug) | Programmer mengelola sendiri |
| Java / Go / Python | Tinggi–Menengah | Aman | Garbage Collector (GC) saat runtime |
| **Rust** | **Sangat tinggi** | **Aman (compile-time)** | **Ownership & Borrow Checker** |

Tiga pilar utama Rust:
1. **Memory Safety tanpa Garbage Collector** — tidak ada *null pointer*, *use-after-free*, atau *double free*.
2. **Zero-Cost Abstractions** — menulis kode tingkat tinggi (iterator, closure, generic) yang hasil kompilasinya secepat kode C manual.
3. **Fearless Concurrency** — *data race* dicegah langsung saat kompilasi oleh sistem tipe.

## Peta Jalan Kurikulum (Basic → Expert)

```text
[Tahap 1: Dasar]           Variabel, Tipe Data, Kontrol Alur, Mini-Project CLI
        ↓
[Tahap 2: Memori]          Stack/Heap, Ownership, Borrowing, Slices & String
        ↓
[Tahap 3: Data & Error]    Struct, Enum, Pattern Matching, Option/Result, Koleksi
        ↓
[Tahap 4: Menengah]        Generics, Traits, Lifetimes, Closures, Iterators, Modul
        ↓
[Tahap 5: Concurrency]     Smart Pointers, Threading, Mutex/Arc, Async/Await (Tokio)
        ↓
[Tahap 6: Expert]          Typestate, Macro, Unsafe & FFI, Memory Layout & Profiling
```

:::tip Metode Belajar Efektif di Rust
1. **Jangan melawan compiler — bacalah pesan error-nya.** Pesan error `rustc` termasuk yang terbaik di dunia pemrograman.
2. **Compile-Fail Driven Learning.** Sengaja tulis kode yang salah (kami sertakan tanda ❌) agar otakmu membangun intuisi tentang aturan Borrow Checker.
3. **Tulis kode sendiri di tiap akhir modul.** Teori tanpa mencoba mengetik ulang dan memodifikasi kode akan terasa jauh lebih sulit di tahap Lifetimes dan Async.
:::

## Instalasi & Peralatan Wajib

Cara resmi dan paling mudah menginstal Rust adalah menggunakan **`rustup`** (pengelola versi Rust).

### Linux / macOS
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

### Windows
Unduh installer `rustup-init.exe` dari situs resmi [rustup.rs](https://rustup.rs/), lalu ikuti petunjuk di terminal. Jika diminta *C++ Build Tools*, instal workload **Desktop development with C++** dari Visual Studio Build Tools.

### Verifikasi Instalasi
```bash
rustc --version
cargo --version
```

Apa bedanya?
- `rustc` adalah **compiler** Rust.
- `cargo` adalah **build system & package manager** (seperti kombinasi `npm` + `webpack` di JS atau `pip` + `venv` di Python).
- `rustup` adalah **version manager** (seperti `nvm` atau `pyenv`).

### Ekstensi Editor (Rekomendasi)
- **VS Code**: instal ekstensi `rust-analyzer` (wajib) dan `Even Better TOML`.
- **RustRover / Neovim**: sudah mendukung `rust-analyzer` secara native atau via LSP.

## Program Pertama dengan Cargo

Di dunia nyata, kita hampir selalu membuat proyek menggunakan `cargo`:

```bash
cargo new halo_rust
cd halo_rust
cargo run
```

Struktur folder yang dibuat Cargo:

```text
halo_rust/
├── Cargo.toml      # Metadata proyek & daftar dependencies
└── src/
    └── main.rs     # Entry point program
```

Isi `src/main.rs`:

```rust title="src/main.rs"
fn main() {
    println!("Halo, Rustacean!");
}
```

:::info Mengapa `println!` memakai tanda seru `!`?
Tanda `!` menandakan bahwa `println!` adalah sebuah **macro**, bukan fungsi biasa. Kita akan membedah cara membuat macro sendiri di Tahap 6 (Expert).
:::

## Perintah Cargo yang Paling Sering Dipakai

| Perintah | Fungsi |
| --- | --- |
| `cargo new nama_proyek` | Membuat proyek binary baru |
| `cargo new --lib nama_lib` | Membuat proyek library baru |
| `cargo check` | Mengecek error kompilasi dengan cepat tanpa menghasilkan binary |
| `cargo build` | Mengompilasi dalam mode debug (cepat dicompile, belum dioptimasi) |
| `cargo build --release` | Mengompilasi dengan optimasi penuh untuk produksi |
| `cargo run` | Mengompilasi sekaligus menjalankan program |
| `cargo test` | Menjalankan seluruh pengujian (unit, integration, doc test) |
| `cargo clippy` | Linter pintar yang memberi saran kode idiomatis |
| `cargo fmt` | Memformat kode secara otomatis sesuai standar komunitas |

Siap? Lanjut ke **Tahap 1: Dasar Rust**!
