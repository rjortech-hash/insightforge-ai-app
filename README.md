# InsightForge AI

Turn text into instant business intelligence with AI-powered analysis and sentiment detection.

## Features

- 🚀 **Instant Text Analysis**: Summarize and analyze text in seconds
- 📊 **Sentiment Detection**: Understand the tone and sentiment of any content
- 💡 **Business Intelligence**: Extract actionable insights from customer feedback
- 🎨 **Modern UI**: Beautiful, responsive design with glassmorphism effects
- ⚡ **Fast Performance**: Built with Next.js 16 and React 19

## Tech Stack

- **Framework**: Next.js 16.1.1 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3.4.1
- **Animation**: Framer Motion
- **AI**: OpenAI GPT-4o-mini
- **Deployment**: Vercel & Netlify ready

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd insightforge-ai-app/insightforge-ai
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your OpenAI API key to `.env.local`:
```
OPENAI_API_KEY=your_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Add environment variables in Vercel dashboard:
   - `OPENAI_API_KEY`: Your OpenAI API key

### Deploy to Netlify

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod
```

3. Add environment variables in Netlify dashboard:
   - `OPENAI_API_KEY`: Your OpenAI API key

### Environment Variables

The following environment variables are required:

- `OPENAI_API_KEY`: Your OpenAI API key from https://platform.openai.com/api-keys

## Project Structure

```
insightforge-ai/
├── app/
│   ├── api/analyze/       # AI analysis API endpoint
│   ├── products/          # Products pages
│   ├── layout.js          # Root layout
│   ├── page.js            # Homepage
│   └── globals.css        # Global styles
├── components/
│   ├── Navbar.js          # Navigation component
│   └── PageTransition.js  # Page animation wrapper
├── public/                # Static assets
├── .env.example           # Environment variables template
├── next.config.ts         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.mjs     # PostCSS configuration
├── vercel.json            # Vercel deployment config
└── netlify.toml           # Netlify deployment config
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run export` - Export static site

## Design System

The app uses the Nexus AI design system with:

- **Colors**: Purple (#8B5CF6), Pink (#EC4899), Blue (#1E293B)
- **Background**: Dark gradient with glassmorphism
- **Typography**: System fonts optimized for readability
- **Components**: Consistent rounded corners (2xl), gradient buttons, backdrop blur effects

## License

MIT

## Support

For support, please open an issue in the repository.

---

© 2026 InsightForge AI — Smarter insights. Faster decisions.
