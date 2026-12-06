# 🔧 Environment Variables Setup Guide

Quick guide untuk setup environment variables di project ini.

## 🚀 Quick Start (Development)

### Step 1: Copy Template
```bash
# Windows PowerShell
Copy-Item .env.example .env.local

# Windows CMD
copy .env.example .env.local

# Mac/Linux
cp .env.example .env.local
```

### Step 2: Edit File
```bash
# VS Code
code .env.local

# Notepad (Windows)
notepad .env.local

# Nano (Mac/Linux)
nano .env.local
```

### Step 3: Fill Required Values

**Current Phase (MVP - No backend yet):**
```bash
# Optional - only if you want custom domain
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**That's it!** Untuk MVP, website bisa jalan tanpa environment variables.

## 📋 Phase 2 - Backend (Future)

Ketika backend sudah diimplementasikan:

### Database
```bash
# PostgreSQL
DATABASE_URL=postgresql://user:password@localhost:5432/rentalmobil

# MongoDB (alternative)
MONGODB_URI=mongodb://localhost:27017/rentalmobil
```

### Authentication
```bash
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here

# Generate secret:
# openssl rand -base64 32
```

### Email
```bash
SENDGRID_API_KEY=SG.your-api-key
EMAIL_FROM=noreply@yourdomain.com
```

## 🌍 Deployment Platforms

### Vercel (Recommended)

**Method 1: Web Interface**
1. Go to your project on Vercel
2. Settings → Environment Variables
3. Add variables one by one
4. Redeploy

**Method 2: Vercel CLI**
```bash
# Install CLI
npm i -g vercel

# Add environment variable
vercel env add NEXT_PUBLIC_SITE_URL production
# Enter value when prompted
```

**Method 3: Import from .env**
```bash
# Pull existing
vercel env pull .env.local

# Push from local
vercel env add < .env.production
```

### Netlify

**Web Interface:**
1. Site Settings → Build & Deploy
2. Environment → Environment Variables
3. Add Key-Value pairs

**CLI:**
```bash
# Install CLI
npm install -g netlify-cli

# Add variables
netlify env:set NEXT_PUBLIC_SITE_URL "https://yourdomain.com"
```

### Railway

**Web Interface:**
1. Project → Variables tab
2. Add Key-Value pairs
3. Deploy automatically

**CLI:**
```bash
# Install
npm i -g @railway/cli

# Set variable
railway variables set NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### AWS Amplify

**Console:**
1. App Settings → Environment Variables
2. Add variables
3. Save

**CLI:**
```bash
# amplify.yml
version: 1
env:
  variables:
    NEXT_PUBLIC_SITE_URL: https://yourdomain.com
```

## 🔐 Security Best Practices

### DO ✅
- Use `.env.local` for local development
- Use `.env.example` as documentation
- Use different values for dev/prod
- Store production secrets in platform (Vercel, etc)
- Rotate secrets regularly
- Use strong passwords/keys

### DON'T ❌
- **Never** commit `.env` to git
- Never share secrets in chat/email
- Never hardcode secrets in code
- Never use production keys in development
- Never reuse keys across projects
- Never commit `.env.local` or `.env.production`

## 🧪 Testing Environment Variables

### Check if variables are loaded:
```typescript
// In any component or API route
console.log('Site URL:', process.env.NEXT_PUBLIC_SITE_URL);
console.log('API Key exists:', !!process.env.SECRET_API_KEY);
```

### Create test page (temporary):
```typescript
// pages/api/test-env.ts
export default function handler(req, res) {
  res.json({
    // Public variables (safe to show)
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
    
    // Private variables (only show existence)
    hasDbUrl: !!process.env.DATABASE_URL,
    hasApiKey: !!process.env.OPENAI_API_KEY,
  });
}
```

**⚠️ Delete test page before production!**

## 🐛 Troubleshooting

### Variable not loading?

**Problem:** `process.env.MY_VAR is undefined`

**Solutions:**
1. Check variable name spelling
2. Restart dev server (`npm run dev`)
3. Check if file is `.env.local` (not `.env.txt`)
4. For client-side, use `NEXT_PUBLIC_` prefix
5. Clear Next.js cache: `rm -rf .next`

### Variable empty in production?

**Problem:** Works locally, not in production

**Solutions:**
1. Add variable in deployment platform
2. Redeploy after adding variables
3. Check environment (production/preview)
4. Verify variable name matches exactly

### Client-side variable not accessible?

**Problem:** `undefined` in browser

