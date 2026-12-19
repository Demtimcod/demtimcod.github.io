---
sidebar_position: 2
---

# Lifetimes: Memahami Relasi Masa Hidup Referensi

Banyak pemula takut dengan simbol `'a`, padahal lifetime punya satu tujuan sangat sederhana: **membantu compiler memastikan tidak ada reference yang hidup lebih lama daripada data yang dirujuknya**.

:::tip Fakta Penting
Anotasi lifetime **tidak mengubah** berapa lama data hidup di memori. Ia hanya **mendeskripsikan hubungan** antara masa hidup beberapa reference agar Borrow Checker dapat memverifikasinya.
:::

## 1. Mengapa Anotasi Lifetime Dibutuhkan?

```rust title="salah ❌ (compiler bingung return merujuk ke a atau b)"
fn terpanjang(a: &str, b: &str) -> &str {
    if a.len() >= b.len() { a } else { b }
}
```

Perbaiki dengan parameter lifetime `'a`:

```rust title="benar ✅"
fn terpanjang<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}
```

Bacanya: *"Referensi yang dikembalikan akan valid **setidaknya selama** yang terpendek dari masa hidup `a` dan `b`."*

## 2. Lifetime pada Struct

Jika sebuah struct menyimpan **reference** (bukan owned data), struct tersebut wajib diberi lifetime agar tidak hidup lebih lama dari data yang dipinjamnya:

```rust
struct Kutipan<'a> {
    teks: &'a str,
}

impl<'a> Kutipan<'a> {
    fn tampilkan(&self) {
        println!("\"{}\"", self.teks);
    }
}

fn main() {
    let kalimat = String::from("Rust cepat dan aman.");
    let k = Kutipan { teks: &kalimat[0..10] };
    k.tampilkan();
}
```

## 3. Tiga Aturan Lifetime Elision

Itulah sebabnya kamu jarang perlu menulis `'a` secara manual! Compiler otomatis menerapkan 3 aturan:
1. Setiap parameter reference mendapatkan lifetime sendiri (`fn f(x: &str, y: &str)` → `<'a, 'b>`).
2. Jika hanya ada **1 input lifetime**, ia diberikan ke semua output reference.
3. Jika salah satu parameter adalah **`&self` atau `&mut self`**, lifetime `self` diberikan ke semua output reference.

## 4. `'static` Lifetime

`'static` berarti data dapat hidup **sepanjang seluruh durasi program** (contoh: string literal `let s: &'static str = "halo";` yang tertanam di binary).

:::warning Hindari "Lifetime Soup"
Jika kamu mulai menumpuk `'a, 'b, 'c` di mana-mana dan bertarung dengan compiler, berhenti sejenak dan tanyakan: *"Apakah struct ini seharusnya **memiliki** (`String`, `Vec<T>`) datanya sendiri alih-alih meminjam (`&str`, `&[T]`)?"* Mengembalikan/menyimpan tipe owned jauh lebih sederhana untuk sebagian besar desain aplikasi.
:::

## Ringkasan & Latihan Mini
- `'a` menghubungkan masa hidup input dan output reference.
- Jika struct menyimpan `&T`, pertimbangkan apakah memang butuh zero-copy atau cukup menyimpan `T` (owned).
- **Latihan:** Buat struct `Pasangan<'a> { pertama: &'a str, kedua: &'a str }` dengan method `fn yang_terpendek(&self) -> &'a str`.
