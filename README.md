# NexAuth

Enterprise-grade verification and identity management for Discord communities.

## Architecture

This monorepo contains two main components:

### Bot (`/bot`)
Discord bot built with **discord.js v14** and **Prisma** that handles:
- Multi-method verification (button, captcha, Discord OAuth)
- Cross-server passport system with risk analysis
- Custom emoji management
- Audit logging & webhook dispatching
- REST API via Fastify for dashboard communication

### Dashboard (`/dashboard`)
Next.js 14 dashboard that provides:
- Real-time server analytics & status monitoring
- Server, role, and webhook management
- Auth callback handling for Discord OAuth
- Responsive design with Tailwind CSS

## Tech Stack

| Component | Framework | Database | Auth |
|-----------|-----------|----------|------|
| Bot | discord.js, Fastify | PostgreSQL (Prisma) | Discord API |
| Dashboard | Next.js 14, React 18 | REST (bot API) | Discord OAuth |

## Getting Started

1. Clone the repo
2. Copy `.env` in both `/bot` and `/dashboard` and fill in your values
3. Run the bot: `cd bot && npm install && npm run dev`
4. Run the dashboard: `cd dashboard && npm install && npm run dev`
