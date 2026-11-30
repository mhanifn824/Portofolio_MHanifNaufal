# Portofolio Eksekutif — Muhammad Hanif Naufal

Aplikasi web portofolio interaktif bilingual (`ID` / `EN`) berestetika **Executive Data & Systems Consultancy** untuk peran **Data Analyst, IT Business Analyst, dan IT Project Coordinator**.

## Stack Utama
- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS (`Light` & `Dark` mode)
- **Visualisasi Data:** Recharts (Studi kasus PT Pertamina Patra Niaga & Proyek DWBI)
- **Animasi & Ikon:** Framer Motion + Lucide React

## Sebelum Deploy: Penempatan File CV PDF
Salin file CV PDF final Anda ke dalam folder `public/` dengan nama persis berikut:
```text
public/cv-muhammad-hanif-naufal.pdf
```

## Cara Menjalankan secara Lokal
```bash
npm install
npm run dev
```

## Cara Deploy ke Vercel (Rekomendasi Utama — Gratis & Cepat)

### Opsi A: Via GitHub + Dashboard Vercel (Otomatis Update Setiap `git push`)
1. Buat repository baru di GitHub (misalnya `hanif-naufal-portfolio`).
2. Jalankan perintah berikut di terminal folder proyek ini:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Executive interactive portfolio"
   git branch -M main
   git remote add origin https://github.com/mhanifn824/Portofolio_MHanifNaufal.git
   git push -u origin main
   ```
3. Buka [vercel.com](https://vercel.com), login menggunakan akun **GitHub** Anda.
4. Klik **Add New... → Project**, pilih repository `hanif-naufal-portfolio`, lalu klik **Deploy** (konfigurasi Vite dan `vercel.json` sudah terdeteksi otomatis).

### Opsi B: Deploy Langsung dari Terminal (Tanpa Buat Repo Manual)
```bash
npx vercel --prod
```
Ikuti petunjuk login singkat di terminal, dan tautan publik `https://...vercel.app` akan langsung aktif dalam hitungan detik.
