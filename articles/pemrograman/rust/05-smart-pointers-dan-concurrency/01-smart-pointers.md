---
sidebar_position: 1
---

# Smart Pointers

Smart pointer adalah struct yang bertindak seperti pointer, namun memiliki metadata dan kemampuan ekstra (biasanya mengimplementasikan trait **`Deref`** dan **`Drop`**). Contoh yang sebenarnya sudah kamu pakai adalah `String` dan `Vec<T>`.

## Tabel Pemilihan Smart Pointer (Cheatsheet)

| Tipe | Jumlah Owner | Aturan Borrow | Thread-Safe? | Kapan Dipakai? |
| --- | --- | --- | --- | --- |
| `Box<T>` | Tunggal | Compile-time | Ya (jika `T: Send`) | Simpan data di Heap, tipe rekursif, `dyn Trait` |
| `Rc<T>` | Banyak (single-thread) | Hanya immutable | **Tidak** | Berbagi data baca-saja dalam 1 thread |
| `Arc<T>` | Banyak (multi-thread) | Hanya immutable | **Ya** (Atomic RC) | Berbagi data lintas thread |
| `RefCell<T>` | Tunggal | **Runtime** | **Tidak** | *Interior mutability* di 1 thread |
| `Mutex<T>` / `RwLock<T>` | Tunggal (sering dibungkus `Arc`) | **Runtime (Lock)** | **Ya** | Mutasi data bersama lintas thread |
| `Cow<'a, B>` | Fleksibel | Clone-on-Write | Sesuai `B` | Hindari alokasi sampai benar-benar perlu mutasi |

## 1. `Box<T>` (Alokasi Heap & Tipe Rekursif)

```rust
// Tanpa Box, compiler tidak tahu ukuran enum List (infinite size!)
enum List {
    Cons(i32, Box<List>),
    Nil,
}

use List::{Cons, Nil};

fn main() {
    let daftar = Cons(1, Box::new(Cons(2, Box::new(Nil))));
}
```

## 2. `Rc<T>` & `Weak<T>` (Multiple Ownership)

`Rc` (*Reference Counted*) melacak berapa banyak pemilik sebuah data. Saat hitungan menjadi `0`, data dibersihkan.

Gunakan **`Weak<T>`** untuk memutus **reference cycle** (kebocoran memori akibat dua `Rc` saling menunjuk, misalnya struktur Tree parent ↔ child).

## 3. `RefCell<T>` (Interior Mutability)

Terkadang kita butuh memodifikasi nilai di dalam referensi immutable (`&T`). `RefCell<T>` memindahkan pengecekan aturan borrowing dari *compile-time* ke *runtime*:
- `borrow()` → meminjam immutable (bisa banyak).
- `borrow_mut()` → meminjam mutable (jika melanggar aturan saat runtime, program akan **panic**!).

Kombinasi klasik single-thread: **`Rc<RefCell<T>>`** (banyak pemilik yang boleh memodifikasi data bersama).

## 4. `Cow<'a, str>` (Clone-on-Write)

Sangat berguna untuk optimasi performa: meminjam data jika tidak perlu diubah, dan hanya mengalokasikan `String` baru saat modifikasi benar-benar terjadi!

```rust
use std::borrow::Cow;

fn hapus_spasi_jika_perlu(s: &str) -> Cow<'_, str> {
    if s.contains(' ') {
        Cow::Owned(s.replace(' ', "_")) // alokasi hanya jika ada spasi
    } else {
        Cow::Borrowed(s) // zero-allocation!
    }
}
```

## Ringkasan
- Mulai selalu dari ownership biasa; naik ke `Box`, `Rc`/`RefCell`, atau `Arc`/`Mutex` hanya jika desainmu memang membutuhkannya.
- Gunakan `Cow` saat mayoritas jalur kode tidak membutuhkan modifikasi string/slice.
