# 💬 ChatBot Documentation - RentalMobil

## Overview

ChatBot AI assistant untuk website rental mobil yang dapat menjawab pertanyaan pelanggan secara otomatis 24/7.

## Features

### ✨ Core Features

1. **Real-time Chat Interface**
   - Floating chat button (bottom-right)
   - Smooth animations
   - Responsive design
   - Auto-scroll to latest message
   - Typing indicator

2. **Quick Replies**
   - 🚗 Lihat Mobil
   - 💰 Info Harga
   - 📋 Syarat Rental
   - 📞 Hubungi Kami

3. **Smart Responses**
   - Keyword-based matching
   - Context-aware answers
   - Comprehensive information
   - Friendly tone

4. **Premium Design**
   - Matches BMW-inspired theme
   - Dark mode interface
   - Gradient accents
   - Smooth transitions

## Keyword Detection

### Supported Keywords

#### 1. Harga / Price
**Keywords:** `harga`, `biaya`, `tarif`, `price`

**Response:**
- Rental harian, mingguan, bulanan
- Diskon informasi
- Harga supir
- Included services

#### 2. Mobil / Cars
**Keywords:** `mobil`, `car`, `kendaraan`, `armada`

**Response:**
- List kategori mobil (Luxury, SUV, MPV)
- Contoh model mobil
- Kondisi armada

#### 3. Booking / Pemesanan
**Keywords:** `booking`, `pesan`, `sewa`, `rental`

**Response:**
- 5 langkah booking
- Kontak informasi
- Cara pembayaran

#### 4. Syarat / Requirements
**Keywords:** `syarat`, `ketentuan`, `requirement`

**Response:**
- Dokumen yang diperlukan
- Usia minimal
- Pengalaman mengemudi

#### 5. Lokasi / Location
**Keywords:** `lokasi`, `alamat`, `dimana`, `location`

**Response:**
- Daftar kota tersedia
- Layanan antar-jemput
- Airport service

#### 6. Supir / Driver
**Keywords:** `supir`, `driver`, `sopir`

**Response:**
- Opsi dengan/tanpa supir
- Harga supir
- Kualifikasi supir

#### 7. Promo / Discount
**Keywords:** `promo`, `diskon`, `discount`, `special`

**Response:**
- Promo terkini
- Diskon rental panjang
- Special offers

#### 8. Kontak / Contact
**Keywords:** `kontak`, `hubungi`, `contact`, `whatsapp`

**Response:**
- WhatsApp number
- Email
- Phone
- Alamat

#### 9. Jam Operasional
**Keywords:** `jam`, `waktu`, `buka`, `operasional`

**Response:**
- 24/7 service
- Layanan shift

#### 10. Asuransi / Insurance
**Keywords:** `asuransi`, `insurance`, `kecelakaan`

**Response:**
- Jenis asuransi
- Coverage
- Roadside assistance

## Technical Implementation

### Component Structure

```typescript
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
```

### State Management

```typescript
const [isOpen, setIsOpen] = useState(false);
const [messages, setMessages] = useState<Message[]>([]);
const [inputValue, setInputValue] = useState("");
const [isTyping, setIsTyping] = useState(false);
```

### Response Logic

```typescript
const generateResponse = (input: string): string => {
  const lowerInput = input.toLowerCase();
  
  // Keyword matching
  if (lowerInput.includes("harga")) {
    return "Response about pricing...";
  }
  
  // ... more conditions
  
  // Default response
  return "Default fallback response...";
}
```

## Customization

### Adding New Keywords

1. **Open** `src/components/ChatBot.tsx`
2. **Find** `generateResponse` function
3. **Add** new condition:

```typescript
if (
  lowerInput.includes("your_keyword") ||
  lowerInput.includes("alternative_keyword")
) {
  return "Your custom response here";
}
```

### Adding Quick Replies

```typescript
const quickReplies: QuickReply[] = [
  {
    id: "5",
    text: "🎁 New Quick Reply",
    response: "Response when this quick reply is clicked"
  },
];
```

### Styling Customization

```typescript
// Chat button position
className="fixed bottom-6 right-6"

// Chat window size
className="w-96 h-[600px]"

// Colors
className="bg-blue-600" // Change to your brand color
```

## User Experience

### Conversation Flow

1. **User clicks chat button**
   - Chat window opens
   - Welcome message displayed
   - Quick replies shown

2. **User selects quick reply or types message**
   - Message sent
   - Typing indicator shows
   - Bot responds after 1 second

3. **Bot provides answer**
   - Comprehensive information
   - Related suggestions
   - Contact information if needed

4. **Continuous conversation**
   - Multiple questions supported
   - Context maintained
   - Easy to close/reopen

## Best Practices

### Response Writing

