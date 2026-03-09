# 🚀 Quick Deployment Guide - Screenshot to Code

## Fastest Way to Deploy (5 Minutes)

### Option 1: Vercel (Recommended)

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
cd outputs/screenshot-to-code
vercel --prod
```

**Step 3: Add API Key**
1. Go to your Vercel dashboard
2. Project Settings → Environment Variables
3. Add: `GEMINI_API_KEY` = `your-key-here`
4. Redeploy

**Done!** Your app is live! 🎉

---

### Option 2: Use Quick Deploy Script

```bash
cd outputs/screenshot-to-code
./deploy-vercel.sh
```

The script will:
- ✅ Check if everything is ready
- ✅ Test your build
- ✅ Deploy to Vercel
- ✅ Give you the live URL

---

## Before You Deploy

### 1. Get Your API Key

**Google Gemini (Free Tier Available)**
- Go to: https://aistudio.google.com/app/apikey
- Sign in with Google
- Create API key
- Get 1500 free requests/day!

### 2. Prepare Your Project

```bash
# Make sure you're in the right folder
cd outputs/screenshot-to-code

# Test build
npm run build

# If build succeeds, you're ready!
```

---

## Deployment Platforms Comparison

| Platform | Time | Cost | Best For |
|----------|------|------|----------|
| **Vercel** ⭐ | 5 min | Free | Next.js apps, easiest setup |
| **Netlify** | 5 min | Free | Static sites, simple deployment |
| **Railway** | 10 min | $5/mo | Need database, full-stack |
| **VPS/Docker** | 30 min | $5-20/mo | Full control, advanced users |

---

## Common Deployment Commands

### Vercel
```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# Add environment variable
vercel env add GEMINI_API_KEY
```

### Netlify
```bash
# Install CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

### Docker
```bash
# Build
docker build -t screenshot-to-code .

# Run
docker run -p 3000:3000 \
  -e GEMINI_API_KEY=your-key \
  screenshot-to-code
```

---

## After Deployment

### ✅ Checklist

- [ ] App is accessible at live URL
- [ ] Test image upload
- [ ] Test code generation (requires API key!)
- [ ] Check error handling
- [ ] Test on mobile device
- [ ] Set up custom domain (optional)
- [ ] Enable analytics (optional)
- [ ] Share with users!

### 🔍 Testing Your Deployment

Visit your deployed URL and:
1. Upload a screenshot
2. Generate code
3. Copy the generated code
4. Download the code
5. Open help modal
6. Test error handling (try invalid file)

### ⚠️ If Something Doesn't Work

**API calls fail:**
- Check environment variables are set
- Verify API key is correct
- Check API key has credits
- Look at deployment logs

**Build fails:**
- Run `npm run build` locally first
- Fix any TypeScript errors
- Check all dependencies are installed
- Review build logs on platform

**Page not loading:**
- Check deployment status
- Wait a few minutes for DNS
- Clear browser cache
- Try incognito mode

---

## Updating Your Deployment

### If deployed from GitHub:
```bash
# Make changes locally
git add .
git commit -m "Update feature"
git push origin main

# Automatic deployment happens!
```

### If deployed with CLI:
```bash
# Make changes locally
# Then redeploy
vercel --prod
```

---

## Cost Estimation

### Free Tier (Personal Projects)
- **Hosting:** $0 (Vercel/Netlify)
- **API (Gemini):** $0 (1500/day free)
- **Total:** $0/month ✅

### Light Usage (100 users)
- **Hosting:** $0 (still free tier)
- **API (Gemini):** $0-1
- **Total:** ~$1/month

### Medium Usage (1,000 users)
- **Hosting:** $0-20
- **API:** $9-30
- **Total:** $30-50/month

### High Usage (10,000 users)
- **Hosting:** $20-50
- **API:** $90-300
- **Total:** $110-350/month

---

## Quick Links

- **Vercel Docs:** https://vercel.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **Google Gemini API:** https://aistudio.google.com/app/apikey
- **Full Deployment Guide:** See `DEPLOYMENT_GUIDE.md`

---

## Need Help?

1. **Check Deployment Logs** - Most issues show here
2. **Read Full Guide** - See `DEPLOYMENT_GUIDE.md`
3. **Test Locally First** - Run `npm run dev`
4. **Verify API Key** - Make sure it's set correctly
5. **Check Platform Status** - Vercel/Netlify may have outages

---

## Ready to Deploy?

```bash
# Quick deploy with Vercel
cd outputs/screenshot-to-code
npm install -g vercel
vercel --prod

# Or use the deployment script
./deploy-vercel.sh
```

**Your app will be live in 5 minutes!** 🚀

---

**Pro Tip:** Deploy to a preview URL first (just run `vercel` without `--prod`) to test everything before going to production!

**Last Updated:** 2026-03-09
