---
sidebar_position: 1
---

# Variabel, Mutabilitas & Konstanta

Di banyak bahasa pemrograman (Python, JavaScript, Java), variabel secara default **boleh diubah**. Rust membalik kebiasaan itu: **semua variabel di Rust bersifat immutable (tidak dapat diubah) secara default**.

Mengapa? Karena jika sebuah data tidak mungkin berubah tanpa izin eksplisit, kode menjadi lebih mudah dipahami, lebih aman untuk concurrency, dan compiler bisa mengoptimalkannya dengan lebih agresif.

## 1. `let` vs `let mut`

```rust title="salah ❌ (tidak akan terkompilasi)"
fn main() {
    let x = 5;
    println!("Nilai x: {x}");
    x = 6; // ERROR: cannot assign twice to immutable variable `x`
    println!("Nilai x sekarang: {x}");
}
```

Untuk mengizinkan perubahan nilai, tambahkan kata kunci `mut`:

```rust title="benar ✅"
fn main() {
    let mut x = 5;
    println!("Nilai x: {x}");
    x = 6;
    println!("Nilai x sekarang: {x}");
}
```

:::tip Filosofi Mutabilitas Eksplisit
`mut` adalah **sinyal bagi pembaca kode** (dan compiler) bahwa nilai variabel ini memang dirancang untuk berubah. Gunakan `mut` hanya jika benar-benar diperlukan.
:::

## 2. Konstanta (`const`) & `static`

| Aspek | `let` | `const` | `static` |
| --- | --- | --- | --- |
| Default mutable? | Tidak (`mut` opsional) | Tidak pernah | Tidak (mutable butuh `unsafe`) |
| Tipe wajib ditulis? | Opsional (type inference) | **Wajib** | **Wajib** |
| Nilai harus diketahui saat compile? | Tidak | **Ya** | **Ya** |
| Lokasi memori | Stack / dioptimasi | Di-inline ke setiap tempat pemakaian | Alamat memori tetap selama program hidup |

```rust
const BATAS_MAKSIMAL: u32 = 100_000;
static NAMA_APLIKASI: &str = "DemtimCod CLI";

fn main() {
    println!("{NAMA_APLIKASI} - batas: {BATAS_MAKSIMAL}");
}
```

Konvensi penamaan:
- Variabel & fungsi: `snake_case`
- Konstanta & static: `SCREAMING_SNAKE_CASE`

## 3. Shadowing

Rust mengizinkan kita mendeklarasikan ulang variabel dengan **nama yang sama** menggunakan `let`. Teknik ini disebut **shadowing**.

```rust
fn main() {
    let x = 5;
    let x = x + 1; // x baru menutupi (shadow) x lama

    {
        let x = x * 2;
        println!("Nilai x di dalam blok: {x}"); // 12
    }

    println!("Nilai x di luar blok: {x}"); // 6
}
```

### Perbedaan Shadowing vs `mut`

Dengan **shadowing**, kamu boleh **mengubah tipe data** sambil tetap mempertahankan nama yang rapi dan sifat immutable:

```rust title="shadowing boleh ganti tipe ✅"
let spasi = "   ";       // tipe: &str
let spasi = spasi.len(); // tipe: usize
```

```rust title="mut tidak boleh ganti tipe ❌"
let mut spasi = "   ";
spasi = spasi.len(); // ERROR: expected `&str`, found `usize`
```

## 4. Statement vs Expression

Ini adalah fondasi penting untuk membaca kode Rust dengan lancar:
- **Statement**: instruksi yang melakukan aksi dan **tidak mengembalikan nilai** (biasanya diakhiri titik koma `;`).
- **Expression**: potongan kode yang **mengevaluasi menjadi sebuah nilai**.

```rust
fn main() {
    // Blok `{ ... }` di Rust adalah sebuah expression!
    let y = {
        let x = 3;
        x + 1 // TANPA titik koma -> ini nilai yang dikembalikan blok!
    };

    println!("Nilai y adalah: {y}"); // 4
}
```

:::warning Waspada Titik Koma `;`
Jika kamu menambahkan `;` pada `x + 1;`, baris itu berubah dari **expression** menjadi **statement** yang mengembalikan unit type `()` (kosong). Ini penyebab error tipe paling umum bagi pemula Rust.
:::

## Ringkasan & Latihan Mini
- Default variabel di Rust adalah **immutable** (`let`). Tambahkan `mut` jika perlu mengubah nilainya.
- Gunakan **shadowing** saat mentransformasi nilai (termasuk mengganti tipe) tanpa membuat variabel tetap mutable.
- **Latihan:** Buat program kecil yang menyimpan string angka `"42"`, lalu gunakan *shadowing* untuk mengubahnya menjadi integer `u32` (petunjuk: `.parse().unwrap()`), kemudian kalikan dengan `2` dan cetak hasilnya.
