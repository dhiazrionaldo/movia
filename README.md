# MOVIA — Cargo Movement Tracking

A web app that tracks cargo movement between areas of an airport cargo operation. Admins manage flight schedules and areas, drivers see their assigned orders, and every movement is logged with a QR scan.

**Live demo:** https://movia-mu.vercel.app

<!-- ![MOVIA](docs/screenshot.png) -->

## Features

- **Role-based views**: Admin, Driver and User each get their own home screen
- **Flight schedules**: arrivals and departures, synced or entered by hand
- **Movement log**: create, edit and delete movements, with a **QR / barcode scanner** in the browser (`html5-qrcode`, ZXing)
- **Master data**: areas and users
- **Driver dashboard**: order list and cost overview
- Paginated, filterable tables (TanStack Table + Query)

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui · Supabase (Auth + Postgres) · TanStack Query & Table · Zod · html5-qrcode

## Getting started

```bash
git clone https://github.com/dhiazrionaldo/movia.git
cd movia
npm install
cp .env.example .env.local   # Supabase URL + anon key
npm run dev
```

## Structure

```
src/app/(root)/
  admin/   flight_schedule · schedule_manual · movement (+ qr_scanner) · setting
  driver/  home (orders, cost overview)
  user/    home
src/app/login
```

## Author

Built by **Dhiaz Rionaldo**, [RTECH INDO](https://www.rtechindo.com).
