---
sidebar_position: 5
---

# Fungsi & Modularitas

## 1. Mendefinisikan Fungsi (`def`)

```python
def sapa(nama: str, pesan: str = "Selamat belajar!") -> str:
    """Mengembalikan kalimat sapaan ramah."""
    return f"Halo, {nama}! {pesan}"

print(sapa("Budi"))
print(sapa("Siti", "Semangat ngoding!"))
```

## 2. `*args` dan `**kwargs`

Digunakan saat jumlah argumen tidak tetap:
- `*args`: mengumpulkan argumen posisional menjadi `tuple`.
- `**kwargs`: mengumpulkan argumen bernama (*keyword arguments*) menjadi `dict`.

```python
def ringkas(*angka, **info):
    print("Total:", sum(angka))
    print("Metadata:", info)

ringkas(10, 20, 30, topik="Python", level="Dasar")
```

## 3. Lambda (Fungsi Anonim Ringkas)

```python
produk = [("Buku", 50_000), ("Pulpen", 10_000), ("Tas", 150_000)]
produk.sort(key=lambda item: item[1])  # urutkan berdasarkan harga
print(produk)
```

:::warning Jebakan Default Argument Mutable!
```python title="salah ❌ (list dibagi bersama antar pemanggilan!)"
def tambah_item(item, daftar=[]):
    daftar.append(item)
    return daftar
```
```python title="benar ✅"
def tambah_item(item, daftar=None):
    if daftar is None:
        daftar = []
    daftar.append(item)
    return daftar
```
:::
