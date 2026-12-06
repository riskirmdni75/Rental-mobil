# Product Requirements Document (PRD)
## Website Rental Mobil

### 1. Overview
Website rental mobil yang memungkinkan pengguna untuk melihat katalog mobil, melakukan booking, dan mengelola pemesanan secara online.

### 2. Target Audience
- Individu yang membutuhkan rental mobil untuk perjalanan pribadi
- Perusahaan yang membutuhkan rental mobil untuk bisnis
- Wisatawan domestik dan internasional
- Keluarga yang membutuhkan mobil untuk liburan

### 3. Core Features

#### 3.1 Landing Page
- Hero section dengan CTA jelas
- Katalog mobil dengan filter dan pencarian
- Informasi pricing yang transparan
- Testimoni pelanggan
- Section fitur dan keunggulan
- Form kontak dan informasi lokasi

#### 3.2 Katalog Mobil
- Grid view dengan detail mobil:
  - Gambar mobil
  - Nama dan model
  - Kapasitas penumpang
  - Transmisi (Manual/Automatic)
  - Jenis bahan bakar
  - Harga per hari
  - Status ketersediaan
- Filter berdasarkan:
  - Harga
  - Jenis mobil (City Car, MPV, SUV)
  - Transmisi
  - Kapasitas penumpang
- Search functionality

#### 3.3 Detail Mobil
- Galeri foto mobil (multiple images)
- Spesifikasi lengkap
- Fitur-fitur mobil
- Syarat dan ketentuan rental
- Kalender ketersediaan
- Form booking

#### 3.4 Booking System
- Form booking dengan field:
  - Nama lengkap
  - Email
  - Nomor telepon
  - Tanggal mulai rental
  - Tanggal selesai rental
  - Lokasi pengambilan
  - Lokasi pengembalian
  - Opsi dengan/tanpa supir
  - Catatan tambahan
- Kalkulasi harga otomatis
- Konfirmasi booking via email/WhatsApp

#### 3.5 Payment Integration (Future)
- Multiple payment methods:
  - Transfer bank
  - E-wallet (GoPay, OVO, Dana)
  - Credit/Debit card
  - Virtual account
- Payment confirmation system

#### 3.6 User Dashboard (Future)
- Login/Register
- Riwayat booking
- Status pemesanan aktif
- Profile management
- Favorite cars

#### 3.7 Admin Dashboard (Future)
- Manajemen mobil (CRUD)
- Manajemen booking
- Customer management
- Reporting dan analytics
- Inventory management
- Pricing management

### 4. Technical Requirements

#### 4.1 Frontend
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Responsive design (Mobile-first)
- SEO optimized
- Fast loading time (< 3s)

#### 4.2 Backend (Future)
- Next.js API Routes / Separate Backend
- Database: PostgreSQL / MongoDB
- Authentication: NextAuth.js
- File upload: Cloud storage (AWS S3/Cloudinary)

#### 4.3 Third-party Integration
- Google Maps API (lokasi)
- WhatsApp Business API (notifikasi)
- Email service (SendGrid/Mailgun)
- Payment gateway (Midtrans/Xendit)

### 5. User Flow

#### 5.1 Booking Flow
1. User membuka website
2. Browse katalog mobil atau search
3. Filter mobil sesuai kebutuhan
4. Klik mobil untuk melihat detail
5. Pilih tanggal rental
6. Isi form booking
7. Review booking dan harga
8. Submit booking
9. Terima konfirmasi via email/WhatsApp
10. Lakukan pembayaran
11. Terima detail pickup/delivery

### 6. Design Requirements

#### 6.1 UI/UX
- Clean dan modern design
- Intuitive navigation
- Clear call-to-actions
- Professional color scheme (Blue/Indigo)
- High-quality images
- Consistent typography
- Accessible (WCAG 2.1 AA)

#### 6.2 Responsive Design
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### 7. Performance Requirements
- Page load time: < 3 seconds
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Lighthouse score: > 90

### 8. SEO Requirements
- Meta tags optimization
- Open Graph tags
- Structured data (Schema.org)
- Sitemap.xml
- Robots.txt
- Semantic HTML

### 9. Security Requirements
- HTTPS only
- Input validation
- XSS protection
- CSRF protection
- SQL injection prevention
- Rate limiting
- Secure payment processing

### 10. Future Enhancements
- Multi-language support (English, Indonesian)
- Mobile app (React Native)
- Loyalty program
- Referral system
- Live chat support
- Advanced analytics
- Dynamic pricing
- Fleet tracking (GPS)
- Automated reminders
- Review and rating system
- Blog/Content marketing
- Social media integration

### 11. Success Metrics
- Number of bookings per month
- Conversion rate (visitor to booking)
- Average booking value
- Customer satisfaction score
- Website traffic
- Mobile vs desktop usage
- Bounce rate
- Time on site
- Return customer rate

### 12. Launch Plan

#### Phase 1 (MVP) - Current
- Landing page with static catalog
- Contact form
- Basic information

#### Phase 2
- Backend implementation
- Database setup
- Booking system
- Email notifications

#### Phase 3
- Payment integration
- User authentication
- User dashboard

#### Phase 4
- Admin dashboard
- Advanced features
- Mobile app
