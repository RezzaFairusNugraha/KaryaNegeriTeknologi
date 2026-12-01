# Karya Negeri Teknologi

Website profil perusahaan **Karya Negeri Teknologi** yang di-porting dari desain acuan [`docs/reference/karyanegeri-landing-v2.html`](docs/reference/karyanegeri-landing-v2.html) ke Next.js (App Router).

## Teknologi

- **Runtime & Package Manager:** Bun (`1.4+`)
- **Framework:** Next.js (App Router) + React 19
- **Bahasa:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + CSS custom properties (tema terang saja)
- **Font:** `Plus Jakarta Sans` melalui `next/font/google` (bobot 500, 600, 700, 800)

## Pengembangan Lokal

```bash
bun install
bun run dev
```

Buka `http://localhost:3000`.

### Perintah Pemeriksaan

```bash
bun run lint
bun run typecheck
bun run build
```

## Variabel Lingkungan

Salin `.env.example` menjadi `.env.local` bila perlu mengubah nilai bawaan:

```env
NEXT_PUBLIC_CONTACT_EMAIL=halo@karyanegeri.id
NEXT_PUBLIC_SITE_URL=https://karyanegeri.id
```

- `NEXT_PUBLIC_CONTACT_EMAIL`: Alamat email kontak pada bagian **Hubungi kami** (default: `halo@karyanegeri.id`).
- `NEXT_PUBLIC_SITE_URL`: URL utama situs untuk `metadataBase`, `sitemap.xml`, dan `robots.txt` (default: `https://karyanegeri.id`).

## Struktur Utama

- `app/` — `layout.tsx`, `page.tsx`, `globals.css`, `icon.svg`, `apple-icon.tsx`, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`
- `components/` — `Navbar`, `Hero`, `KLogo3D`, `PhoneMockup`, `Reveal`, `Tilt`, dan `sections/`
- `lib/company.ts` — Satu sumber data perusahaan (nama, status badan usaha, email, URL situs)
- `lib/content.ts` — Teks statis halaman
- `public/brand/` — Aset logo SVG
- `docs/reference/` — File HTML acuan (tidak masuk ke build produksi)

## Deploy ke Vercel

1. Hubungkan repositori GitHub `RezzaFairusNugraha/KaryaNegeriTeknologi` di dashboard Vercel.
2. Vercel otomatis mendeteksi Next.js dan `bun.lock`.
3. Tambahkan Environment Variables di pengaturan proyek Vercel:
   - `NEXT_PUBLIC_CONTACT_EMAIL`
   - `NEXT_PUBLIC_SITE_URL`
4. Klik **Deploy**.

## TODO

- [ ] Ganti file SVG placeholder di `public/brand/` (`karyanegeri-logo-horizontal.svg`, `karyanegeri-logo-horizontal-gelap.svg`, `karyanegeri-ikon.svg`, `karyanegeri-ikon-persegi.svg`, `karyanegeri-simbol-terang.svg`, `karyanegeri-simbol-gelap.svg`) dengan aset brand final.
- [ ] Perbarui `NEXT_PUBLIC_CONTACT_EMAIL` di lingkungan produksi setelah email aktif siap digunakan.
- [ ] Lengkapi data legal perusahaan di `lib/company.ts` setelah dokumen pendirian badan usaha terbit.
- [ ] Atur `NEXT_PUBLIC_SITE_URL` ke domain resmi setelah domain aktif.
- [ ] Tambahkan tautan Google Play untuk **Jejak Narik** di `lib/content.ts` dan `components/sections/ProductSection.tsx` setelah aplikasi dirilis.
