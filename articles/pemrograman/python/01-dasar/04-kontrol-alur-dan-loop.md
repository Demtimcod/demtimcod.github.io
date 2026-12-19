---
sidebar_position: 4
---

# Kontrol Alur & Perulangan

## 1. Percabangan (`if` / `elif` / `else`)

Python mengandalkan indentasi (standar 4 spasi) untuk menentukan blok kode:

```python
nilai = 82

if nilai >= 90:
    print("Predikat A")
elif nilai >= 75:
    print("Predikat B")
else:
    print("Predikat C")
```

### Match-Case (Python 3.10+)
Sangat bersih untuk mencocokkan banyak nilai atau pola struktur data:

```python
perintah = "start"

match perintah:
    case "start":
        print("Server dijalankan")
    case "stop":
        print("Server dihentikan")
    case _:
        print("Perintah tidak dikenal")
```

## 2. Perulangan `for` & `while`

```python
# Iterasi dengan range()
for i in range(1, 5):  # 1, 2, 3, 4
    print(f"Iterasi ke-{i}")

# Iterasi idiomatis dengan enumerate() (dapat indeks + nilai!)
bahasa = ["Python", "Rust", "Go"]
for idx, nama in enumerate(bahasa, start=1):
    print(f"{idx}. {nama}")

# While loop
hitung = 3
while hitung > 0:
    print(hitung)
    hitung -= 1
```

## 3. `break`, `continue` & `else` pada Loop
- `break`: menghentikan loop lebih awal.
- `continue`: melompati sisa iterasi saat ini dan lanjut ke iterasi berikutnya.
- `for ... else`: blok `else` hanya berjalan jika loop selesai **tanpa** terkena `break`.
