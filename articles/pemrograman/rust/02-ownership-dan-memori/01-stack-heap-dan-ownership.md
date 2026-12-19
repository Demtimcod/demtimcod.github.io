---
sidebar_position: 1
---

# Stack, Heap & Ownership

Ini adalah bab paling penting dalam perjalanan belajar Rust. Jika kamu benar-benar memahami **model mental** di bab ini, sisa fitur Rust akan terasa sangat masuk akal.

## 1. Stack vs Heap (Model Mental)

| Aspek | Stack | Heap |
| --- | --- | --- |
| Ukuran data | Harus tetap & diketahui saat compile | Dinamis / bisa membesar saat runtime |
| Kecepatan alokasi | Sangat cepat (geser *stack pointer*) | Lebih lambat (mencari blok kosong) |
| Contoh di Rust | `i32`, `f64`, `bool`, `char`, array `[i32; 4]` | Data di dalam `String`, `Vec<T>`, `Box<T>` |

Saat kamu membuat `let s = String::from("halo");`:

```text
STACK (variabel s)              HEAP (isi teks)
+-----------------+             +---+---+---+---+
| ptr  -----------+-----------> | h | a | l | o |
| len: 4          |             +---+---+---+---+
| capacity: 4     |
+-----------------+
```

## 2. Tiga Aturan Ownership

Seluruh sistem manajemen memori Rust berdiri di atas 3 aturan sederhana:
1. Setiap nilai di Rust memiliki sebuah **owner** (variabel pemilik).
2. Hanya boleh ada **satu owner** pada satu waktu.
3. Ketika owner keluar dari *scope*, nilai tersebut otomatis dibersihkan (**`Drop` / RAII**).

## 3. Move vs Copy

### Tipe di Heap → **Move**
```rust title="salah ❌ (use after move)"
fn main() {
    let s1 = String::from("halo");
    let s2 = s1; // ownership DIPINDAHKAN (moved) ke s2!

    println!("{s1}"); // ERROR: borrow of moved value: `s1`
}
```

Mengapa Rust memindahkan (*move*) ownership dan menonaktifkan `s1`? Karena jika `s1` dan `s2` sama-sama aktif, saat keluar dari scope keduanya akan membebaskan alamat heap yang sama (**double free bug**). Dengan *move*, hanya `s2` yang bertanggung jawab memanggil `drop`.

Jika kamu memang ingin menyalin data heap secara mendalam, gunakan `.clone()`:

```rust title="benar ✅ (deep copy eksplisit)"
let s1 = String::from("halo");
let s2 = s1.clone();
println!("{s1}, {s2}");
```

### Tipe Sederhana di Stack → **Copy**
Tipe yang mengimplementasikan trait `Copy` (`i32`, `u64`, `f64`, `bool`, `char`, dan tuple dari tipe `Copy`) disalin otomatis karena sangat murah:

```rust title="Copy otomatis ✅"
let x = 5;
let y = x; // disalin bit-per-bit di Stack
println!("{x}, {y}"); // keduanya valid!
```

## 4. Ownership pada Fungsi

Melempar nilai ke dalam fungsi mengikuti aturan yang sama persis dengan assignment:

```rust
fn cetak_string(s: String) {
    println!("{s}");
} // `s` di-drop di sini, memori heap dibebaskan!

fn main() {
    let pesan = String::from("belajar rust");
    cetak_string(pesan); // ownership berpindah ke parameter `s`
    // println!("{pesan}"); // ❌ ERROR: `pesan` sudah di-move!
}
```

Tentu akan merepotkan jika setiap kali memanggil fungsi kita kehilangan ownership. Solusinya adalah **Borrowing** di artikel berikutnya!

## Ringkasan & Latihan Mini
- Data berukuran tetap hidup di **Stack**; data dinamis di **Heap**.
- Satu nilai hanya punya **satu owner**. Assignment pada tipe non-`Copy` melakukan **move**.
- Memori dibebaskan secara deterministik saat owner keluar dari scope (`drop`).
- **Latihan:** Coba tulis fungsi `fn gabung(a: String, b: String) -> String`, lalu periksa variabel mana yang masih bisa dipakai dan mana yang sudah di-move setelah pemanggilan.
