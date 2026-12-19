---
sidebar_position: 3
---

# Closures & Iterators

Di Rust, menulis kode bergaya fungsional dengan **closure** dan **iterator** tidak hanya rapi dan ekspresif, tetapi juga dikompilasi menjadi loop mesin yang **sama cepatnya (atau lebih cepat)** dari loop manual!

## 1. Closures

Closure adalah fungsi anonim yang dapat **menangkap (*capture*) variabel dari lingkungan sekitarnya**.

```rust
fn main() {
    let faktor = 3;
    let kali = |x: i32| x * faktor; // menangkap `faktor` secara borrow
    println!("{}", kali(5)); // 15
}
```

### Tiga Trait Closure (`Fn`, `FnMut`, `FnOnce`)
1. **`FnOnce`**: mengambil ownership nilai yang ditangkap (hanya bisa dipanggil sekali).
2. **`FnMut`**: meminjam nilai secara mutable (`&mut`).
3. **`Fn`**: meminjam nilai secara immutable (`&`), paling fleksibel dan bisa dipanggil berkali-kali.

Gunakan kata kunci **`move`** ketika closure perlu mengambil alih ownership (wajib saat dikirim ke thread baru!):

```rust
let nama = String::from("Rust");
let cetak = move || println!("Halo {nama}");
cetak();
// `nama` sudah di-move ke dalam closure `cetak`
```

## 2. Iterators & Lazy Evaluation

Iterator di Rust bersifat **lazy**: memanggil `.map()` atau `.filter()` belum melakukan pekerjaan apa pun sampai dipicu oleh **consumer** seperti `.collect()`, `.sum()`, atau loop `for`.

```rust
fn main() {
    let angka = vec![1, 2, 3, 4, 5, 6];

    let hasil: Vec<i32> = angka
        .iter()                 // pinjam setiap elemen (&i32)
        .filter(|&&x| x % 2 == 0) // ambil bilangan genap
        .map(|&x| x * x)        // kuadratkan
        .collect();             // consumer: jalankan pipeline!

    println!("{hasil:?}"); // [4, 16, 36]
}
```

Tiga cara membuat iterator dari koleksi `v`:
- `v.iter()` → menghasilkan `&T` (baca saja)
- `v.iter_mut()` → menghasilkan `&mut T` (ubah di tempat)
- `v.into_iter()` → menghasilkan `T` (mengambil ownership)

## Ringkasan & Latihan Mini
- Closure secara otomatis memilih cara capture paling minimal (`Fn` → `FnMut` → `FnOnce`).
- Pipeline iterator bersifat *lazy* dan merupakan *zero-cost abstraction*.
- **Latihan:** Diberikan `let kata = vec!["rust", "go", "python", "c", "zig"];`, gunakan rantai iterator untuk mengambil kata dengan panjang ≥ 3 karakter, ubah menjadi huruf kapital (`.to_uppercase()`), lalu kumpulkan ke `Vec<String>`.
