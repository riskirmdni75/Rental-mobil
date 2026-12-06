# 🚀 Deployment Guide - RentalMobil

Panduan lengkap untuk deploy website rental mobil Anda ke berbagai platform.

## 📋 Pre-deployment Checklist

Sebelum deploy, pastikan:

- [ ] Build berhasil tanpa error (`npm run build`)
- [ ] Tidak ada TypeScript errors
- [ ] Tidak ada ESLint warnings
- [ ] Semua environment variables sudah disiapkan
- [ ] Meta tags dan SEO sudah dioptimasi
- [ ] Images sudah dioptimasi
- [ ] Testing di berbagai devices
- [ ] Performance Lighthouse score > 90

## 🌐 Deployment Options

### 1. Vercel (Recommended) ⭐

**Kenapa Vercel?**
- Zero-config deployment untuk Next.js
- Automatic HTTPS
- Global CDN
- Preview deployments untuk setiap branch
- Free tier yang generous

**Steps:**

1. **Push ke GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Connect ke Vercel**
   - Buka [vercel.com](https://vercel.com)
   - Sign in dengan GitHub
   - Click "Add New Project"
   - Import repository Anda
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - Project Settings → Domains
   - Add your domain
   - Update DNS records sesuai instruksi

**Environment Variables:**
Tambahkan di Project Settings → Environment Variables:
```env
# Future variables
DATABASE_URL=your_database_url
NEXT_PUBLIC_API_URL=your_api_url
```

**CLI Deployment:**
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Production deployment
vercel --prod
```

### 2. Netlify

**Steps:**

1. **Build Command:** `npm run build`
2. **Publish Directory:** `.next`
3. **Environment Variables:** Add di site settings

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

### 3. Railway

**Steps:**

1. Install Railway CLI:
```bash
npm install -g @railway/cli
```

2. Login dan deploy:
```bash
railway login
railway init
railway up
```

### 4. DigitalOcean App Platform

**Steps:**

1. Push ke GitHub
2. Create new app di DigitalOcean
3. Connect repository
4. Configure build:
   - Build Command: `npm run build`
   - Run Command: `npm start`

### 5. AWS Amplify

**Steps:**

1. Push ke GitHub
2. Connect di AWS Amplify Console
3. Configure build settings:
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm install
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

### 6. Self-Hosted (VPS/Dedicated Server)

**Requirements:**
- Node.js 18+ installed
- PM2 untuk process management
- Nginx sebagai reverse proxy

**Steps:**

1. **Setup Server:**
```bash
# Update sistem
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt install nginx -y
```

2. **Deploy Code:**
```bash
# Clone repository
git clone <your-repo-url>
cd my-app

# Install dependencies
npm install

# Build
npm run build

# Start dengan PM2
pm2 start npm --name "rental-mobil" -- start
pm2 save
pm2 startup
```

3. **Configure Nginx:**
```nginx
# /etc/nginx/sites-available/rentalmobil
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/rentalmobil /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

4. **Setup SSL with Let's Encrypt:**
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### 7. Docker Deployment

**Dockerfile:**
```dockerfile
FROM node:20-alpine AS base

# Dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Builder
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

**Commands:**
```bash
# Build
docker build -t rental-mobil .

# Run
docker run -p 3000:3000 rental-mobil

# Or with docker-compose
docker-compose up -d
```

## 🔐 Environment Variables

### Production Variables

```env
# Base URL
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# API (Future)
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
DATABASE_URL=postgresql://user:password@host:5432/dbname

# Authentication (Future)
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-secret-key

# Payment (Future)
MIDTRANS_SERVER_KEY=your-server-key
MIDTRANS_CLIENT_KEY=your-client-key

# Email (Future)
SENDGRID_API_KEY=your-api-key
EMAIL_FROM=noreply@yourdomain.com

# Analytics (Optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## 📊 Post-Deployment

### 1. Setup Monitoring

**Vercel Analytics:**
```bash
npm install @vercel/analytics
```

```typescript
// src/app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

**Google Analytics:**
```typescript
// src/app/layout.tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

### 2. Setup Error Tracking

**Sentry:**
```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

### 3. Performance Monitoring

Test dengan:
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

Target metrics:
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- First Input Delay: < 100ms

### 4. SEO

**Google Search Console:**
1. Verify ownership
2. Submit sitemap: `https://yourdomain.com/sitemap.xml`
3. Monitor indexing status

**Create Sitemap:**
```typescript
// src/app/sitemap.ts
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://yourdomain.com',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: 'https://yourdomain.com/cars',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ];
}
```

**Create robots.txt:**
```typescript
// src/app/robots.ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/admin/',
    },
    sitemap: 'https://yourdomain.com/sitemap.xml',
  };
}
```

## 🔄 CI/CD Pipeline

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 🐛 Troubleshooting

### Build Errors

```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Working

- Vercel: Redeploy after adding variables
- Variables prefixed with `NEXT_PUBLIC_` are exposed to browser
- Server-only variables should NOT have `NEXT_PUBLIC_` prefix

### 404 on Refresh (Nginx)

Add to Nginx config:
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### Performance Issues

- Enable Next.js Image Optimization
- Use CDN for static assets
- Enable caching headers
- Compress images
- Lazy load components

## 📝 Deployment Checklist

- [ ] Code pushed to repository
- [ ] Build successful locally
- [ ] Environment variables configured
- [ ] Domain DNS configured
- [ ] SSL certificate installed
- [ ] Analytics setup
- [ ] Error tracking setup
- [ ] SEO tags verified
- [ ] Sitemap submitted
- [ ] Performance tested
- [ ] Mobile responsive checked
- [ ] Browser compatibility tested
- [ ] Backup strategy in place

## 🎉 Success!

Website Anda sekarang live! 

**Next Steps:**
1. Share link dengan team
2. Test semua functionality
3. Monitor analytics dan errors
4. Gather user feedback
5. Plan next features

---

Need help? Check [README.md](./README.md) atau [QUICKSTART.md](./QUICKSTART.md)
