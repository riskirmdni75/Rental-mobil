# AI Development Guidelines
## Website Rental Mobil - Development Instructions

### Project Structure
```
my-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Landing page
│   │   ├── cars/               # Cars listing page
│   │   ├── car/[id]/          # Car detail page
│   │   ├── booking/           # Booking page
│   │   └── api/               # API routes
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── CarCard.tsx
│   │   ├── BookingForm.tsx
│   │   ├── ChatBot.tsx        # AI ChatBot component
│   │   └── ...
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── constants.ts
│   │   └── types.ts
│   └── styles/
│       └── globals.css
├── public/
│   ├── images/
│   └── ...
└── skills/
    ├── prd.md
    ├── ai.md
    └── CHATBOT.md              # ChatBot documentation
```

### Code Standards

#### 1. TypeScript
- Always use TypeScript for type safety
- Define interfaces for all data structures
- Use proper typing for props and function parameters
- Avoid `any` type unless absolutely necessary

Example:
```typescript
interface Car {
  id: number;
  name: string;
  price: number;
  seats: number;
  transmission: 'Manual' | 'Automatic';
  fuel: 'Bensin' | 'Diesel' | 'Electric';
  image: string;
  available: boolean;
}
```

#### 2. Component Structure
- Use functional components with TypeScript
- Keep components small and focused (Single Responsibility)
- Extract reusable logic into custom hooks
- Use proper prop typing

Example:
```typescript
interface CarCardProps {
  car: Car;
  onSelect?: (carId: number) => void;
}

export default function CarCard({ car, onSelect }: CarCardProps) {
  // Component logic
}
```

#### 3. Styling with Tailwind
- Use Tailwind utility classes
- Follow mobile-first responsive design
- Use consistent spacing (4, 6, 8, 12, 16, 20, 24)
- Extract repeated patterns into components
- Use custom colors from theme

#### 4. File Naming
- Components: PascalCase (e.g., `CarCard.tsx`)
- Utilities: camelCase (e.g., `formatPrice.ts`)
- Pages: lowercase (e.g., `page.tsx`)
- Constants: UPPER_SNAKE_CASE

#### 5. State Management
- Use React hooks (useState, useEffect, etc.)
- For complex state, consider useReducer
- For global state (future): Zustand or Context API
- Keep state as close to where it's used as possible

#### 6. Data Fetching (Future Backend)
- Use React Server Components where possible
- For client-side: use SWR or React Query
- Implement proper loading and error states
- Add proper error boundaries

#### 7. Performance Optimization
- Use Next.js Image component for all images
- Implement lazy loading for non-critical components
- Memoize expensive calculations with useMemo
- Use useCallback for event handlers passed as props
- Implement code splitting with dynamic imports

#### 8. Accessibility
- Use semantic HTML elements
- Add proper ARIA labels where needed
- Ensure keyboard navigation works
- Maintain proper heading hierarchy
- Ensure color contrast meets WCAG standards
- Test with screen readers

#### 9. SEO
- Add proper meta tags in layout
- Use Next.js Metadata API
- Implement proper heading structure (h1, h2, h3)
- Add alt text to all images
- Create sitemap.xml
- Implement structured data (JSON-LD)

### Development Workflow

#### 1. Creating New Features
1. Check PRD for requirements
2. Create component structure
3. Implement UI with Tailwind
4. Add TypeScript interfaces
5. Implement functionality
6. Test responsive design
7. Test accessibility
8. Optimize performance
9. Document if needed

#### 2. Code Review Checklist
- [ ] TypeScript types are properly defined
- [ ] Component is properly typed
- [ ] Responsive design works on all breakpoints
- [ ] Accessibility standards are met
- [ ] No console errors or warnings
- [ ] Performance is optimized
- [ ] Code follows project conventions
- [ ] Comments are added where needed

#### 3. Testing Strategy
- Manual testing on different devices
- Test all user flows
- Test edge cases
- Test error states
- Accessibility testing
- Performance testing (Lighthouse)

### Component Development Guidelines

#### Creating a Car Card Component
```typescript
interface CarCardProps {
  car: Car;
  onSelect?: (carId: number) => void;
  variant?: 'default' | 'featured';
}

export default function CarCard({ 
  car, 
  onSelect, 
  variant = 'default' 
}: CarCardProps) {
  return (
    <div className={`
      bg-white rounded-xl shadow-lg overflow-hidden
      hover:shadow-2xl transition transform hover:-translate-y-1
      ${variant === 'featured' ? 'ring-2 ring-indigo-500' : ''}
    `}>
      {/* Card content */}
    </div>
  );
}
```

