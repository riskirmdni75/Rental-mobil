# 🔒 Security Guide - RentalMobil

## Environment Variables

### ✅ Protected Files

File-file ini **sudah** masuk dalam `.gitignore` dan **tidak akan** di-commit ke git:

```
✅ .env
✅ .env.local
✅ .env.development.local
✅ .env.test.local
✅ .env.production.local
✅ .env*
```

### 📝 Setup Environment Variables

**1. Development (Local):**
```bash
# Copy template
cp .env.example .env.local

# Edit dengan editor favorit
code .env.local  # VS Code
notepad .env.local  # Windows Notepad
```

**2. Production:**
- Jangan commit .env ke git
- Gunakan platform environment variables:
  - Vercel: Project Settings → Environment Variables
  - Netlify: Site Settings → Build & Deploy → Environment
  - AWS: Systems Manager → Parameter Store
  - Railway: Variables tab

### 🔐 Types of Environment Variables

**1. Public Variables (Exposed to Browser)**
```bash
# Prefix: NEXT_PUBLIC_
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-public-key
```
⚠️ **Warning:** These are visible in browser! Don't put secrets here.

**2. Private Variables (Server-only)**
```bash
# No NEXT_PUBLIC_ prefix
DATABASE_URL=postgresql://user:pass@host:5432/db
OPENAI_API_KEY=sk-secret-key
MIDTRANS_SERVER_KEY=your-secret-key
```
✅ **Safe:** Only accessible on server-side.

## Security Best Practices

### 1. API Keys & Secrets

**DO:**
- ✅ Use environment variables
- ✅ Rotate keys regularly (every 90 days)
- ✅ Use different keys for dev/prod
- ✅ Store in secure vault (1Password, Bitwarden)
- ✅ Use read-only keys when possible
- ✅ Enable IP restrictions

**DON'T:**
- ❌ Hardcode in source code
- ❌ Commit to git
- ❌ Share in Slack/Discord
- ❌ Include in screenshots
- ❌ Use same key for multiple projects
- ❌ Share production keys with developers

### 2. Database Security

```bash
# Good - Secure connection
DATABASE_URL=postgresql://user:password@host:5432/db?sslmode=require

# Bad - No SSL
DATABASE_URL=postgresql://user:password@host:5432/db
```

**Best Practices:**
- Use SSL/TLS connections
- Strong passwords (20+ chars)
- Least privilege principle
- Regular backups
- Enable audit logging
- Use connection pooling

### 3. Authentication

**Future Implementation - NextAuth.js:**
```bash
# Strong secret generation
openssl rand -base64 32

# Example output
NEXTAUTH_SECRET=abc123...xyz789
```

**Security Measures:**
- Strong session secrets
- HTTP-only cookies
- Secure cookies in production
- CSRF protection
- Rate limiting on auth endpoints

### 4. Payment Security

**When implementing payment gateway:**

```bash
# Always use test keys in development
MIDTRANS_IS_PRODUCTION=false
MIDTRANS_SERVER_KEY=SB-Mid-server-test...

# Production keys only in production
MIDTRANS_IS_PRODUCTION=true
MIDTRANS_SERVER_KEY=Mid-server-prod...
```

**PCI DSS Compliance:**
- Never store credit card data
- Use payment gateway SDKs
- Validate on server-side
- Log all transactions
- Implement fraud detection

### 5. Input Validation

**Always validate and sanitize:**
```typescript
// Bad - Vulnerable to XSS
const message = userInput;

// Good - Sanitized
import DOMPurify from 'isomorphic-dompurify';
const message = DOMPurify.sanitize(userInput);
```

**Validation Rules:**
- Email: Valid format
- Phone: Valid format, length
- Text: Max length, no scripts
- Numbers: Range validation
- Dates: Valid dates only

### 6. Rate Limiting

**Prevent abuse:**
```typescript
// Example with next-rate-limit
import rateLimit from 'next-rate-limit';

const limiter = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500,
});

export default async function handler(req, res) {
  try {
    await limiter.check(res, 10, 'CACHE_TOKEN'); // 10 requests per minute
    // Handle request
  } catch {
    res.status(429).json({ error: 'Rate limit exceeded' });
  }
}
```

**Apply rate limiting on:**
- API endpoints
- Authentication
- Contact forms
- Booking requests
- Search queries

### 7. HTTPS/SSL

**Always use HTTPS in production:**
```typescript
// next.config.ts
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          }
        ]
      }
    ];
  }
};
```

### 8. Security Headers

**Implement security headers:**
```typescript
// next.config.ts
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block'
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin'
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=()'
        }
      ]
    }
  ];
}
```

## Git Security

### Check for Leaked Secrets

**Before committing:**
```bash
# Check what will be committed
git status
git diff

# Search for potential secrets
git grep -i "api_key"
git grep -i "password"
git grep -i "secret"
```

### Remove Sensitive Data from Git History

**If you accidentally committed secrets:**

```bash
# Using git filter-branch (last resort)
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env" \
  --prune-empty --tag-name-filter cat -- --all

# Force push (dangerous!)
git push origin --force --all

# Invalidate the leaked secret!
# Change API keys, passwords, etc.
```

