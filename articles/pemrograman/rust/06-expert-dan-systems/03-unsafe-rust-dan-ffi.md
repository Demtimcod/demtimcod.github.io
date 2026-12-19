---
sidebar_position: 3
---

# Unsafe Rust & FFI (Interoperabilitas C)

`unsafe` **bukan** berarti "matikan Borrow Checker" — `unsafe` hanyalah **kontrak tanggung jawab**: kamu memberi tahu compiler *"saya telah memverifikasi secara manual bahwa operasi ini bebas Undefined Behavior (UB)"*.

## 1. Lima "Superpowers" di Dalam Blok `unsafe`

Hanya 5 hal berikut yang diizinkan di dalam `unsafe`:
1. Melakukan dereference pada **raw pointer** (`*const T` dan `*mut T`).
2. Memanggil **`unsafe fn`** atau fungsi eksternal (**FFI**).
3. Mengakses atau mengubah **`static mut`**.
4. Mengimplementasikan **`unsafe trait`** (contoh: `Send`, `Sync`).
5. Mengakses field dari **`union`**.

```rust
fn main() {
    let mut angka = 42;
    let r1 = &angka as *const i32;
    let r2 = &mut angka as *mut i32;

    // SAFETY: r1 dan r2 berasal dari variabel lokal valid dan tidak ada aliasing mutable lain.
    unsafe {
        *r2 = 100;
        println!("Nilai via raw pointer: {}", *r1);
    }
}
```

:::warning Standar Profesional: Komentar `// SAFETY:`
Setiap blok `unsafe` **wajib** memiliki komentar `// SAFETY:` yang menjelaskan *mengapa* invarian memori tetap terjaga. Minimalkan luas blok `unsafe` dan bungkus di dalam **API yang aman (*safe abstraction*)**.
:::

## 2. FFI (Memanggil Library C dari Rust)

```rust
extern "C" {
    fn abs(input: i32) -> i32;
}

fn main() {
    // SAFETY: `abs` dari libc aman dipanggil dengan integer i32 apa pun.
    let hasil = unsafe { abs(-7) };
    println!("Hasil dari C abs(-7): {hasil}");
}
```

Untuk mengekspor fungsi Rust agar bisa dipanggil dari C/Python/Node.js:

```rust
#[no_mangle]
pub extern "C" fn tambah_ffi(a: i32, b: i32) -> i32 {
    a + b
}
```

## 3. Verifikasi `unsafe` dengan Miri

Jika kamu menulis kode `unsafe`, jalankan **Miri** (interpreter UB resmi Rust) untuk mendeteksi bug aliasing, uninitialized memory, dan data race yang tak terlihat oleh compiler biasa:

```bash
rustup +nightly component add miri
cargo +nightly miri test
```