#### Creating a Booking Form Component
```typescript
interface BookingFormProps {
  carId: number;
  onSubmit: (data: BookingData) => void;
}

export default function BookingForm({ carId, onSubmit }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingData>({
    // Initial state
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validation
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
}
```

### Styling Guidelines

#### Color Palette
- Primary: Indigo (indigo-600, indigo-700, indigo-500)
- Secondary: Blue (blue-600, blue-500)
- Accent: Gradient from blue to indigo
- Neutral: Gray scale
- Success: Green
- Error: Red
- Warning: Yellow

#### Typography
- Headings: font-bold, various sizes
- Body: font-normal, text-base
- Small text: text-sm
- Links: text-indigo-600 hover:text-indigo-700

#### Spacing
- Section padding: py-20
- Container max-width: max-w-7xl
- Card padding: p-6
- Gap between elements: gap-4, gap-6, gap-8

### Common Patterns

#### Button Component
```typescript
<button className="
  bg-indigo-600 text-white 
  px-6 py-3 rounded-lg 
  hover:bg-indigo-700 transition 
  font-medium shadow-lg
">
  Button Text
</button>
```

#### Card Component
```typescript
<div className="
  bg-white rounded-xl shadow-lg 
  p-6 hover:shadow-2xl transition
">
  {/* Card content */}
</div>
```

#### Section Container
```typescript
<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Section content */}
  </div>
</section>
```

### Future Backend Integration

#### API Routes Structure
```
src/app/api/
├── cars/
│   ├── route.ts           # GET /api/cars (list)
│   └── [id]/
│       └── route.ts       # GET /api/cars/:id (detail)
├── bookings/
│   ├── route.ts           # POST /api/bookings
│   └── [id]/
│       └── route.ts       # GET /api/bookings/:id
└── auth/
    ├── login/
    └── register/
```

#### Database Schema (Future)
```sql
-- Cars table
CREATE TABLE cars (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  model VARCHAR(255),
  brand VARCHAR(255),
  year INTEGER,
  price INTEGER NOT NULL,
  seats INTEGER,
  transmission VARCHAR(50),
  fuel VARCHAR(50),
  image_url TEXT,
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Bookings table
CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  car_id INTEGER REFERENCES cars(id),
  user_id INTEGER REFERENCES users(id),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  total_price INTEGER,
  status VARCHAR(50) DEFAULT 'pending',
  with_driver BOOLEAN DEFAULT false,
  pickup_location TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  phone VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Deployment Guidelines

#### Environment Variables
```env
# Database
DATABASE_URL=

# Authentication
NEXTAUTH_SECRET=
NEXTAUTH_URL=

# Payment
MIDTRANS_SERVER_KEY=
MIDTRANS_CLIENT_KEY=

# Email
SENDGRID_API_KEY=

# Others
NEXT_PUBLIC_API_URL=
```

#### Build & Deploy
```bash
# Development
npm run dev

# Build
npm run build

# Production
npm run start

# Lint
npm run lint
```

### Error Handling

#### Client-side Errors
```typescript
try {
  // API call
} catch (error) {
  console.error('Error:', error);
  // Show user-friendly error message
  toast.error('Terjadi kesalahan. Silakan coba lagi.');
}
```

#### Loading States
```typescript
const [loading, setLoading] = useState(false);

const handleSubmit = async () => {
  setLoading(true);
  try {
    // Operation
  } finally {
    setLoading(false);
  }
};
```

### Best Practices Summary

1. **Always use TypeScript** - Type everything properly
2. **Mobile-first design** - Start with mobile, scale up
3. **Performance matters** - Optimize images, lazy load, code split
4. **Accessibility first** - Semantic HTML, ARIA labels, keyboard nav
5. **Clean code** - Small functions, single responsibility
6. **Reusable components** - DRY principle
7. **Proper error handling** - Never fail silently
8. **User feedback** - Loading states, success messages, errors
9. **SEO optimization** - Meta tags, semantic HTML, structured data
10. **Security** - Input validation, sanitization, HTTPS

### Quick Reference

#### Common Commands
```bash
# Start dev server
npm run dev

# Build production
npm run build

# Run linter
npm run lint

# Format code
npm run format
```

#### Useful Resources
- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- TypeScript: https://www.typescriptlang.org/docs
- React: https://react.dev
