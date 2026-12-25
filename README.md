# SPD — Satuan Penegak Disiplin

Prototype website informasi dan pendaftaran anggota SPD, dibangun dengan React + Vite, FastAPI, Supabase, dan Open-Meteo.

## Menjalankan frontend

```bash
npm install
npm run dev
```

Konfigurasi Supabase diperlukan untuk mengirim dan menampilkan data pendaftaran. Tanpa konfigurasi tersebut, UI tetap dapat dibuka tetapi form dan dashboard menampilkan status koneksi yang jelas—tidak ada dummy data atau penyimpanan lokal.

## Supabase

Jalankan isi [supabase/schema.sql](supabase/schema.sql) di SQL Editor Supabase. Schema tersebut membuat tabel `registrations`, index, RLS, policy insert, view publik tanpa data sensitif, dan Supabase Realtime.

Frontend hanya memakai `VITE_SUPABASE_ANON_KEY`; service role key tidak pernah dibutuhkan di browser. Dashboard membaca view `registration_public` yang tidak memiliki kolom email atau WhatsApp.

## FastAPI weather service

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Vite mem-proxy `/api` ke FastAPI pada port 8000. Jika backend belum berjalan, widget cuaca otomatis mengambil data aktual langsung dari Open-Meteo sebagai fallback.

## Quality checks

```bash
npm run lint
npm run build
```
