---
sidebar_position: 2
---

# Fearless Concurrency: Threads, Channels & `Arc<Mutex<T>>`

Di banyak bahasa, *data race* baru ketahuan saat aplikasi crash di produksi. Di Rust, **sistem tipe mencegah data race saat kompilasi** — inilah yang disebut *Fearless Concurrency*.

## 1. Spawn Thread & `move` Closure

```rust
use std::thread;

fn main() {
    let pesan = String::from("halo dari thread baru!");

    // `move` wajib agar thread baru memiliki `pesan`
    let handle = thread::spawn(move || {
        println!("{pesan}");
    });

    handle.join().expect("Thread panic!");
}
```

## 2. Message Passing dengan Channel (`mpsc`)

Prinsip Go & Rust: *"Do not communicate by sharing memory; instead, share memory by communicating."*

`mpsc` berarti **multiple producer, single consumer**:

```rust
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    for i in 1..=3 {
        let tx_clone = tx.clone();
        thread::spawn(move || {
            tx_clone.send(format!("Pesan ke-{i}")).unwrap();
        });
    }
    drop(tx); // tutup sender asli agar loop rx berhenti

    for diterima in rx {
        println!("Diterima: {diterima}");
    }
}
```

## 3. Shared State: `Arc<Mutex<T>>`

Ketika banyak thread memang harus membaca dan mengubah data yang sama:

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];

    for _ in 0..10 {
        let c = Arc::clone(&counter);
        let handle = thread::spawn(move || {
            let mut nilai = c.lock().unwrap();
            *nilai += 1;
        }); // lock otomatis dilepas saat `nilai` keluar scope!
        handles.push(handle);
    }

    for h in handles {
        h.join().unwrap();
    }

    println!("Hasil akhir: {}", *counter.lock().unwrap()); // selalu 10!
}
```

## 4. Marker Traits `Send` & `Sync`

- **`Send`**: tipe aman **dipindahkan** ownership-nya ke thread lain (`Rc<T>` **bukan** `Send` karena reference count-nya tidak atomic).
- **`Sync`**: tipe aman **dipinjam** (`&T`) dari banyak thread secara bersamaan (`T` adalah `Sync` jika `&T` adalah `Send`; `RefCell<T>` **bukan** `Sync`).

## 5. `RwLock<T>` & Atomics
- **`RwLock<T>`**: cocok ketika pembaca jauh lebih banyak daripada penulis (banyak reader bersamaan, atau satu writer eksklusif).
- **`AtomicUsize`, `AtomicBool`**: operasi bebas lock (*lock-free*) menggunakan instruksi CPU khusus untuk counter atau flag sederhana.

## Ringkasan & Latihan Mini
- Gunakan **channel (`mpsc`)** untuk aliran pesan antar worker.
- Gunakan **`Arc<Mutex<T>>`** (atau `RwLock`) untuk shared mutable state.
- **Latihan:** Bagi sebuah `Vec<i32>` berisi angka `1..=100` ke 4 thread menggunakan `thread::spawn` dan kirim hasil jumlah parsialnya lewat `mpsc::channel` ke thread utama untuk dijumlahkan.
