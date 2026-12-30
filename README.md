# kena-becha (কেনা-বেচা) Frontend (`client/`)

Next.js App Router (JavaScript) frontend for **kena-becha (কেনা-বেচা)** (Assignment-10 community Buy & Sell Marketplace).

## Quick Links
- **Live Site (Primary):** https://kena-becha-bd.vercel.app *(fallback: https://kena-becha-two.vercel.app)*
- **Live Backend API:** https://kena-becha-server-gamma.vercel.app
- **Main Repository (Parent):** https://github.com/junayedhasan302/Assignment-10
- **Client Repository:** https://github.com/junayedhasan302/Assignment-10-client
- **Server Repository:** https://github.com/junayedhasan302/Assignment-10-server

## Stack
- Next.js `16.5.3` (App Router, JavaScript, Turbopack)
- React `19.3.1`
- Tailwind CSS `4.3.3`
- Better Auth React client (`better-auth/react` + `jwtClient`)
- Lucide React & Framer Motion

## Setup & Commands
```bash
npm install
cp .env.example .env.local
npm run dev      # http://localhost:3000
npm run lint     # ESLint
npm run build    # Production build
```

## Key Directories
- `src/app/` — Public pages, auth pages, checkout pages, and role-based dashboards (`/dashboard/user`, `/dashboard/seller`, `/dashboard/admin`)
- `src/components/` — Auth, layout (`Navbar`, `Footer`), marketplace (`ListingCard`), AI (`AiAssistantWidget`), and UI primitives (`ToastProvider`, `ConfirmDialog`, `Skeletons`, `States`)
- `src/lib/` — `config.js`, `auth-client.js`, `api.js`
