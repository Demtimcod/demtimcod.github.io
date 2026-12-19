---
sidebar_position: 3
---

# Type Hints, Testing (`pytest`) & Virtual Environment

## 1. Virtual Environment & Dependency Management

Jangan pernah menginstal paket proyek langsung ke Python global sistem.

```bash
# Menggunakan venv bawaan
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# Linux / macOS:
source .venv/bin/activate

pip install pytest mypy ruff
```

:::tip Alternatif Modern: `uv`
Di ekosistem Python modern, **`uv`** sangat populer sebagai pengganti `pip` + `venv` karena 10–100x lebih cepat dan menghasilkan lockfile yang deterministik.
:::

## 2. Type Hints & Static Checking (`mypy`)

```python
def hitung_diskon(harga: float, persen: float) -> float:
    return harga * (1 - persen / 100)
```

Periksa konsistensi tipe sebelum kode dijalankan dengan `mypy app.py`.

## 3. Pengujian Otomatis dengan `pytest`

```python title="test_diskon.py"
def test_hitung_diskon():
    assert hitung_diskon(100_000, 10) == 90_000
```

Jalankan semua tes dengan perintah `pytest`.

## 4. Linting & Formatting Cepat dengan `ruff`
```bash
ruff check .   # deteksi bug & gaya kode
ruff format .  # format kode otomatis
```
