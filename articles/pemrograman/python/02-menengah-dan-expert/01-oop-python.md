---
sidebar_position: 1
---

# OOP di Python & Dataclasses

## 1. Class, `__init__` & Method

```python
class Rekening:
    def __init__(self, pemilik: str, saldo: float = 0.0):
        self.pemilik = pemilik
        self._saldo = saldo  # konvensi protected/internal

    def setor(self, jumlah: float) -> None:
        if jumlah <= 0:
            raise ValueError("Jumlah setor harus positif")
        self._saldo += jumlah

    @property
    def saldo(self) -> float:
        return self._saldo

    def __repr__(self) -> str:
        return f"Rekening(pemilik={self.pemilik!r}, saldo={self._saldo})"
```

## 2. `@dataclass` (Standar Python Modern)

Untuk class yang fokus menyimpan data, `@dataclass` otomatis membuat `__init__`, `__repr__`, dan `__eq__`:

```python
from dataclasses import dataclass

@dataclass(frozen=True)  # frozen=True membuatnya immutable!
class Koordinat:
    lat: float
    lon: float

k = Koordinat(-6.2, 106.8)
print(k)  # Koordinat(lat=-6.2, lon=106.8)
```
