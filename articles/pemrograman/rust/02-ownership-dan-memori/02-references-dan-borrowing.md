---
sidebar_position: 2
---

# References & Borrowing

Untuk menggunakan nilai tanpa mengambil alih ownership-nya, kita membuat **reference** (referensi). Aktivitas membuat reference disebut **borrowing** (meminjam).

## 1. Immutable Reference (`&T`) & Mutable Reference (`&mut T`)

```rust
fn hitung_panjang(s: &String) -> usize {
    s.len()
} // `s` hanya meminjam, tidak memanggil `drop`!

fn tambah_seru(s: &mut String) {
    s.push('!');
}

fn main() {
    let mut teks = String::from("Halo");

    let panjang = hitung_panjang(&teks); // pinjam baca-saja
    println!("Panjang sebelum diubah: {panjang}");

    tambah_seru(&mut teks); // pinjam baca-tulis
    println!("Sesudah diubah: {teks}");
}
```

## 2. Aturan Emas: Aliasing XOR Mutability

Pada satu waktu dan cakupan penggunaan yang tumpang tindih, untuk sebuah data kamu hanya boleh memiliki **salah satu** dari dua kondisi ini:
- **Banyak** immutable reference (`&T`), **ATAU**
- **Tepat satu** mutable reference (`&mut T`).

```rust title="salah ❌ (mutable + immutable bersamaan)"
let mut s = String::from("halo");

let r1 = &s;     // immutable borrow
let r2 = &s;     // immutable borrow (boleh banyak)
let r3 = &mut s; // ❌ ERROR: cannot borrow `s` as mutable!

println!("{r1}, {r2}, {r3}");
```

:::info Mengapa Aturan Ini Ada?
Aturan **Aliasing XOR Mutability** mencegah **data race** dan **iterator invalidation** langsung saat kompilasi:
- Tidak ada dua pihak yang mengubah memori bersamaan.
- Tidak ada pihak yang membaca data saat pihak lain sedang memodifikasi/merealokasi data tersebut.
:::

## 3. Non-Lexical Lifetimes (NLL)

Sejak Rust 2018+, masa hidup reference berakhir pada **penggunaan terakhirnya**, bukan di akhir kurung kurawal `}`:

```rust title="valid berkat NLL ✅"
fn main() {
    let mut s = String::from("halo");

    let r1 = &s;
    let r2 = &s;
    println!("{r1} dan {r2}");
    // r1 dan r2 tidak dipakai lagi setelah baris ini!

    let r3 = &mut s; // ✅ AMAN!
    r3.push_str(" dunia");
    println!("{r3}");
}
```

## 4. Dangling Reference (Mustahil di Rust)

Di C/C++, mengembalikan pointer ke variabel lokal menghasilkan *dangling pointer* (bug keamanan fatal). Rust menolaknya saat kompilasi:

```rust title="salah ❌ (dangling reference)"
fn buat_referensi_basi() -> &String {
    let s = String::from("halo");
    &s // ❌ ERROR: `s` akan di-drop saat fungsi selesai!
}
```

Solusinya: kembalikan nilai miliknya sendiri (`-> String`) agar ownership berpindah ke pemanggil.

## Ringkasan & Latihan Mini
- `&T` = boleh banyak (baca saja); `&mut T` = hanya satu (baca & tulis).
- Berkat **NLL**, reference berakhir di titik terakhir ia digunakan.
- **Latihan:** Perbaiki kode yang gagal kompilasi berikut tanpa memakai `.clone()`: buat `let mut angka = 10;`, pinjam `&angka` untuk mencetaknya, lalu pinjam `&mut angka` untuk menambahkan `5`, lalu cetak kembali.
