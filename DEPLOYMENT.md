# Deployment Guide

## Netlify Deployment (Recommended)

### Method 1: Git Integration (Recommended)

1. **Push to GitHub/GitLab:**
   - Create a new repository on GitHub
   - Push your code:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin <your-repo-url>
     git push -u origin main
     ```

2. **Connect to Netlify:**
   - Go to [https://app.netlify.com](https://app.netlify.com)
   - Click "New site from Git"
   - Choose your repository
   - Build settings are automatically configured via `netlify.toml`

### Method 2: Manual Deploy

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [https://app.netlify.com](https://app.netlify.com)
   - Drag and drop the `.next` folder to deploy

## Build Configuration

The project includes:
- ✅ `netlify.toml` - Netlify configuration
- ✅ `next.config.mjs` - Next.js configuration
- ✅ `.gitignore` - Proper file exclusions
- ✅ `package.json` - Build scripts

## Environment Variables

No environment variables are required for basic deployment.

## Troubleshooting

### Common Issues:

1. **Build fails:** Ensure Node.js version is 18+
2. **Images not loading:** Check that `public/images/logo.png` exists
3. **Hydration errors:** Already fixed with `suppressHydrationWarning`

### Build Commands:
- **Build:** `npm run build`
- **Start:** `npm start`
- **Dev:** `npm run dev`

## Performance

The site is optimized for:
- ⚡ Fast loading times
- 📱 Mobile responsiveness  
- 🎯 SEO optimization
- ♿ Accessibility compliance