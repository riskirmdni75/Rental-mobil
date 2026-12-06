# 🚀 Quick Start Guide - RentalMobil

## Setup Cepat (5 Menit)

### 1. Pastikan Dev Server Berjalan

Jika dev server sudah jalan di terminal Anda, tinggal buka browser:

```
http://localhost:3000
```

Jika belum jalan, jalankan:

```bash
cd my-app
npm run dev
```

### 2. Struktur Halaman

Website ini memiliki beberapa section:

1. **Navbar** - Menu navigasi sticky
2. **Hero Section** - Banner utama dengan CTA
3. **Features** - 6 keunggulan layanan
4. **Car Catalog** - 6 pilihan mobil
5. **How It Works** - 4 langkah booking
6. **Testimonials** - 3 review pelanggan
7. **CTA Section** - Call to action
8. **Footer** - Informasi kontak

### 3. Customisasi

#### Ubah Konten

Edit file `src/app/page.tsx`:

```typescript
// Ubah data mobil
const cars = [
  { 
    id: 1, 
    name: "Toyota Avanza",  // <- Ubah nama mobil
    price: 300000,          // <- Ubah harga
    seats: 7,
    // ...
  },
];
```

#### Ubah Warna

Edit file `tailwind.config.ts` atau langsung di component:

```typescript
// Contoh: ubah warna primary dari indigo ke blue
className="bg-indigo-600"  // <- Ubah ke bg-blue-600
```

#### Ubah Metadata (SEO)

Edit file `src/app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "RentalMobil - Judul Anda",
  description: "Deskripsi website Anda",
};
```

### 4. Menambah Halaman Baru

Buat folder baru di `src/app/`:

```bash
# Contoh: membuat halaman about
src/app/about/page.tsx
```

```typescript
export default function About() {
  return (
    <div>
      <h1>Tentang Kami</h1>
      {/* Konten halaman */}
    </div>
  );
}
```

Akses di: `http://localhost:3000/about`

### 5. Build untuk Production

```bash
npm run build
npm start
```

## 📚 Dokumentasi Lengkap

- **README.md** - Overview dan instalasi lengkap
- **skills/prd.md** - Product requirements dan roadmap
- **skills/ai.md** - Guidelines development dan best practices

## 🎨 Cheat Sheet

### Warna Utama
- Primary: `bg-indigo-600` / `text-indigo-600`
- Hover: `hover:bg-indigo-700`
- Light: `bg-indigo-50`

### Button Styles
```typescript
// Primary button
className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"

// Secondary button  
className="border-2 border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-50"
```

### Card Styles
```typescript
className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition"
```

### Section Container
```typescript
<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Content */}
  </div>
</section>
```

## 🔥 Tips & Tricks

1. **Hot Reload**: Setiap perubahan akan otomatis reload di browser
2. **Error Console**: Cek browser console (F12) jika ada error
3. **Responsive**: Test di mobile dengan browser DevTools (Ctrl+Shift+M)
4. **Icons**: Pakai emoji atau install library icons nanti

## 🐛 Troubleshooting

### Port 3000 sudah dipakai
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Atau ubah port
npm run dev -- -p 3001
```

### Error Hydration
Sudah diperbaiki dengan `suppressHydrationWarning` di layout dan page

### Module not found
```bash
npm install
```

## 📞 Need Help?

1. Cek dokumentasi di `README.md`
2. Lihat guidelines di `skills/ai.md`
3. Lihat requirements di `skills/prd.md`

---

Happy Coding! 🚗💨
