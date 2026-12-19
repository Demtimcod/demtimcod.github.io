---
sidebar_position: 5
---

# Capstone Projects & Roadmap Menuju Expert

Teori yang baik hanya akan menempel kuat ketika diuji lewat proyek nyata. Kerjakan 3 proyek capstone berikut secara berurutan untuk menuntaskan transisimu dari **Pemula → Senior/Expert Rustacean**.

## Proyek 1 (Level Menengah): Mini `grep` / Search CLI
**Fokus kompetensi:** `std::env`, `Result` + `?`, Lifetime (`'a`), Iterator zero-copy, Unit test & Integration test.
- Baca argumen CLI (atau gunakan crate `clap`).
- Cari baris yang cocok di file besar secara case-sensitive / case-insensitive.
- Benchmark kecepatan vs implementasi naif yang banyak memakai `.clone()`.

## Proyek 2 (Level Lanjutan): Concurrent TCP / HTTP Server
**Fokus kompetensi:** `std::net::TcpListener`, Thread Pool custom dengan `Arc<Mutex<mpsc::Receiver>>`, `Drop` untuk *graceful shutdown*, lalu refactor ke versi **Async (`tokio`)**.
- Bandingkan penggunaan RAM dan throughput antara versi Thread Pool vs versi Tokio Async menggunakan load test sederhana.

## Proyek 3 (Level Expert): Embedded Key-Value Store (Log-Structured)
**Fokus kompetensi:** File I/O & serialization, `RwLock`/Actor pattern, custom error dengan `thiserror`, Benchmark dengan `criterion`, dan Profiling dengan `flamegraph`.
- Implementasikan perintah `SET key value`, `GET key`, `DEL key`.
- Tambahkan *Write-Ahead Log (WAL)* agar data tetap aman saat crash.
- Implementasikan *log compaction* di background task.

---

## Matriks Kompetensi Rustacean

| Level | Ciri Utama |
| --- | --- |
| **Dasar** | Nyaman dengan sintaks, kontrol alur, `String` vs `&str`, ownership dasar, `match`, dan `Result`. |
| **Menengah** | Mendesain API dengan `struct`, `enum`, generics, traits, iterator chaining, lifetimes dasar, dan pengujian otomatis. |
| **Lanjutan** | Menguasai smart pointers, `Send`/`Sync`, `Arc<Mutex<T>>`, Async Rust (`tokio`), serta arsitektur workspace modular. |
| **Expert** | Merancang *type-level invariants* (Typestate), menulis macro dengan higienis, mengaudit `unsafe` dengan Miri, dan mengoptimalkan *memory layout* berbasis profiling. |

Selamat berkarya! Jika kamu menemui pesan error dari `rustc`, ingatlah: **compiler Rust bukan musuhmu — ia adalah code reviewer paling teliti yang bekerja gratis untukmu.** 🦀
