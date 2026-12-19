---
sidebar_position: 3
---

# Async Rust: `Future`, `async`/`await` & Tokio

Jika thread OS cocok untuk tugas **CPU-bound** (komputasi berat), maka **Async Rust** bersinar pada tugas **I/O-bound** (server HTTP, database query, WebSocket) — mampu menangani puluhan ribu koneksi konkuren dengan overhead memori sangat kecil.

## 1. Bagaimana Async Rust Bekerja?

Berbeda dengan JS/Go yang langsung menjalankan *Promise/Goroutine*, `Future` di Rust bersifat **lazy** — ia **tidak melakukan apa-apa sampai di-`poll` oleh sebuah runtime** (seperti `tokio` atau `async-std`).

Secara internal, setiap fungsi `async fn` diubah compiler menjadi sebuah **state machine** yang mengimplementasikan trait:

```rust
pub trait Future {
    type Output;
    fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>;
}
```

## 2. Contoh dengan Tokio

Tambahkan di `Cargo.toml`:
```toml
[dependencies]
tokio = { version = "1", features = ["full"] }
```

```rust title="src/main.rs"
use tokio::time::{sleep, Duration};

async fn ambil_data(id: u32) -> String {
    sleep(Duration::from_millis(200)).await;
    format!("Data #{id}")
}

#[tokio::main]
async fn main() {
    // Menjalankan kedua future secara konkuren (bukan berurutan!)
    let (hasil1, hasil2) = tokio::join!(ambil_data(1), ambil_data(2));
    println!("{hasil1} | {hasil2}");

    // Spawn task ringan di atas thread pool Tokio
    let task = tokio::spawn(async {
        ambil_data(3).await
    });
    println!("{}", task.await.unwrap());
}
```

## 3. Aturan Emas Async Rust (Jebakan Produksi!)

:::danger Jangan Pernah Memblokir Executor Thread!
Memanggil operasi blocking seperti `std::thread::sleep(...)` atau pembacaan file besar sinkron di dalam `async fn` akan **membekukan worker thread** dan mematikan konkurensi task lain.
- Gunakan padanan async (`tokio::time::sleep`, `tokio::fs`), **atau**
- Bungkus pekerjaan CPU/blocking berat dengan `tokio::task::spawn_blocking(...)`.
:::

## 4. `Mutex` Standar vs `tokio::sync::Mutex`
- Jika lock **tidak pernah** dipegang melewati titik `.await`, tetap pakai **`std::sync::Mutex`** (lebih cepat!).
- Jika lock **harus** dipegang melewati `.await`, gunakan **`tokio::sync::Mutex`**.

## 5. `Pin` Secara Singkat
Karena state machine hasil `async fn` bisa bersifat *self-referential* (menyimpan referensi ke field internalnya sendiri), Rust memakai **`Pin<P>`** untuk menjamin alamat memori `Future` tersebut tidak berpindah selama sedang di-poll.

## Ringkasan
- `async fn` mengembalikan `Future` yang *lazy* — butuh runtime seperti **Tokio** untuk dieksekusi.
- Gunakan `tokio::join!` untuk menunggu beberapa future bersamaan, dan `tokio::spawn` untuk menjalankan task independen.
- Hindari blocking I/O / CPU berat langsung di atas thread executor async.