**Better: Use BFG Repo-Cleaner**
```bash
# Install BFG
# Windows: choco install bfg
# Mac: brew install bfg

# Remove file from history
bfg --delete-files .env

# Clean up
git reflog expire --expire=now --all
git gc --prune=now --aggressive
```

**⚠️ IMPORTANT:** After removing from git, still:
1. Rotate all exposed secrets
2. Check if secrets were used maliciously
3. Enable 2FA on affected services

### Pre-commit Hooks

**Prevent accidents with git hooks:**

```bash
# Install husky
npm install --save-dev husky

# Setup git hooks
npx husky init

# Add pre-commit hook
npx husky add .husky/pre-commit "npm run check-secrets"
```

**package.json:**
```json
{
  "scripts": {
    "check-secrets": "git diff --cached --name-only | grep -E '\\.env$' && echo 'Error: .env file in commit' && exit 1 || exit 0"
  }
}
```

## Monitoring & Alerts

### 1. GitHub Secret Scanning

**Enable on your repository:**
- Settings → Security → Code security and analysis
- Enable "Secret scanning"
- Enable "Push protection"

### 2. GitGuardian

**Free for public repos:**
- Install GitHub app
- Automatic secret detection
- Real-time alerts

### 3. Logging

**Log security events:**
```typescript
// Log authentication attempts
console.log({
  event: 'auth_attempt',
  email: user.email,
  success: false,
  ip: req.ip,
  timestamp: new Date()
});

// Use structured logging
import winston from 'winston';
const logger = winston.createLogger({
  transports: [
    new winston.transports.File({ 
      filename: 'security.log',
      level: 'warn'
    })
  ]
});
```

## Incident Response

### If Secrets are Leaked:

**Immediate Actions (within 1 hour):**
1. ✅ Rotate the compromised secret
2. ✅ Check access logs for unauthorized usage
3. ✅ Invalidate active sessions (if auth tokens)
4. ✅ Remove secret from git history
5. ✅ Document the incident

**Follow-up (within 24 hours):**
1. Review all systems using the secret
2. Enable 2FA if not already enabled
3. Implement additional monitoring
4. Update security procedures
5. Team debrief and lessons learned

### Contacts

**Security Issues:**
- Email: security@rentalmobil.com
- Report privately via GitHub Security tab

**Service Providers:**
- AWS: https://aws.amazon.com/security/
- Vercel: security@vercel.com
- Midtrans: support@midtrans.com

## Security Checklist

### Development
- [ ] .env files in .gitignore
- [ ] No secrets in code
- [ ] Input validation on all forms
- [ ] Rate limiting on API routes
- [ ] HTTPS in development (optional)

### Pre-deployment
- [ ] All secrets in environment variables
- [ ] Different keys for prod/dev
- [ ] Security headers configured
- [ ] Dependencies updated (npm audit)
- [ ] No console.log with sensitive data
- [ ] Error messages don't leak info

### Production
- [ ] HTTPS enabled with valid certificate
- [ ] Security headers active
- [ ] Rate limiting enabled
- [ ] Monitoring and alerts setup
- [ ] Regular security audits
- [ ] Backup strategy in place
- [ ] Incident response plan documented

### Regular Maintenance
- [ ] Rotate secrets every 90 days
- [ ] Update dependencies monthly
- [ ] Security audit quarterly
- [ ] Review access logs weekly
- [ ] Test backup restoration monthly

## Security Tools

### Recommended Tools

**1. Dependency Scanning:**
```bash
# Check for vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Snyk (more comprehensive)
npx snyk test
```

**2. Code Analysis:**
```bash
# ESLint security plugin
npm install --save-dev eslint-plugin-security

# SonarQube for code quality
# Configure in CI/CD
```

**3. Secret Detection:**
```bash
# Git-secrets (AWS)
git secrets --install
git secrets --register-aws

# TruffleHog
trufflehog git file://. --json
```

## Compliance

### GDPR (EU)
- User consent for data collection
- Right to data deletion
- Data breach notification (72 hours)
- Privacy policy
- Cookie consent

### PCI DSS (Payment)
- Never store credit card data
- Use certified payment gateway
- Secure transmission (SSL/TLS)
- Regular security testing

### Local Laws (Indonesia)
- UU ITE compliance
- Data protection regulations
- Consumer protection laws

## Resources

### Documentation
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Next.js Security](https://nextjs.org/docs/advanced-features/security-headers)
- [Node.js Security](https://nodejs.org/en/docs/guides/security/)

### Tools
- [Snyk](https://snyk.io/) - Dependency scanning
- [GitGuardian](https://www.gitguardian.com/) - Secret detection
- [Dependabot](https://github.com/dependabot) - Auto dependency updates

### Learning
- [Web Security Academy](https://portswigger.net/web-security)
- [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/)

---

**Last Updated:** 2024
**Version:** 1.0
**Review Schedule:** Quarterly

For security concerns, contact: security@rentalmobil.com
