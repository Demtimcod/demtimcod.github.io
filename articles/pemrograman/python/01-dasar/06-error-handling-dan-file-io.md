---
sidebar_position: 6
---

# Error Handling & File I/O

## 1. Exception Handling (`try` / `except` / `else` / `finally`)

Tangkap error yang **spesifik** (hindari `except:` kosong yang menyembunyikan semua bug):

```python
def bagi(a: float, b: float) -> float | None:
    try:
        hasil = a / b
    except ZeroDivisionError:
        print("Error: tidak bisa membagi dengan nol!")
        return None
    except TypeError:
        print("Error: input harus berupa angka!")
        return None
    else:
        return hasil
    finally:
        # Selalu dijalankan (misal untuk cleanup resource)
        pass
```

## 2. Membaca & Menulis File dengan Context Manager (`with`)

Gunakan **`with open(...)`** agar file **otomatis ditutup** bahkan ketika terjadi error:

```python
from pathlib import Path

file_path = Path("catatan.txt")

# Menulis file
with file_path.open("w", encoding="utf-8") as f:
    f.write("Belajar Python modern dengan pathlib!\n")

# Membaca file
with file_path.open("r", encoding="utf-8") as f:
    isi = f.read()
    print(isi)
```

## 3. Bekerja dengan JSON

```python
import json

data = {"nama": "Andi", "keahlian": ["Python", "SQL"]}
teks_json = json.dumps(data, indent=2)
objek = json.loads(teks_json)
print(objek["nama"])
```
