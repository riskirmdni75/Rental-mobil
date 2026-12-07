import { sanitizeInput } from "./utils";

export interface QuickReply {
  id: string;
  text: string;
  response: string;
}

export const QUICK_REPLIES: QuickReply[] = [
  {
    id: "1",
    text: "🚗 Lihat Mobil",
    response:
      "Kami memiliki berbagai pilihan mobil premium:\n\n• BMW 3 Series (Luxury) - Rp 1.2M/hari\n• Mercedes C-Class (Luxury) - Rp 1.5M/hari\n• Toyota Fortuner (SUV) - Rp 800K/hari\n• Honda CR-V (SUV) - Rp 700K/hari\n• Toyota Alphard (MPV) - Rp 1.8M/hari\n• Hyundai Staria (MPV) - Rp 900K/hari\n\nScroll ke bawah untuk melihat detail lengkap setiap mobil!",
  },
  {
    id: "2",
    text: "💰 Info Harga",
    response:
      "Harga rental kami sangat kompetitif:\n\n📋 Rental Harian: Mulai dari Rp 300K\n📅 Rental Mingguan: Diskon 10%\n🗓️ Rental Bulanan: Diskon 20%\n👨‍✈️ Dengan Supir: +Rp 200K/hari\n\nSemua harga sudah termasuk asuransi!\n\nMau booking sekarang?",
  },
  {
    id: "3",
    text: "📋 Syarat Rental",
    response:
      "Syarat untuk rental mobil:\n\n✅ KTP Asli\n✅ SIM A yang masih berlaku\n✅ Deposit sesuai jenis mobil\n✅ Minimal usia 21 tahun\n✅ Pengalaman menyetir min. 1 tahun\n\nUntuk rental dengan supir, hanya perlu KTP saja!",
  },
  {
    id: "4",
    text: "📞 Hubungi Kami",
    response:
      "Hubungi kami melalui:\n\n📱 WhatsApp: +62 812-3456-7890\n📧 Email: info@rentalmobil.com\n📍 Alamat: Jakarta, Indonesia\n⏰ Layanan: 24/7\n\nTim kami siap membantu Anda kapan saja!",
  },
];

// Keywords and their responses
const RESPONSE_MAP: Record<string, string> = {
  harga:
    "Harga rental kami sangat terjangkau!\n\n📋 Rental Harian: Mulai dari Rp 300K\n📅 Rental Mingguan: Diskon 10%\n🗓️ Rental Bulanan: Diskon 20%\n👨‍✈️ Dengan Supir: +Rp 200K/hari\n\nSemua harga sudah termasuk asuransi dan BBM pertama. Mau booking?",
  
  mobil:
    "Kami punya berbagai pilihan mobil premium:\n\n🏆 Luxury: BMW 3 Series, Mercedes C-Class\n🚙 SUV: Toyota Fortuner, Honda CR-V\n👨‍👩‍👧‍👦 MPV: Toyota Alphard, Hyundai Staria\n\nSemua mobil dalam kondisi prima dan terawat!\n\nMobil mana yang Anda minati?",
  
  booking:
    "Proses booking sangat mudah!\n\n1️⃣ Pilih mobil yang Anda inginkan\n2️⃣ Tentukan tanggal rental\n3️⃣ Isi data diri\n4️⃣ Lakukan pembayaran\n5️⃣ Mobil siap digunakan!\n\nHubungi kami di:\n📱 WhatsApp: +62 812-3456-7890\n📧 Email: info@rentalmobil.com",
  
  syarat:
    "Syarat rental mobil:\n\n✅ KTP Asli\n✅ SIM A yang masih berlaku\n✅ Deposit sesuai jenis mobil\n✅ Minimal usia 21 tahun\n✅ Pengalaman menyetir min. 1 tahun\n\nUntuk rental dengan supir, hanya perlu KTP!\n\nAda pertanyaan lain?",
  
  lokasi:
    "Kami melayani di:\n\n📍 Jakarta dan sekitarnya\n📍 Bandung\n📍 Surabaya\n📍 Bali\n📍 Dan 50+ kota lainnya!\n\n🚗 Layanan antar-jemput tersedia\n✈️ Penjemputan bandara tersedia\n\nDi kota mana Anda butuh mobil?",
  
  supir:
    "Kami menyediakan 2 opsi:\n\n🔑 Lepas Kunci (Self Drive)\nAnda yang mengemudi sendiri\n\n👨‍✈️ Dengan Supir (With Driver)\nSupir profesional +Rp 200K/hari\n\nSupir kami:\n✅ Berpengalaman\n✅ Ramah & profesional\n✅ Mengenal rute dengan baik\n\nMau dengan supir atau lepas kunci?",
  
  promo:
    "🎉 PROMO SPESIAL BULAN INI!\n\n💫 Diskon 20% untuk rental mingguan\n💫 Diskon 30% untuk rental bulanan\n💫 Gratis antar-jemput area Jakarta\n💫 Free upgrade mobil (syarat & ketentuan berlaku)\n\n⏰ Promo terbatas! Booking sekarang juga!\n\nMau manfaatkan promo?",
  
  kontak:
    "Hubungi kami:\n\n📱 WhatsApp: +62 812-3456-7890\n📧 Email: info@rentalmobil.com\n📞 Telepon: +62 21-1234-5678\n📍 Alamat: Jakarta, Indonesia\n\n⏰ Customer Service 24/7\n💬 Fast response!\n\nTunggu apalagi? Hubungi sekarang!",
  
  jam:
    "⏰ LAYANAN 24/7!\n\nKami buka setiap hari, 24 jam non-stop!\n\n🌞 Pagi (06:00-12:00): Normal rate\n🌆 Sore (12:00-18:00): Normal rate\n🌙 Malam (18:00-06:00): Normal rate\n\nCustomer service siap membantu kapan saja!\n\nMau booking sekarang?",
  
  asuransi:
    "🛡️ PROTEKSI LENGKAP!\n\nSemua mobil kami sudah diasuransikan:\n\n✅ Asuransi All Risk\n✅ Perlindungan penumpang\n✅ 24/7 roadside assistance\n✅ Ganti mobil jika bermasalah\n\nAnda bisa rental dengan tenang!\n\nAda pertanyaan lain tentang asuransi?",
  
  thanks:
    "Sama-sama! 😊\n\nSenang bisa membantu Anda!\n\nJika ada pertanyaan lain atau ingin booking, jangan ragu hubungi kami ya!\n\n📱 WhatsApp: +62 812-3456-7890\n\nSelamat mencari mobil yang tepat! 🚗✨",
  
  greeting:
    "Halo! 👋\n\nSelamat datang di RentalMobil!\n\nAda yang bisa saya bantu?\n\nAnda bisa:\n• Lihat daftar mobil\n• Tanya harga\n• Info syarat rental\n• Promo terbaru\n• Atau tanya apapun!\n\nSilakan pilih quick reply di bawah atau ketik pertanyaan Anda! 😊",
};

