---
sidebar_position: 2
---

# Macros & Metaprogramming

Di Rust, macro adalah kode yang menulis kode lain saat **compile-time**. Tidak seperti macro C/C++ yang hanya melakukan substitusi teks mentah (rawan bug), macro Rust beroperasi langsung pada **token / Abstract Syntax Tree (AST)** dan bersifat *hygienic*.

## 1. Declarative Macros (`macro_rules!`)

Bekerja mirip `match`, mencocokkan pola token sintaks dan menghasilkan kode Rust baru:

```rust
macro_rules! buat_map {
    ( $( $kunci:expr => $nilai:expr ),* $(,)? ) => {{
        let mut map = std::collections::HashMap::new();
        $(
            map.insert($kunci, $nilai);
        )*
        map
    }};
}

fn main() {
    let skor = buat_map! {
        "Andi" => 95,
        "Budi" => 88,
        "Citra" => 92,
    };
    println!("{skor:?}");
}
```

*Fragment specifier* yang paling sering dipakai: `expr`, `ident`, `ty`, `pat`, `stmt`, `tt` (token tree).

## 2. Procedural Macros (3 Jenis)

Procedural macro ditulis di crate terpisah dengan `proc-macro = true` di `Cargo.toml`, biasanya menggunakan trio crate **`syn`** (parse token → AST), **`quote`** (tulis AST → token), dan **`proc-macro2`**:

1. **Derive Macro**: `#[derive(Serialize, Deserialize)]` — menambahkan implementasi trait otomatis ke struct/enum.
2. **Attribute Macro**: `#[tokio::main]` atau `#[get("/users")]` — membungkus/memodifikasi fungsi atau item.
3. **Function-like Macro**: `sqlx::query!("SELECT * FROM users")` — memvalidasi DSL (seperti SQL) saat compile-time.

## 3. Kapan Pakai Macro vs Fungsi/Trait Biasa?

:::tip Prinsip Bijak Metaprogramming
Selalu prioritaskan **fungsi biasa**, **generics**, atau **trait** terlebih dahulu. Gunakan macro hanya ketika:
- Jumlah parameter bervariasi (variadic, seperti `vec!` / `println!`),
- Perlu menghilangkan boilerplate besar yang mustahil dilakukan generics (seperti `#[derive(...)]`),
- Membutuhkan validasi sintaks/DSL saat kompilasi.
:::
