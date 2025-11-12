# Time Capsule Documentation

Documentation site for the Time Capsule project built with Next.js and Fumadocs.

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/time-capsule)

### Quick Deploy Steps

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js
6. Click "Deploy"

### Manual Configuration

If needed, configure these settings in Vercel:

- **Framework Preset:** Next.js
- **Root Directory:** `timecapsule`
- **Build Command:** `npm run build`
- **Output Directory:** `.next`
- **Install Command:** `npm install`
- **Node Version:** 18.x or higher

## Local Development

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Features

- 🎨 Ocean theme with beautiful colors
- 📱 Fully responsive design
- 🌙 Dark mode support
- 📖 Comprehensive documentation
- 🖼️ Screenshot galleries
- 🔗 Live demo links

## Tech Stack

- Next.js 16
- Fumadocs
- Tailwind CSS 4
- TypeScript

## Project Structure

```
timecapsule/
├── src/
│   ├── app/
│   │   ├── (home)/          # Landing page
│   │   ├── docs/            # Documentation pages
│   │   └── layout.tsx       # Root layout
│   └── lib/
│       └── source.ts        # Content source
├── content/
│   └── docs/                # MDX documentation files
├── public/                  # Static assets (images)
└── package.json
```

## License

MIT
