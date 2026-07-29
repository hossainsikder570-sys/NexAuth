<div align="center">

  <h1>NexAuth</h1>
  <p><strong>Enterprise-Grade Verification & Identity Management System for Discord Communities</strong></p>

  <p>
    <a href="https://discord.com/channels/1531309316240576593">
      <img src="https://img.shields.io/discord/1531309316240576593?style=for-the-badge&logo=discord&logoColor=white&color=5865F2&label=Discord%20Community" alt="Discord Community" />
    </a>
    <a href="#tech-stack">
      <img src="https://img.shields.io/badge/Node.js-v18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
    </a>
    <a href="#tech-stack">
      <img src="https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 14" />
    </a>
    <a href="#tech-stack">
      <img src="https://img.shields.io/badge/Discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord.js v14" />
    </a>
    <a href="#tech-stack">
      <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
    </a>
    <a href="#tech-stack">
      <img src="https://img.shields.io/badge/Fastify-API-000000?style=for-the-badge&logo=fastify&logoColor=white" alt="Fastify" />
    </a>
    <a href="#license">
      <img src="https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge" alt="License MIT" />
    </a>
  </p>

  <p>
    <a href="#features">Features</a> •
    <a href="#discord-community--live-widget">Discord Widget</a> •
    <a href="#architecture">Architecture</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#community--support">Community</a>
  </p>

  ---
</div>

## Discord Community & Live Widget

Join our official Discord community for support, updates, and live demonstration of **NexAuth**!

<div align="center">

  <a href="https://discord.com/channels/1531309316240576593">
    <img src="https://discord.com/api/guilds/1531309316240576593/widget.png?style=banner2" alt="NexAuth Discord Server Widget" />
  </a>

  <br/><br/>

  <a href="https://discord.com/channels/1531309316240576593">
    <img src="https://img.shields.io/badge/Join%20Discord%20Server-1531309316240576593-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Join Discord Server" />
  </a>

  <p><sub>Server ID: <code>1531309316240576593</code></sub></p>

</div>

---

## Features

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <h3>Discord Bot (`/bot`)</h3>
      <ul>
        <li><strong>Multi-Method Verification:</strong> One-click interactive buttons, Captcha challenges, and Discord OAuth integration.</li>
        <li><strong>Cross-Server Passport:</strong> Unified identity tracking with global risk analysis and alt detection.</li>
        <li><strong>Custom Emoji Manager:</strong> Automated synchronization and management of custom server emojis.</li>
        <li><strong>Audit Logging & Webhooks:</strong> Event dispatching to central audit channels with detailed payload metrics.</li>
        <li><strong>Fastify REST API:</strong> High-performance REST server with Swagger UI interactive documentation.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>Web Dashboard (`/dashboard`)</h3>
      <ul>
        <li><strong>Real-Time Analytics:</strong> Visual monitoring for server status, user verification rates, and activity metrics.</li>
        <li><strong>Management Suite:</strong> Control server settings, verification roles, and webhook configurations.</li>
        <li><strong>OAuth Authentication:</strong> Secure user sign-in via Discord OAuth2 flow.</li>
        <li><strong>Modern Responsive UI:</strong> Dark-themed aesthetic built with Next.js 14, Tailwind CSS, Recharts & Lucide icons.</li>
      </ul>
    </td>
  </tr>
</table>

---

## Architecture

NexAuth is structured as a high-performance monorepo splitting background processing and interactive web management:

```
                              ┌───────────────────────────┐
                              │    Discord Gateway API    │
                              └─────────────┬─────────────┘
                                            │
                                            ▼
┌───────────────────────────┐     ┌───────────────────┐     ┌───────────────────────────┐
│     Next.js Dashboard     │ ──► │  Fastify API Gateway│ ──► │     PostgreSQL Database   │
│   (OAuth2 & Analytics)    │     │   (Bot Service)   │     │    (Prisma ORM Layer)     │
└───────────────────────────┘     └───────────────────┘     └───────────────────────────┘
```