// Keywords mapping
const KEYWORDS_MAP: Record<string, string[]> = {
  harga: ["harga", "biaya", "tarif", "price", "cost"],
  mobil: ["mobil", "car", "kendaraan", "armada", "vehicle"],
  booking: ["booking", "pesan", "sewa", "rental", "book"],
  syarat: ["syarat", "ketentuan", "requirement", "persyaratan"],
  lokasi: ["lokasi", "alamat", "dimana", "location", "address"],
  supir: ["supir", "driver", "sopir", "dengan supir"],
  promo: ["promo", "diskon", "discount", "special", "penawaran"],
  kontak: ["kontak", "hubungi", "contact", "telpon", "whatsapp", "email"],
  jam: ["jam", "waktu", "buka", "operasional", "hours"],
  asuransi: ["asuransi", "insurance", "kecelakaan", "proteksi"],
  thanks: ["terima kasih", "thank", "makasih", "thanks"],
  greeting: ["halo", "hai", "hello", "hi", "hola"],
};

/**
 * Generate response based on user input
 * @param input - User's message (will be sanitized)
 * @returns Bot response string
 */
export function generateResponse(input: string): string {
  // Sanitize input first
  const sanitized = sanitizeInput(input);
  if (!sanitized) {
    return "Mohon masukkan pesan yang valid.";
  }
  
  const lowerInput = sanitized.toLowerCase();
  
  // Check each keyword category
  for (const [category, keywords] of Object.entries(KEYWORDS_MAP)) {
    if (keywords.some((keyword) => lowerInput.includes(keyword))) {
      return RESPONSE_MAP[category];
    }
  }
  
  // Default response
  return "Terima kasih atas pertanyaan Anda! 😊\n\nMaaf, saya belum bisa menjawab pertanyaan tersebut dengan spesifik.\n\nAnda bisa:\n1️⃣ Pilih quick reply di bawah\n2️⃣ Hubungi langsung via WhatsApp: +62 812-3456-7890\n3️⃣ Email: info@rentalmobil.com\n\nTim kami siap membantu 24/7!";
}

/**
 * Welcome message for new chat
 */
export const WELCOME_MESSAGE = "Halo! Selamat datang di RentalMobil. Saya asisten virtual Anda. Ada yang bisa saya bantu?";