**Solution:**
```bash
# Wrong
API_KEY=secret

# Correct (for client-side)
NEXT_PUBLIC_API_KEY=secret
```

**Note:** Client-side variables are visible in browser! Use for non-sensitive data only.

## 📝 Template Variables Explanation

### Current (Phase 1)
```bash
# Website URL - used for SEO, redirects
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### Future - Database (Phase 2)
```bash
# PostgreSQL connection string
DATABASE_URL=postgresql://user:password@host:5432/dbname

# Format:
# postgresql://[user]:[password]@[host]:[port]/[database]?[options]
```

### Future - Authentication (Phase 2)
```bash
# NextAuth base URL
NEXTAUTH_URL=https://yourdomain.com

# Secret for signing JWT tokens
NEXTAUTH_SECRET=abc123...xyz789
# Generate: openssl rand -base64 32
```

### Future - Payment (Phase 3)
```bash
# Midtrans payment gateway
MIDTRANS_SERVER_KEY=SB-Mid-server-...  # Sandbox key
MIDTRANS_CLIENT_KEY=SB-Mid-client-...   # Sandbox key
MIDTRANS_IS_PRODUCTION=false            # false for testing
```

### Future - Email (Phase 2)
```bash
# SendGrid for transactional emails
SENDGRID_API_KEY=SG.xxx...yyy
EMAIL_FROM=noreply@yourdomain.com
```

### Future - AI ChatBot (Phase 4)
```bash
# OpenAI for advanced chatbot
OPENAI_API_KEY=sk-proj-...
OPENAI_MODEL=gpt-3.5-turbo

# Or Google Gemini
GEMINI_API_KEY=AIza...
```

## 🔄 Migration Guide

### From Hardcoded to Environment Variables

**Before:**
```typescript
const apiKey = "sk-hardcoded-secret-key";
```

**After:**
```typescript
const apiKey = process.env.OPENAI_API_KEY;
```

**Steps:**
1. Add to `.env.local`: `OPENAI_API_KEY=sk-hardcoded-secret-key`
2. Replace in code: `process.env.OPENAI_API_KEY`
3. Add to `.env.example`: `OPENAI_API_KEY=your-api-key`
4. Test thoroughly
5. Remove old hardcoded value

## 🎯 Environment-specific Values

### Development (.env.local)
```bash
DATABASE_URL=postgresql://localhost:5432/rentalmobil_dev
NEXT_PUBLIC_SITE_URL=http://localhost:3000
MIDTRANS_IS_PRODUCTION=false
DEBUG=true
```

### Staging/Preview (.env.staging)
```bash
DATABASE_URL=postgresql://staging-host:5432/rentalmobil_staging
NEXT_PUBLIC_SITE_URL=https://staging.yourdomain.com
MIDTRANS_IS_PRODUCTION=false
DEBUG=false
```

### Production (.env.production)
```bash
DATABASE_URL=postgresql://prod-host:5432/rentalmobil_prod
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
MIDTRANS_IS_PRODUCTION=true
DEBUG=false
```

## 📦 CI/CD Integration

### GitHub Actions
```yaml
# .github/workflows/deploy.yml
env:
  NEXT_PUBLIC_SITE_URL: ${{ secrets.SITE_URL }}
  DATABASE_URL: ${{ secrets.DATABASE_URL }}
```

**Add secrets:**
1. GitHub repo → Settings → Secrets and variables
2. Actions → New repository secret
3. Add each variable

### GitLab CI
```yaml
# .gitlab-ci.yml
variables:
  NEXT_PUBLIC_SITE_URL: $SITE_URL
  DATABASE_URL: $DATABASE_URL
```

**Add variables:**
1. Project → Settings → CI/CD
2. Variables → Expand → Add variable

## 🆘 Need Help?

### Documentation
- Next.js Env Vars: https://nextjs.org/docs/basic-features/environment-variables
- Vercel Env Vars: https://vercel.com/docs/concepts/projects/environment-variables

### Common Issues
1. **Variable not loading**: Restart dev server
2. **Undefined in production**: Add to platform settings
3. **Git tracking .env**: Check `.gitignore`, remove from git
4. **Wrong value**: Check spelling, quotes

### Support
- Create GitHub issue
- Check SECURITY.md
- Email: dev@rentalmobil.com

---

**Quick Reference:**
- 📁 Template: `.env.example`
- 💻 Development: `.env.local`
- 🚀 Production: Platform environment variables
- 🔒 Security: `SECURITY.md`
- 📚 Full docs: `README.md`
