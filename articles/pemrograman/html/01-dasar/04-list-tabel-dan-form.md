---
sidebar_position: 4
---

# List, Tabel & Formulir HTML

## 1. List (Daftar)

```html
<!-- Unordered list (urutan tidak penting) -->
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<!-- Ordered list (berurutan) -->
<ol>
  <li>Rancang struktur HTML</li>
  <li>Tambahkan gaya CSS</li>
  <li>Tambahkan interaktivitas JS</li>
</ol>
```

## 2. Tabel yang Terstruktur

Gunakan `<thead>`, `<tbody>`, dan atribut `scope` pada `<th>` agar tabel mudah dipahami oleh browser maupun pembaca layar:

```html
<table>
  <caption>Daftar Nilai Peserta</caption>
  <thead>
    <tr>
      <th scope="col">Nama</th>
      <th scope="col">Materi</th>
      <th scope="col">Nilai</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Andi</td>
      <td>HTML5</td>
      <td>95</td>
    </tr>
  </tbody>
</table>
```

## 3. Formulir (`<form>`) & Validasi Bawaan

Selalu pasangkan `<label for="...">` dengan `id` pada `<input>`! Ini meningkatkan kemudahan klik dan aksesibilitas.

```html
<form action="/daftar" method="POST">
  <div>
    <label for="nama">Nama Lengkap</label>
    <input id="nama" name="nama" type="text" required minlength="3" />
  </div>

  <div>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required placeholder="nama@email.com" />
  </div>

  <div>
    <label for="role">Peran</label>
    <select id="role" name="role">
      <option value="frontend">Frontend Developer</option>
      <option value="backend">Backend Developer</option>
    </select>
  </div>

  <div>
    <label for="pesan">Catatan</label>
    <textarea id="pesan" name="pesan" rows="4"></textarea>
  </div>

  <button type="submit">Daftar Sekarang</button>
</form>
```

:::info Tipe Input Modern yang Bermanfaat
HTML5 menyediakan tipe bawaan seperti `email`, `number`, `date`, `url`, `tel`, `range`, `color`, dan `search` — lengkap dengan keyboard khusus di perangkat mobile dan validasi otomatis.
:::