### Monorepo Structure

```
.
├── bot/                      # Discord Bot & REST API Service
│   ├── src/
│   │   ├── api/              # Fastify REST endpoints & Swagger specs
│   │   ├── client/           # Discord.js Client initialization
│   │   ├── commands/         # Slash commands definitions
│   │   ├── components/       # Interactive Discord buttons & modal handlers
│   │   ├── database/         # Prisma schema and database connection client
│   │   ├── handlers/         # Event listeners & verification pipeline
│   │   └── services/         # Passport risk scoring & audit dispatchers
│   └── package.json
│
├── dashboard/                # Next.js Web Dashboard
│   ├── app/                  # Next.js App Router pages & API handlers
│   ├── components/           # UI Layouts, Charts, and Form Controls
│   ├── lib/                  # Auth utilities & REST API client
│   └── package.json
│
└── README.md                 # Project documentation
```

---

## Tech Stack

| Domain | Technology | Description |
| :--- | :--- | :--- |
| **Bot Engine** | ![Discord.js](https://img.shields.io/badge/discord.js-v14-5865F2?style=flat-square&logo=discord&logoColor=white) | Discord API interaction wrapper |
| **API Server** | ![Fastify](https://img.shields.io/badge/Fastify-v4-000000?style=flat-square&logo=fastify&logoColor=white) | Ultra-fast HTTP framework for bot-dashboard bridge |
| **Database** | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-v15-4169E1?style=flat-square&logo=postgresql&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-v5-2D3748?style=flat-square&logo=prisma&logoColor=white) | Type-safe database queries & migration management |
| **Dashboard** | ![Next.js](https://img.shields.io/badge/Next.js-v14-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-v18-61DAFB?style=flat-square&logo=react&logoColor=black) | React framework with server-side rendering & App Router |
| **Styling** | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) | Utility-first CSS styling system |
| **Data Viz** | ![Recharts](https://img.shields.io/badge/Recharts-v2-22B5BF?style=flat-square&logo=chartdotjs&logoColor=white) | Interactive charts for real-time analytics |

---

## Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm** or **pnpm**
- **PostgreSQL Database** instance
- **Discord Developer Application** (Client ID, Bot Token, Client Secret)

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/titanxdevz/NexAuth.git
cd NexAuth
```

---

### Step 2: Configure Environment Variables

#### Bot Configuration (`/bot/.env`)
Copy `/bot/.env.example` to `/bot/.env` and update the values:

```env
DISCORD_TOKEN=your_bot_token_here
CLIENT_ID=your_client_id_here
GUILD_ID=1531309316240576593
DATABASE_URL=postgresql://user:password@localhost:5432/nexauth?schema=public
PORT=3001
API_SECRET=your_secure_api_secret
```

#### Dashboard Configuration (`/dashboard/.env`)
Copy `/dashboard/.env.example` to `/dashboard/.env` and update the values:

```env
NEXT_PUBLIC_BOT_API_URL=http://localhost:3001
NEXT_PUBLIC_DISCORD_CLIENT_ID=your_client_id_here
DISCORD_CLIENT_SECRET=your_client_secret_here
NEXTAUTH_SECRET=your_nextauth_secret
```

---

### Step 3: Database Setup & Migrations

Navigate to the `bot` directory and run Prisma migrations:

```bash
cd bot
npm install
npm run prisma:generate
npm run prisma:push
```

---

### Step 4: Run the Application

#### Start the Bot & API Server:
```bash
cd bot
npm run dev
```

#### Start the Web Dashboard:
```bash
cd dashboard
npm install
npm run dev
```

Visit the dashboard at `http://localhost:3000` and Swagger API docs at `http://localhost:3001/documentation`.

---

## Community & Support

<div align="center">

Need help or want to report a bug? Join our official Discord Server:

[**Join Discord Community (ID: 1531309316240576593)**](https://discord.com/channels/1531309316240576593)

</div>

---

<div align="center">
  <sub>Built for Discord Communities. Released under the MIT License.</sub>
</div>


