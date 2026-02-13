# Abhijit Surain - Portfolio Website

A modern, responsive portfolio website showcasing web development and data analytics expertise.

## 🚀 Tech Stack

- **Framework:** Next.js 16 with TypeScript
- **Styling:** Tailwind CSS
- **Animations:** GSAP, Framer Motion, Lenis
- **Backend:** Next.js API Routes with Nodemailer
- **Deployment:** Netlify/Vercel ready

## ✨ Features

- 🎨 Modern, responsive design
- 📧 Functional contact form with email notifications
- 📊 Analytics tracking
- 📬 Newsletter subscription
- 🔒 Rate limiting and security
- ⚡ Optimized performance

## 🛠️ Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables in `.env.local`:
   ```env
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_gmail_app_password
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## 📦 Build & Deploy

```bash
npm run build
npm start
```

### Environment Variables for Production

Add to your hosting platform (Netlify/Vercel):
- `EMAIL_USER` - Your Gmail address
- `EMAIL_PASSWORD` - Gmail App Password

## 📁 Project Structure

```
├── app/                 # Next.js pages and API routes
├── components/          # React components
├── hooks/              # Custom hooks
├── lib/                # Utilities
├── public/             # Static assets
└── styles/             # Global styles
```

## 📧 API Endpoints

- `POST /api/contact` - Contact form submission
- `POST /api/newsletter` - Newsletter subscription
- `GET /api/analytics` - Analytics data
- `GET /api/health` - Health check

## 📄 License

© 2026 Abhijit Surain. All rights reserved.