# 🏦 DOMPET DESA - Aplikasi Koperasi Desa

Aplikasi PWA untuk manajemen koperasi desa dengan dukungan dua role: **Admin** dan **Member**. Dibuat dengan Next.js 14 (App Router), TypeScript, Tailwind CSS, Shadcn UI, dan Supabase.

## 📋 Persyaratan

- Node.js 18+ atau Bun 1.0+
- Supabase Project (gratis di [supabase.com](https://supabase.com))
- Google OAuth (untuk login dengan Google)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
# atau dengan bun
bun install
```

### 2. Konfigurasi Environment

Copy `.env.local` dan isi dengan kredensial Supabase:

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
```

Untuk mendapatkan kredensial:
1. Buat project di [supabase.com](https://supabase.com)
2. Buka **Settings** → **API**
3. Copy **Project URL** dan **anon key**

### 3. Jalankan Development Server

```bash
npm run dev
```

Akses aplikasi di `http://localhost:3000`

## 📁 Struktur Folder

```
dompet-desa/
├── src/
│   ├── app/
│   │   ├── (auth)/          # Route group untuk auth (login)
│   │   │   ├── login/       # Halaman login
│   │   │   └── layout.tsx   # Layout tanpa sidebar
│   │   ├── admin/           # Route admin
│   │   │   ├── dashboard/   # Dashboard admin
│   │   │   └── layout.tsx   # Layout dengan sidebar
│   │   ├── member/          # Route member
│   │   │   ├── dashboard/   # Dashboard member
│   │   │   └── layout.tsx   # Layout dengan bottom nav
│   │   ├── api/auth/        # API auth callback
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Redirect ke login
│   ├── components/
│   │   ├── admin/           # Komponen admin (Sidebar)
│   │   ├── member/          # Komponen member (BottomNav)
│   │   ├── shared/          # Komponen shared (LoadingSpinner)
│   │   └── ui/              # Shadcn UI components
│   ├── lib/
│   │   ├── supabase/        # Supabase clients
│   │   └── utils.ts         # Utility functions
│   ├── hooks/               # Custom hooks (useAuth)
│   └── styles/              # Global styles
├── public/                  # Static assets
├── middleware.ts            # Next.js middleware
├── next.config.js           # Next.js + PWA config
├── tailwind.config.js       # Tailwind config dengan warna custom
├── tsconfig.json            # TypeScript config
└── package.json             # Dependencies
```

## 🔐 Fitur Keamanan

### Middleware Role-Based

File `middleware.ts` menghandle:
- ✅ Redirect ke login jika belum authenticated
- ✅ Proteksi route admin/member berdasarkan role
- ✅ Redirect otomatis ke dashboard sesuai role

### Autentikasi

- Email/Password via Supabase Auth
- Google OAuth
- Session management dengan cookies

## 🎨 Desain & Styling

### Tema Warna
- **Primary Red**: `#C0392B` (merah DOMPET DESA)
- **Tailwind**: Menggunakan skala warna custom untuk red

### Responsive Design
- **Desktop**: Sidebar admin (collapsible)
- **Mobile**: Bottom navigation untuk member

## 📱 PWA Features

- **Manifest**: `public/manifest.json`
- **Service Worker**: Otomatis generate via `@ducanh2912/next-pwa`
- **Icon**: Placeholder di `public/icon-192x192.png` dan `icon-512x512.png`

## 🔧 Setup Database Supabase

### Buat Tabel `profiles`

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  role TEXT CHECK (role IN ('admin', 'member')) DEFAULT 'member',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read their own profile
CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);
```

## 🔑 Halaman Login

**Path**: `/login` atau `/`

**Fitur**:
- Email/Password login
- Google OAuth
- Error handling
- Loading state

**Setelah Login**:
- Admin → redirect ke `/admin/dashboard`
- Member → redirect ke `/member/dashboard`

## 👨‍💼 Admin Dashboard

**Path**: `/admin/dashboard`

**Layout**:
- Sidebar collapsible di kiri
- Navigasi menu: Dashboard, Anggota, Transaksi, Pengaturan
- Logout button

**Coming Soon**: Implementasi fitur admin

## 👤 Member Dashboard

**Path**: `/member/dashboard`

**Layout**:
- Bottom navigation (mobile-first)
- Menu: Home, Transaksi, Anggota, Profil, Keluar
- Scrollable content area

**Coming Soon**: Implementasi fitur member

## 🧩 UI Components

Shadcn UI components yang sudah built-in:

- `Button` - Dengan variant (default, outline, ghost, etc)
- `Card` - Container untuk konten
- `Input` - Form input
- `Label` - Form label
- `Badge` - Tag/status
- `Avatar` - Profile picture
- `Skeleton` - Loading placeholder
- `LoadingSpinner` - Custom spinner merah

## 🛠 Available Scripts

```bash
# Development
npm run dev

# Build production
npm run build

# Start production server
npm start

# Linting
npm run lint
```

## ⚠️ Perhatian Penting

1. **Environment Variables**: Ganti placeholder di `.env.local` dengan kredensial asli
2. **Icon PWA**: Ganti `/public/icon-192x192.png` dan `/icon-512x512.png` dengan logo asli DOMPET DESA
3. **Database**: Setup tabel `profiles` di Supabase terlebih dahulu
4. **Google OAuth**: Konfigurasikan Google OAuth di Supabase dan Google Cloud Console

## 📚 Dokumentasi Lebih Lanjut

- [Next.js 14 Docs](https://nextjs.org/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Tailwind CSS](https://tailwindcss.com)
- [Shadcn UI](https://ui.shadcn.com)

## 📝 TODO - Fitur Selanjutnya

- [ ] Admin Dashboard features (management anggota, transaksi)
- [ ] Member Dashboard features (lihat saldo, riwayat transaksi)
- [ ] Integration dengan Supabase Real-time
- [ ] Payment gateway
- [ ] Notifications
- [ ] Export reports

## 📧 Support

Untuk bantuan atau pertanyaan, hubungi tim pengembang DOMPET DESA.

---

**Version**: 0.1.0  
**Last Updated**: 2024
