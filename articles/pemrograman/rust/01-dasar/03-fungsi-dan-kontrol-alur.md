---
sidebar_position: 3
---

# Fungsi & Kontrol Alur

## 1. Fungsi (`fn`)

Di Rust, parameter fungsi **wajib** memiliki anotasi tipe, dan tipe nilai kembalian ditulis setelah panah `->`.

```rust
fn tambah(a: i32, b: i32) -> i32 {
    a + b // expression terakhir tanpa ';' otomatis menjadi return value
}

fn sapa(nama: &str) {
    println!("Halo, {nama}!");
}

fn main() {
    sapa("Rustacean");
    let hasil = tambah(7, 5);
    println!("7 + 5 = {hasil}");
}
```

Gunakan kata kunci `return` hanya jika kamu ingin keluar dari fungsi **lebih awal** (*early return*). Untuk baris terakhir, gaya idiomatis Rust adalah tanpa `return` dan tanpa `;`.

## 2. Percabangan `if` / `else`

Di Rust, kondisi `if` **tidak** perlu tanda kurung, dan nilainya **harus** bertipe `bool` (tidak ada konsep *truthy/falsy* seperti angka `0` atau string kosong di JS/Python).

```rust
fn main() {
    let nilai = 85;

    if nilai >= 90 {
        println!("Predikat A");
    } else if nilai >= 75 {
        println!("Predikat B");
    } else {
        println!("Predikat C");
    }
}
```

### `if` sebagai Expression
Karena `if` adalah expression, kamu bisa langsung menggunakannya untuk mengisi variabel (pengganti *ternary operator* `a ? b : c`):

```rust
let aktif = true;
let status = if aktif { "Online" } else { "Offline" };
```

:::warning Tipe Cabang Harus Sama
Kedua cabang `if` dan `else` wajib mengembalikan tipe data yang identik:
```rust
let x = if aktif { 5 } else { "lima" }; // ERROR: incompatible types!
```
:::

## 3. Perulangan (Loops)

Rust punya 3 jenis loop: `loop`, `while`, dan `for`.

### a. `loop` (Perulangan Tanpa Batas yang Bisa Mengembalikan Nilai)

```rust
fn main() {
    let mut counter = 0;

    let hasil = loop {
        counter += 1;
        if counter == 5 {
            break counter * 10; // mengembalikan 50 dari loop!
        }
    };

    println!("Hasil loop: {hasil}"); // 50
}
```

Kamu juga bisa memberi **label** pada loop bersarang untuk menghentikan loop terluar:

```rust
'luar: for i in 1..=3 {
    for j in 1..=3 {
        if i == 2 && j == 2 {
            break 'luar;
        }
        println!("({i}, {j})");
    }
}
```

### b. `while`
Berjalan selama kondisi masih `true`:

```rust
let mut hitung_mundur = 3;
while hitung_mundur > 0 {
    println!("{hitung_mundur}...");
    hitung_mundur -= 1;
}
println!("Meluncur! 🚀");
```

### c. `for` (Paling Aman & Idiomatis)
Gunakan `for` untuk mengiterasi koleksi atau rentang (*range*) angka karena terhindar dari bug *off-by-one* dan overhead pengecekan indeks berulang.

```rust
fn main() {
    // 1..4 -> eksklusif (1, 2, 3)
    // 1..=4 -> inklusif (1, 2, 3, 4)
    for n in 1..=3 {
        println!("Iterasi ke-{n}");
    }

    let buah = ["apel", "mangga", "jeruk"];
    for item in buah {
        println!("Buah: {item}");
    }
}
```

## Ringkasan & Latihan Mini
- Fungsi mengembalikan expression terakhir tanpa titik koma.
- `if` wajib menerima `bool` dan dapat mengembalikan nilai.
- Gunakan `for` dibanding `while` saat mengiterasi array atau rentang angka.
- **Latihan:** Implementasikan fungsi `fn fizz_buzz(n: u32)` yang mencetak angka `1..=n` dengan aturan klasik FizzBuzz.
