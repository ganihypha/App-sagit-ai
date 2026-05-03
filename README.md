# 🌄 Wisata Barlingmascakeb 2026

## Project Overview
- **Name**: Wisata Barlingmascakeb 2026
- **Goal**: Panduan wisata interaktif komprehensif untuk wilayah Barlingmascakeb (Banjarnegara, Purbalingga, Banyumas, Cilacap, Kebumen) di Jawa Tengah, Indonesia.
- **Features**:
  - 40 destinasi pilihan: pantai, gunung & alam, kota & budaya, kuliner
  - Filter berdasarkan kategori & daerah (5 kabupaten)
  - Pencarian instan (real-time search)
  - Modal detail destinasi dengan tiket, jam buka, highlight, dan link Google Maps
  - 4 paket itinerary: 1 hari, weekend, long weekend, grand tour 7 hari
  - Tips perjalanan, estimasi biaya harian, dan info transportasi
  - Spotlight Trending 2026 & Hidden Gems
  - Dieng Culture Festival 28-30 Agustus 2026

## URLs
- **Production**: https://wisata-barlingmascakeb.pages.dev
- **Latest Deploy**: https://2888181e.wisata-barlingmascakeb.pages.dev
- **GitHub**: https://github.com/ganihypha/App-sagit-ai

## API Endpoints
| Method | Path | Deskripsi |
|--------|------|-----------|
| GET | `/api/destinations` | Semua destinasi (query: `?category=`, `?region=`, `?q=`) |
| GET | `/api/destinations/:id` | Detail satu destinasi |
| GET | `/api/itineraries` | 4 paket itinerary |
| GET | `/api/tips` | Budget, tips, dan akses transportasi |
| GET | `/api/stats` | Statistik agregat (total, kategori, region, trending) |

## Data Architecture
- **Data Models**:
  - `Destination` (id, name, category, region, tagline, description, ticket, hours, highlights, image, trending, hiddenGem)
  - `Itinerary` (id, duration, theme, schedule[])
  - `Tips` (budget, components, bestTime, transportHubs)
- **Storage**: Static TypeScript data file (`src/data/destinations.ts`) — sumber dari laporan deep research 2026
- **Data Flow**: Hono backend → REST API → Vanilla JS frontend (TailwindCSS + FontAwesome via CDN)

## Currently Completed Features
- ✅ Hero section dengan latar Dieng
- ✅ Sticky glass navigation
- ✅ Marquee strip highlight
- ✅ Trending section (8 destinasi)
- ✅ Direktori 40 destinasi dengan grid responsive
- ✅ Filter kategori (5) + filter daerah (5) + search
- ✅ Hidden Gems section (6 destinasi)
- ✅ 4 itinerary lengkap dengan timeline
- ✅ Tips, biaya, waktu terbaik, hub transportasi
- ✅ Modal detail destinasi dengan link Google Maps
- ✅ API REST untuk semua data

## Features Not Yet Implemented
- Sistem booking/reservasi destinasi
- Peta interaktif (Leaflet/Mapbox)
- User reviews & rating
- Multi-bahasa (EN/JP)
- Dark mode
- Save favorit (localStorage / D1)
- Galeri foto multi-image per destinasi

## Recommended Next Steps
1. Tambah peta interaktif memanfaatkan Leaflet + OpenStreetMap
2. Integrasi Cloudflare D1 untuk reviews & ratings
3. Tambah PWA / install prompt (offline-ready)
4. Foto otentik tiap destinasi (kerja sama Disporapar)
5. Filter lanjutan (range tiket, family-friendly, wheelchair access)
6. Dynamic OG image untuk share ke sosmed

## User Guide
1. Buka https://wisata-barlingmascakeb.pages.dev
2. Scroll ke "Trending Sekarang" untuk destinasi viral 2026
3. Bagian "Direktori Destinasi":
   - Klik filter kategori (Pantai/Gunung/Kota/Kuliner)
   - Klik filter daerah (Banyumas/Cilacap/dst)
   - Ketik di search box untuk pencarian cepat
   - Klik kartu untuk detail lengkap + Google Maps
4. Bagian "Itinerary": pilih durasi sesuai (1 hari, weekend, long weekend, grand tour)
5. Bagian "Tips": cek budget, waktu terbaik, dan akses transportasi

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: ✅ Active
- **Tech Stack**: Hono 4 + TypeScript + Vite 6 + TailwindCSS (CDN) + FontAwesome
- **Build Output**: `dist/_worker.js` (~92 KB)
- **Last Updated**: 2026-05-03

## Local Development
```bash
npm install
npm run build
pm2 start ecosystem.config.cjs
# atau
npm run dev
```
Server jalan di `http://localhost:3000`.

## Deploy Production
```bash
npm run build
npx wrangler pages deploy dist --project-name wisata-barlingmascakeb
```

---
**Mlaku-mlaku Bareng, Inyong Lan Rika!** 🌄