1. **Be Concise** - Short paragraphs
2. **Use Emojis** - Visual appeal (🚗 💰 📱)
3. **Format Well** - Use line breaks and bullets
4. **Include CTAs** - Next steps or contact info
5. **Be Helpful** - Anticipate follow-up questions

### Keywords Selection

1. **Cover Variations** - Include typos and alternatives
2. **Multi-language** - Indonesian and English
3. **Natural Language** - How users actually ask
4. **Case Insensitive** - Use `.toLowerCase()`

### Performance

1. **Lazy Load** - Only load when chat opens
2. **Debounce Input** - Prevent spam
3. **Limit History** - Store max 50 messages
4. **Optimize Images** - If adding image support

## Future Enhancements

### Phase 2
- [ ] AI/ML integration (OpenAI, Gemini)
- [ ] Natural Language Processing
- [ ] Sentiment analysis
- [ ] Multi-language support

### Phase 3
- [ ] Voice input/output
- [ ] Image sharing
- [ ] File upload (documents)
- [ ] Live agent handoff

### Phase 4
- [ ] Analytics dashboard
- [ ] Conversation history
- [ ] User preferences
- [ ] Personalization

## Analytics & Monitoring

### Metrics to Track

1. **Usage Metrics**
   - Total conversations
   - Messages per conversation
   - Most common questions
   - Response satisfaction

2. **Performance Metrics**
   - Response time
   - Error rate
   - Keyword match rate
   - Fallback response rate

3. **Business Metrics**
   - Leads generated
   - Bookings from chat
   - Most requested cars
   - Peak usage times

### Implementation

```typescript
// Add tracking
const trackEvent = (event: string, data: any) => {
  // Google Analytics
  gtag('event', event, data);
  
  // Custom analytics
  fetch('/api/analytics', {
    method: 'POST',
    body: JSON.stringify({ event, data })
  });
};

// Track message sent
trackEvent('chat_message_sent', {
  message: messageText,
  timestamp: new Date()
});
```

## Troubleshooting

### Common Issues

**1. Chat button not showing**
- Check z-index (should be z-50)
- Verify component is imported
- Check responsive breakpoints

**2. Messages not scrolling**
- Check `messagesEndRef` is attached
- Verify `scrollToBottom()` is called
- Check overflow-y-auto on container

**3. Typing indicator stuck**
- Ensure `setIsTyping(false)` in finally block
- Check setTimeout is working
- Verify state updates

**4. Build errors with Date()**
- Use useEffect for initialization
- Don't use Date in initial state
- Check SSR compatibility

## API Integration (Future)

### Backend Endpoint

```typescript
// pages/api/chat.ts
export default async function handler(req, res) {
  const { message, conversationId } = req.body;
  
  // Process with AI
  const response = await processMessage(message);
  
  // Log conversation
  await logConversation(conversationId, message, response);
  
  return res.json({ response });
}
```

### OpenAI Integration

```typescript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function getAIResponse(message: string) {
  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: "You are a helpful car rental assistant..."
      },
      {
        role: "user",
        content: message
      }
    ]
  });
  
  return completion.choices[0].message.content;
}
```

## Security

### Best Practices

1. **Input Sanitization**
   - Remove HTML/scripts
   - Validate input length
   - Block malicious patterns

2. **Rate Limiting**
   - Max messages per minute
   - Cooldown period
   - Block spam

3. **Data Privacy**
   - Don't store sensitive info
   - Encrypt conversations
   - GDPR compliance

```typescript
// Input sanitization
const sanitizeInput = (input: string) => {
  return input
    .trim()
    .replace(/<[^>]*>/g, '') // Remove HTML
    .substring(0, 500); // Limit length
};
```

## Testing

### Test Cases

1. **Basic Functionality**
   - Open/close chat
   - Send message
   - Receive response
   - Quick replies work

2. **Keyword Detection**
   - Test all keyword groups
   - Verify correct responses
   - Check typo tolerance

3. **Edge Cases**
   - Empty message
   - Very long message
   - Special characters
   - Multiple spaces

4. **Responsive Design**
   - Mobile view
   - Tablet view
   - Desktop view
   - Orientation changes

### Manual Testing

```bash
# Test keywords
- "harga mobil berapa?"
- "saya mau booking"
- "syarat rental apa saja?"
- "lokasi dimana?"
- "ada promo?"
```

## Maintenance

### Regular Updates

1. **Weekly**
   - Review common questions
   - Add new keywords
   - Update responses

2. **Monthly**
   - Analyze conversations
   - Improve responses
   - Add new features

3. **Quarterly**
   - Major updates
   - Performance optimization
   - User feedback implementation

## Support

### Documentation
- Component: `src/components/ChatBot.tsx`
- Styling: Inline Tailwind classes
- Logic: `generateResponse()` function

### Contact
For support or questions:
- Create GitHub issue
- Email: dev@rentalmobil.com
- Slack: #chatbot-support

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**Author:** RentalMobil Dev Team
