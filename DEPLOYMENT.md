# RightsGuard Deployment Guide

This guide covers deploying RightsGuard to various platforms and production considerations.

## 🚀 Quick Deploy Options

### Vercel (Recommended)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/vistara-apps/this-is-a-7488)

### Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/vistara-apps/this-is-a-7488)

## 📋 Pre-Deployment Checklist

### Required API Keys
- [ ] OpenAI API key for script generation
- [ ] Stripe publishable key for payments
- [ ] Pinata API keys for IPFS storage

### Environment Variables
Ensure all environment variables are set:
```env
VITE_OPENAI_API_KEY=sk-...
VITE_STRIPE_PUBLISHABLE_KEY=pk_...
VITE_PINATA_API_KEY=...
VITE_PINATA_SECRET_API_KEY=...
VITE_APP_NAME=RightsGuard
VITE_APP_VERSION=1.0.0
```

### Build Verification
```bash
npm run build
npm run preview
```

## 🌐 Platform-Specific Deployment

### Vercel Deployment

1. **Connect Repository**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Build Settings**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **Set Environment Variables**
   ```
   VITE_OPENAI_API_KEY=your_key_here
   VITE_STRIPE_PUBLISHABLE_KEY=your_key_here
   VITE_PINATA_API_KEY=your_key_here
   VITE_PINATA_SECRET_API_KEY=your_key_here
   ```

4. **Deploy**
   - Click "Deploy"
   - Vercel will automatically deploy on every push to main

### Netlify Deployment

1. **Connect Repository**
   - Go to [Netlify Dashboard](https://app.netlify.com/)
   - Click "New site from Git"
   - Choose your repository

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 18

3. **Set Environment Variables**
   - Go to Site settings > Environment variables
   - Add all required VITE_ variables

4. **Configure Redirects**
   Create `public/_redirects`:
   ```
   /*    /index.html   200
   ```

### AWS S3 + CloudFront

1. **Build the Application**
   ```bash
   npm run build
   ```

2. **Create S3 Bucket**
   ```bash
   aws s3 mb s3://rightsguard-app
   aws s3 website s3://rightsguard-app --index-document index.html
   ```

3. **Upload Files**
   ```bash
   aws s3 sync dist/ s3://rightsguard-app --delete
   ```

4. **Configure CloudFront**
   - Create distribution pointing to S3 bucket
   - Set custom error pages for SPA routing
   - Configure SSL certificate

### Docker Deployment

1. **Build Docker Image**
   ```bash
   docker build -t rightsguard .
   ```

2. **Run Container**
   ```bash
   docker run -p 3000:3000 \
     -e VITE_OPENAI_API_KEY=your_key \
     -e VITE_STRIPE_PUBLISHABLE_KEY=your_key \
     -e VITE_PINATA_API_KEY=your_key \
     -e VITE_PINATA_SECRET_API_KEY=your_key \
     rightsguard
   ```

3. **Docker Compose**
   ```yaml
   version: '3.8'
   services:
     rightsguard:
       build: .
       ports:
         - "3000:3000"
       environment:
         - VITE_OPENAI_API_KEY=${VITE_OPENAI_API_KEY}
         - VITE_STRIPE_PUBLISHABLE_KEY=${VITE_STRIPE_PUBLISHABLE_KEY}
         - VITE_PINATA_API_KEY=${VITE_PINATA_API_KEY}
         - VITE_PINATA_SECRET_API_KEY=${VITE_PINATA_SECRET_API_KEY}
   ```

## 🔧 Production Optimizations

### Performance
- Enable gzip compression
- Configure CDN for static assets
- Implement service worker for caching
- Optimize images and assets

### Security Headers
Add these headers to your deployment:
```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://api.openai.com https://api.stripe.com https://api.pinata.cloud https://gateway.pinata.cloud https://nominatim.openstreetmap.org;
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(self), microphone=(self)
```

### Environment-Specific Configurations

#### Production
```env
NODE_ENV=production
VITE_APP_ENV=production
VITE_API_TIMEOUT=10000
```

#### Staging
```env
NODE_ENV=production
VITE_APP_ENV=staging
VITE_API_TIMEOUT=15000
```

## 📊 Monitoring & Analytics

### Error Tracking
Consider integrating:
- Sentry for error tracking
- LogRocket for session replay
- Google Analytics for usage metrics

### Performance Monitoring
- Web Vitals tracking
- Lighthouse CI in deployment pipeline
- Real User Monitoring (RUM)

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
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
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Build application
        run: npm run build
        env:
          VITE_OPENAI_API_KEY: ${{ secrets.VITE_OPENAI_API_KEY }}
          VITE_STRIPE_PUBLISHABLE_KEY: ${{ secrets.VITE_STRIPE_PUBLISHABLE_KEY }}
          VITE_PINATA_API_KEY: ${{ secrets.VITE_PINATA_API_KEY }}
          VITE_PINATA_SECRET_API_KEY: ${{ secrets.VITE_PINATA_SECRET_API_KEY }}
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 🚨 Troubleshooting

### Common Issues

#### Build Failures
- Check Node.js version (requires 16+)
- Verify all dependencies are installed
- Ensure environment variables are set

#### API Integration Issues
- Verify API keys are correct and active
- Check CORS settings for external APIs
- Monitor API rate limits

#### Mobile Issues
- Test on actual devices
- Verify PWA manifest is correct
- Check service worker registration

### Debug Commands
```bash
# Check build output
npm run build -- --debug

# Analyze bundle size
npm run build -- --analyze

# Test production build locally
npm run preview
```

## 📱 PWA Configuration

### Manifest.json
Ensure proper PWA configuration:
```json
{
  "name": "RightsGuard",
  "short_name": "RightsGuard",
  "description": "Know your rights, stay safe",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#3b82f6",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Service Worker
Enable offline functionality and caching.

## 🔐 Security Considerations

### API Key Security
- Never commit API keys to version control
- Use environment variables for all secrets
- Rotate keys regularly
- Monitor API usage for anomalies

### Content Security Policy
Implement strict CSP headers to prevent XSS attacks.

### HTTPS Only
Always deploy with HTTPS enabled for:
- Geolocation API access
- MediaRecorder API access
- Service worker functionality
- Secure cookie handling

## 📈 Scaling Considerations

### CDN Configuration
- Use CDN for static assets
- Configure proper cache headers
- Implement edge caching where possible

### Database Considerations
For future backend integration:
- Consider serverless databases
- Implement proper indexing
- Plan for data backup and recovery

---

## 🆘 Support

If you encounter deployment issues:
1. Check the troubleshooting section above
2. Review platform-specific documentation
3. Create an issue on GitHub with deployment logs
4. Contact support with specific error messages

Remember to test thoroughly in a staging environment before deploying to production!
