---
sidebar_position: 4
---

# Koleksi Umum: `Vec`, `String`, `HashMap`, `HashSet`

Berbeda dengan array `[T; N]` yang berada di Stack dengan ukuran tetap, koleksi standar Rust menyimpan datanya di **Heap** sehingga ukurannya dapat berubah secara dinamis.

## 1. `Vec<T>` (Dynamic Array)

```rust
fn main() {
    let mut angka: Vec<i32> = vec![10, 20, 30];
    angka.push(40);

    // Akses aman dengan .get() mengembalikan Option<&T>
    if let Some(elemen) = angka.get(2) {
        println!("Indeks 2: {elemen}");
    }

    // Iterasi & mutasi in-place
    for item in &mut angka {
        *item += 5; // dereference untuk mengubah nilai
    }

    println!("{angka:?}"); // [15, 25, 35, 45]
}
```

:::warning Jebakan Borrow Checker dengan `Vec`
```rust title="salah ❌"
let mut v = vec![1, 2, 3];
let pertama = &v[0]; // immutable borrow
v.push(4);           // ❌ ERROR: push bisa merealokasi heap!
println!("{pertama}");
```
Rust melindungi kita dari **dangling pointer** jika `push` memindahkan buffer internal `Vec` ke alamat heap baru.
:::

## 2. `HashMap<K, V>` & Entry API

```rust
use std::collections::HashMap;

fn main() {
    let teks = "rust cepat rust aman belajar rust";
    let mut frekuensi: HashMap<&str, u32> = HashMap::new();

    // Entry API: pola idiomatis untuk insert-atau-update!
    for kata in teks.split_whitespace() {
        let hitungan = frekuensi.entry(kata).or_insert(0);
        *hitungan += 1;
    }

    println!("{frekuensi:?}");
}
```

## 3. `HashSet<T>` (Kumpulan Nilai Unik)

Berguna untuk deduplikasi dan operasi himpunan (irisan, gabungan, selisih):

```rust
use std::collections::HashSet;

let mut tag: HashSet<&str> = HashSet::new();
tag.insert("rust");
tag.insert("systems");
tag.insert("rust"); // diabaikan karena sudah ada

println!("Jumlah tag unik: {}", tag.len()); // 2
```

## Kapan Memilih Koleksi yang Tepat?
- **`Vec<T>`**: pilihan default untuk daftar berurutan (paling ramah CPU cache).
- **`HashMap<K, V>`**: pencarian cepat O(1) berdasarkan key.
- **`BTreeMap<K, V>`**: ketika key harus selalu **terurut**.
- **`HashSet<T>`**: mengecek keanggotaan unik dengan cepat.

## Ringkasan & Latihan Mini
- Gunakan `.get()` dibanding `[idx]` jika indeks berasal dari luar agar tidak *panic*.
- Manfaatkan **Entry API** (`map.entry(k).or_insert(...)`) pada `HashMap` untuk menghindari pencarian ganda.
- **Latihan:** Diberikan `let nilai = vec![80, 95, 70, 80, 100, 95];`, hitung berapa kali setiap nilai muncul menggunakan `HashMap<i32, usize>`.
