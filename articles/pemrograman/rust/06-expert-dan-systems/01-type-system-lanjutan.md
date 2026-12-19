---
sidebar_position: 1
---

# Type System Lanjutan: Typestate, Newtype & Associated Types

Salah satu ciri Rustacean tingkat **Expert** adalah memanfaatkan sistem tipe untuk **"make invalid states unrepresentable"** — memindahkan validasi logika bisnis dari *runtime* ke *compile-time* dengan biaya nol (*zero-cost*).

## 1. Newtype Pattern

Membungkus tipe primitif di dalam tuple struct untuk mencegah kesalahan tertukar parameter yang punya tipe primitif sama:

```rust
struct UserId(u64);
struct OrderId(u64);

fn hapus_order(user: UserId, order: OrderId) {
    println!("Menghapus order {} milik user {}", order.0, user.0);
}

fn main() {
    let u = UserId(1);
    let o = OrderId(99);
    hapus_order(u, o);
    // hapus_order(o, u); // ❌ COMPILE ERROR! Tidak mungkin tertukar!
}
```

## 2. Typestate Pattern (State Machine di Compile-Time)

Menggunakan `PhantomData<State>` untuk mengunci urutan pemanggilan method. Contoh: koneksi tidak boleh mengirim data sebelum terhubung!

```rust
use std::marker::PhantomData;

struct Terputus;
struct Terhubung;

struct Koneksi<State> {
    alamat: String,
    _state: PhantomData<State>, // ukuran 0 byte saat runtime!
}

impl Koneksi<Terputus> {
    fn new(alamat: impl Into<String>) -> Self {
        Self { alamat: alamat.into(), _state: PhantomData }
    }

    fn hubungkan(self) -> Koneksi<Terhubung> {
        println!("Terhubung ke {}", self.alamat);
        Koneksi { alamat: self.alamat, _state: PhantomData }
    }
}

impl Koneksi<Terhubung> {
    fn kirim(&self, pesan: &str) {
        println!("Mengirim: {pesan}");
    }
}

fn main() {
    let k = Koneksi::new("127.0.0.1:8080");
    // k.kirim("halo"); // ❌ COMPILE ERROR: method `kirim` tidak ada di `Terputus`!
    let k = k.hubungkan();
    k.kirim("halo"); // ✅ Valid!
}
```

## 3. Associated Types vs Generic Traits
- Gunakan **Generic Trait** (`trait From<T>`) ketika satu tipe bisa mengimplementasikan trait yang sama untuk **banyak tipe input**.
- Gunakan **Associated Type** (`trait Iterator { type Item; }`) ketika satu tipe hanya masuk akal memiliki **satu tipe output** per implementasi — ini menjaga API pemanggil tetap bersih tanpa banyak parameter generik.

## 4. HRTB (`for<'a>`) & GATs (Ringkasan Expert)
- **HRTB (Higher-Ranked Trait Bounds)**: menulis `F: for<'a> Fn(&'a str)` artinya closure `F` harus mampu menerima reference dengan lifetime *apa pun* yang ditentukan pemanggil.
- **GATs (Generic Associated Types)**: mengizinkan associated type memiliki parameter lifetime atau generic sendiri, misalnya `type Item<'a>` untuk *lending iterator* (zero-copy iterator).

## Ringkasan
- `Newtype` mencegah bug tertukar ID/unit dengan zero runtime cost.
- `Typestate` + `PhantomData` memvalidasi alur protokol/state machine langsung di compiler.
