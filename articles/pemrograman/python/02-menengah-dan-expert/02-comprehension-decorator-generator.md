---
sidebar_position: 2
---

# Comprehension, Decorator & Generator

Tiga fitur khas Python yang membuat kodemu ringkas, *Pythonic*, dan hemat memori.

## 1. List, Dict & Set Comprehension

```python
# List comprehension
kuadrat_genap = [x * x for x in range(10) if x % 2 == 0]
print(kuadrat_genap)  # [0, 4, 16, 36, 64]

# Dict comprehension
panjang_kata = {k: len(k) for k in ["python", "rust", "go"]}
print(panjang_kata)   # {'python': 6, 'rust': 4, 'go': 2}
```

## 2. Generator (`yield`) — Hemat Memori untuk Data Besar

Generator menghasilkan item **satu per satu (*lazy*)** tanpa memuat seluruh koleksi ke RAM:

```python
def hitung_sampai(n: int):
    for i in range(1, n + 1):
        yield i

for angka in hitung_sampai(5):
    print(angka)
```

## 3. Decorator (`@`)

Fungsi yang membungkus fungsi lain untuk menambah perilaku (logging, autentikasi, caching, pengukuran waktu):

```python
import time
from functools import wraps

def ukur_waktu(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        mulai = time.perf_counter()
        hasil = fn(*args, **kwargs)
        durasi = (time.perf_counter() - mulai) * 1000
        print(f"{fn.__name__} selesai dalam {durasi:.2f} ms")
        return hasil
    return wrapper

@ukur_waktu
def proses_berat():
    return sum(range(1_000_000))

proses_berat()
```
