---
sidebar_position: 4
---

# Asyncio & Concurrency di Python

## 1. Kapan Memilih `asyncio`, `threading`, atau `multiprocessing`?

| Jenis Beban | Pendekatan Terbaik | Alasan |
| --- | --- | --- |
| **I/O-bound** (API call, DB, file) | **`asyncio`** (atau `threading`) | Satu thread bisa melayani ribuan operasi I/O menunggu jaringan |
| **CPU-bound** (ML, kalkulasi berat) | **`multiprocessing`** | Melewati batasan GIL (*Global Interpreter Lock*) dengan banyak proses |

## 2. Contoh `asyncio.gather()`

```python
import asyncio

async def ambil_data(nama: str, delay: float) -> str:
    await asyncio.sleep(delay)
    return f"Selesai: {nama}"

async def main():
    hasil = await asyncio.gather(
        ambil_data("Users", 0.5),
        ambil_data("Orders", 0.5),
        ambil_data("Products", 0.5),
    )
    print(hasil)  # selesai dalam ~0.5s, bukan 1.5s!

asyncio.run(main())
```

## 3. Prinsip Expert di Produksi
- Jangan gunakan `time.sleep()` atau HTTP client sinkron (`requests`) di dalam `async def` — gunakan `asyncio.sleep()` dan client async seperti **`httpx.AsyncClient`**.
- Untuk beban CPU berat di dalam aplikasi async, lempar ke `asyncio.to_thread()` atau `ProcessPoolExecutor`.
