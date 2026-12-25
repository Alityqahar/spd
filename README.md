# SPD — Satuan Penegak Disiplin

Web ini adalh prototype website informasi dan pendaftaran anggota organisasi Satuan Penegak Disiplin. Website ini dibuat untuk pembelajaran dan eksperimen, bukan sebagai sistem resmi SPD.

## Fitur Utama

- Landing page berisi informasi organisasi dan program SPD.
- Formulir pendaftaran anggota dengan validasi dan pesan error.
- Dashboard statistik pendaftar.
- Pencarian, filter divisi, dan sorting data pendaftar.
- Pembaruan data dashboard secara real-time melalui Supabase.
- Light Mode dan Dark Mode.
- Informasi cuaca Jakarta secara aktual.
- Tampilan responsive untuk desktop, tablet, dan mobile.

## Teknologi

- React dan Vite untuk frontend.
- React Router untuk navigasi halaman.
- Supabase dan PostgreSQL untuk database serta Realtime.
- FastAPI untuk backend informasi cuaca.
- Open-Meteo sebagai sumber data cuaca.
- CSS dan Lucide React untuk tampilan serta ikon.

## Menjalankan Project

### 1. Install dependencies

```bash
npm install
```

### 2. Konfigurasi Supabase

Buat file `.env` di folder utama project:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Jalankan file [`supabase/schema.sql`](supabase/schema.sql) melalui **Supabase SQL Editor** untuk membuat tabel, policy keamanan, public view, dan Realtime.

### 3. Jalankan backend cuaca

```bash
cd backend
python -m venv .venv
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 4. Jalankan frontend

Buka terminal baru dari folder utama project:

```bash
npm run dev
```

Website dapat diakses melalui [http://localhost:5173](http://localhost:5173).

## Struktur Folder

```text
backend/      Backend FastAPI untuk data cuaca
src/          Komponen dan halaman React
  components/ Komponen UI yang dapat digunakan ulang
  pages/      Halaman Home, Registration, dan Dashboard
  hooks/      Logic React yang dapat digunakan ulang
  services/   Koneksi Supabase dan weather service
supabase/     SQL schema dan konfigurasi database
```

## Status Project

Prototype / Educational Project.

Repository ini belum memiliki lisensi resmi. Silakan tambahkan file lisensi jika project akan dibagikan atau digunakan kembali secara publik.

## Kontribusi

Kontribusi dipersilakan. Buat branch baru, lakukan perubahan, lalu pastikan perintah berikut berhasil sebelum membuat pull request:

```bash
npm run lint
npm run build
```

## Kontak

- Email: [spd@stis.ac.id](mailto:spd@stis.ac.id)
- Instagram: [@spdstis](https://www.instagram.com/spdstis/)
- X: [@spdstis](https://x.com/spdstis)
