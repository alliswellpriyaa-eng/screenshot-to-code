#!/bin/bash

# Screenshot to Code - Quick Deploy to Vercel
# Run this script to deploy your app in minutes

echo "🚀 Screenshot to Code - Vercel Deployment"
echo "=========================================="
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found"
    echo "Please run this script from the screenshot-to-code directory"
    exit 1
fi

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
else
    echo "✅ Vercel CLI already installed"
fi

echo ""
echo "🔧 Pre-deployment checks..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
else
    echo "✅ Dependencies installed"
fi

# Test build
echo "🏗️  Testing build..."
if npm run build > /dev/null 2>&1; then
    echo "✅ Build successful"
else
    echo "❌ Build failed. Please fix errors before deploying."
    echo "Run 'npm run build' to see error details."
    exit 1
fi

echo ""
echo "📋 Deployment Checklist:"
echo "  1. ✅ Project builds successfully"
echo "  2. ⚠️  API key ready? (You'll need to add it on Vercel)"
echo "  3. 📝 Custom domain? (Optional, can add later)"
echo ""

read -p "Ready to deploy? (y/n) " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Deployment cancelled. Run this script again when ready!"
    exit 0
fi

echo ""
echo "🚀 Deploying to Vercel..."
echo ""

# Login to Vercel (if not already logged in)
vercel login

echo ""
echo "📤 Deploying to production..."

# Deploy to production
vercel --prod

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📝 Important: Add your API key on Vercel:"
echo "   1. Go to your project dashboard"
echo "   2. Settings → Environment Variables"
echo "   3. Add: ANTHROPIC_API_KEY = your-key-here"
echo "   4. Redeploy for changes to take effect"
echo ""
echo "🎉 Your app is live! Check the URL above."
echo ""
