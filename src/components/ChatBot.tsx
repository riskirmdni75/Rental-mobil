"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

interface QuickReply {
  id: string;
  text: string;
  response: string;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize messages on client side only
  useEffect(() => {
    if (!isInitialized) {
      setMessages([
        {
          id: 1,
          text: "Halo! Selamat datang di RentalMobil. Saya asisten virtual Anda. Ada yang bisa saya bantu?",
          sender: "bot",
          timestamp: new Date(),
        },
      ]);
      setIsInitialized(true);
    }
  }, [isInitialized]);

  const quickReplies: QuickReply[] = [
    {
      id: "1",
      text: "🚗 Lihat Mobil",
      response: "Kami memiliki berbagai pilihan mobil premium:\n\n• BMW 3 Series (Luxury) - Rp 1.2M/hari\n• Mercedes C-Class (Luxury) - Rp 1.5M/hari\n• Toyota Fortuner (SUV) - Rp 800K/hari\n• Honda CR-V (SUV) - Rp 700K/hari\n• Toyota Alphard (MPV) - Rp 1.8M/hari\n• Hyundai Staria (MPV) - Rp 900K/hari\n\nScroll ke bawah untuk melihat detail lengkap setiap mobil!",
    },
    {
      id: "2",
      text: "💰 Info Harga",
      response: "Harga rental kami sangat kompetitif:\n\n📋 Rental Harian: Mulai dari Rp 300K\n📅 Rental Mingguan: Diskon 10%\n🗓️ Rental Bulanan: Diskon 20%\n👨‍✈️ Dengan Supir: +Rp 200K/hari\n\nSemua harga sudah termasuk asuransi!\n\nMau booking sekarang?",
    },
    {
      id: "3",
      text: "📋 Syarat Rental",
      response: "Syarat untuk rental mobil:\n\n✅ KTP Asli\n✅ SIM A yang masih berlaku\n✅ Deposit sesuai jenis mobil\n✅ Minimal usia 21 tahun\n✅ Pengalaman menyetir min. 1 tahun\n\nUntuk rental dengan supir, hanya perlu KTP saja!",
    },
    {
      id: "4",
      text: "📞 Hubungi Kami",
      response: "Hubungi kami melalui:\n\n📱 WhatsApp: +62 812-3456-7890\n📧 Email: info@rentalmobil.com\n📍 Alamat: Jakarta, Indonesia\n⏰ Layanan: 24/7\n\nTim kami siap membantu Anda kapan saja!",
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot thinking
    setTimeout(() => {
      const botResponse = generateResponse(messageText);
      const botMessage: Message = {
        id: Date.now() + 1,
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const generateResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();

    // Keywords matching
    if (
      lowerInput.includes("harga") ||
      lowerInput.includes("biaya") ||
      lowerInput.includes("tarif") ||
      lowerInput.includes("price")
    ) {
      return "Harga rental kami sangat terjangkau!\n\n📋 Rental Harian: Mulai dari Rp 300K\n📅 Rental Mingguan: Diskon 10%\n🗓️ Rental Bulanan: Diskon 20%\n👨‍✈️ Dengan Supir: +Rp 200K/hari\n\nSemua harga sudah termasuk asuransi dan BBM pertama. Mau booking?";
    }

    if (
      lowerInput.includes("mobil") ||
      lowerInput.includes("car") ||
      lowerInput.includes("kendaraan") ||
      lowerInput.includes("armada")
    ) {
      return "Kami punya berbagai pilihan mobil premium:\n\n🏆 Luxury: BMW 3 Series, Mercedes C-Class\n🚙 SUV: Toyota Fortuner, Honda CR-V\n👨‍👩‍👧‍👦 MPV: Toyota Alphard, Hyundai Staria\n\nSemua mobil dalam kondisi prima dan terawat!\n\nMobil mana yang Anda minati?";
    }

    if (
      lowerInput.includes("booking") ||
      lowerInput.includes("pesan") ||
      lowerInput.includes("sewa") ||
      lowerInput.includes("rental")
    ) {
      return "Proses booking sangat mudah!\n\n1️⃣ Pilih mobil yang Anda inginkan\n2️⃣ Tentukan tanggal rental\n3️⃣ Isi data diri\n4️⃣ Lakukan pembayaran\n5️⃣ Mobil siap digunakan!\n\nHubungi kami di:\n📱 WhatsApp: +62 812-3456-7890\n📧 Email: info@rentalmobil.com";
    }

    if (
      lowerInput.includes("syarat") ||
      lowerInput.includes("ketentuan") ||
      lowerInput.includes("requirement")
    ) {
      return "Syarat rental mobil:\n\n✅ KTP Asli\n✅ SIM A yang masih berlaku\n✅ Deposit sesuai jenis mobil\n✅ Minimal usia 21 tahun\n✅ Pengalaman menyetir min. 1 tahun\n\nUntuk rental dengan supir, hanya perlu KTP!\n\nAda pertanyaan lain?";
    }

    if (
      lowerInput.includes("lokasi") ||
      lowerInput.includes("alamat") ||
      lowerInput.includes("dimana") ||
      lowerInput.includes("location")
    ) {
      return "Kami melayani di:\n\n📍 Jakarta dan sekitarnya\n📍 Bandung\n📍 Surabaya\n📍 Bali\n📍 Dan 50+ kota lainnya!\n\n🚗 Layanan antar-jemput tersedia\n✈️ Penjemputan bandara tersedia\n\nDi kota mana Anda butuh mobil?";
    }

    if (
      lowerInput.includes("supir") ||
      lowerInput.includes("driver") ||
      lowerInput.includes("sopir")
    ) {
      return "Kami menyediakan 2 opsi:\n\n🔑 Lepas Kunci (Self Drive)\nAnda yang mengemudi sendiri\n\n👨‍✈️ Dengan Supir (With Driver)\nSupir profesional +Rp 200K/hari\n\nSupir kami:\n✅ Berpengalaman\n✅ Ramah & profesional\n✅ Mengenal rute dengan baik\n\nMau dengan supir atau lepas kunci?";
    }

    if (
      lowerInput.includes("promo") ||
      lowerInput.includes("diskon") ||
      lowerInput.includes("discount") ||
      lowerInput.includes("special")
    ) {
      return "🎉 PROMO SPESIAL BULAN INI!\n\n💫 Diskon 20% untuk rental mingguan\n💫 Diskon 30% untuk rental bulanan\n💫 Gratis antar-jemput area Jakarta\n💫 Free upgrade mobil (syarat & ketentuan berlaku)\n\n⏰ Promo terbatas! Booking sekarang juga!\n\nMau manfaatkan promo?";
    }

    if (
      lowerInput.includes("kontak") ||
      lowerInput.includes("hubungi") ||
      lowerInput.includes("contact") ||
      lowerInput.includes("telpon") ||
      lowerInput.includes("whatsapp")
    ) {
      return "Hubungi kami:\n\n📱 WhatsApp: +62 812-3456-7890\n📧 Email: info@rentalmobil.com\n📞 Telepon: +62 21-1234-5678\n📍 Alamat: Jakarta, Indonesia\n\n⏰ Customer Service 24/7\n💬 Fast response!\n\nTunggu apalagi? Hubungi sekarang!";
    }

    if (
      lowerInput.includes("jam") ||
      lowerInput.includes("waktu") ||
      lowerInput.includes("buka") ||
      lowerInput.includes("operasional")
    ) {
      return "⏰ LAYANAN 24/7!\n\nKami buka setiap hari, 24 jam non-stop!\n\n🌞 Pagi (06:00-12:00): Normal rate\n🌆 Sore (12:00-18:00): Normal rate\n🌙 Malam (18:00-06:00): Normal rate\n\nCustomer service siap membantu kapan saja!\n\nMau booking sekarang?";
    }

    if (
      lowerInput.includes("asuransi") ||
      lowerInput.includes("insurance") ||
      lowerInput.includes("kecelakaan")
    ) {
      return "🛡️ PROTEKSI LENGKAP!\n\nSemua mobil kami sudah diasuransikan:\n\n✅ Asuransi All Risk\n✅ Perlindungan penumpang\n✅ 24/7 roadside assistance\n✅ Ganti mobil jika bermasalah\n\nAnda bisa rental dengan tenang!\n\nAda pertanyaan lain tentang asuransi?";
    }

    if (
      lowerInput.includes("terima kasih") ||
      lowerInput.includes("thank") ||
      lowerInput.includes("makasih")
    ) {
      return "Sama-sama! 😊\n\nSenang bisa membantu Anda!\n\nJika ada pertanyaan lain atau ingin booking, jangan ragu hubungi kami ya!\n\n📱 WhatsApp: +62 812-3456-7890\n\nSelamat mencari mobil yang tepat! 🚗✨";
    }

    if (
      lowerInput.includes("halo") ||
      lowerInput.includes("hai") ||
      lowerInput.includes("hello") ||
      lowerInput.includes("hi")
    ) {
      return "Halo! 👋\n\nSelamat datang di RentalMobil!\n\nAda yang bisa saya bantu?\n\nAnda bisa:\n• Lihat daftar mobil\n• Tanya harga\n• Info syarat rental\n• Promo terbaru\n• Atau tanya apapun!\n\nSilakan pilih quick reply di bawah atau ketik pertanyaan Anda! 😊";
    }

    // Default response
    return "Terima kasih atas pertanyaan Anda! 😊\n\nMaaf, saya belum bisa menjawab pertanyaan tersebut dengan spesifik.\n\nAnda bisa:\n1️⃣ Pilih quick reply di bawah\n2️⃣ Hubungi langsung via WhatsApp: +62 812-3456-7890\n3️⃣ Email: info@rentalmobil.com\n\nTim kami siap membantu 24/7!";
  };

  const handleQuickReply = (reply: QuickReply) => {
    handleSend(reply.text);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-blue-500 to-blue-700 text-white p-4 rounded-full shadow-2xl hover:shadow-blue-500/50 hover:scale-110 transition-all duration-300"
        aria-label="Open chat"
      >
        {isOpen ? (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          </svg>
        )}
        {/* Notification badge */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
            1
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-8rem)] bg-gradient-to-b from-gray-900 to-black border border-white/20 rounded-lg shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold text-xl">R</span>
              </div>
              <div>
                <h3 className="font-bold text-white">RentalMobil Assistant</h3>
                <p className="text-xs text-blue-100">Online • Fast response</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 p-2 rounded-full transition"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-800 text-gray-100 border border-white/10"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line leading-relaxed">
                    {message.text}
                  </p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-800 border border-white/10 rounded-lg p-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                    <span
                      className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></span>
                    <span
                      className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="p-3 border-t border-white/10 bg-black/30">
            <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide">
              Quick Replies:
            </p>
            <div className="grid grid-cols-2 gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply.id}
                  onClick={() => handleQuickReply(reply)}
                  className="text-xs bg-gray-800 hover:bg-blue-600 text-gray-300 hover:text-white px-3 py-2 rounded-md transition border border-white/10 hover:border-blue-500"
                >
                  {reply.text}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10 bg-black/50">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ketik pesan Anda..."
                className="flex-1 bg-gray-800 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 border border-white/10"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
