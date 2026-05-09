# EduVerse Frontend

Welcome to the **EduVerse** frontend repository. This project is a modern, high-performance web application built with Next.js 15+, React 19, and Tailwind CSS 4, designed to showcase the future of decentralized education through Soulbound NFTs.

## 🌟 Project Overview

**EduVerse** is an educational platform that leverages blockchain technology to issue verifiable, non-transferable credentials.

### The Purpose
The goal is to eliminate credential fraud and provide students with a secure, lifelong digital record of their achievements. By moving away from paper-based or centralized digital certificates, EduVerse creates a trustless ecosystem for employers and academic institutions.

### Soulbound NFT Concept
In simple terms, **Soulbound NFTs (SBTs)** are digital tokens that represent you. Unlike regular NFTs (like art or collectibles), they **cannot be sold or transferred** to another wallet. Once earned, they stay in your wallet forever, serving as a permanent, verifiable proof of your skills, degrees, or memberships.

---

## 🏗️ Project Structure

The project follows a modular, section-based architecture for maximum scalability and maintainability.

```text
frontend/
├── app/                # Next.js App Router (Routes & Layouts)
│   ├── globals.css     # Global styles & Tailwind configuration
│   ├── layout.tsx      # Root layout (Navbar/Footer wrapper)
│   └── page.tsx        # Main landing page
├── components/         # Reusable UI components
│   ├── Navbar.tsx      # Responsive navigation with glassmorphism
│   └── Footer.tsx      # Comprehensive site footer
├── sections/           # Large page-level sections
│   ├── HeroSection.tsx # Landing entrance with animations
│   ├── ImpactStats.tsx # Animated counter and stats
│   ├── SoulboundSection.tsx # Educational content on SBTs
│   ├── TabsSection.tsx # Interactive feature exploration
│   ├── DemoDashboard.tsx # Simulated student interface
│   └── WalletConnectSection.tsx # Web3 entry point (simulation)
├── lib/                # Shared utilities
│   └── utils.ts        # Tailwind class merging (cn utility)
├── public/             # Static assets (SVGs, Images)
└── styles/             # (Managed via app/globals.css)
```

### Key Folders & Files
- **`app/`**: Contains the core routing logic. `layout.tsx` ensures a consistent UI across the application.
- **`sections/`**: These are the primary building blocks of our pages. Each section is a self-contained component handling its own logic and animations.
- **`components/`**: Smaller, reusable atoms and molecules used across multiple sections.
- **`lib/utils.ts`**: Provides the `cn()` helper, a combination of `clsx` and `tailwind-merge` to handle dynamic Tailwind classes safely.

---

## 🚀 Getting Started

Follow these steps to get the development environment running on your local machine.

### Prerequisites
- **Node.js**: v18.x or higher (v20+ recommended)
- **npm**: v9.x or higher

### Installation
1. Clone the repository and navigate to the frontend directory:
   ```bash
   cd EduVerse/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Development
Start the local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to see the results.

### Build
To create an optimized production build:
```bash
npm run build
npm run start
```

### Deployment
The easiest way to deploy this project is via [Vercel](https://vercel.com/):
1. Connect your GitHub repository to Vercel.
2. Ensure the Build Command is `npm run build` and the Output Directory is `.next`.
3. Add any necessary Environment Variables.
4. Click **Deploy**.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Logic**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Design Patterns**: 
  - Section-based architecture
  - Glassmorphism & Mesh gradients
  - Responsive-first design

---

## 🎨 Design & Animation System

### Animation System
We use **Framer Motion** for all transitions. 
- **Scroll Reveal**: Most sections use `whileInView` with `viewport={{ once: true }}` for smooth entry animations.
- **Micro-interactions**: Hover states use `whileHover={{ scale: 1.05 }}` and `whileTap={{ scale: 0.98 }}`.
- **Stagger Effects**: Lists and grids use staggered children animations for a premium feel.

### Styling Architecture
The project uses **Tailwind CSS 4**, which leverages modern CSS features:
- **Global Variables**: Defined in `app/globals.css` using the `@theme` block.
- **Glassmorphism**: A custom `.glass` utility is defined for the frosted-glass effect.
- **Mesh Gradients**: The `.glow-mesh` and `.glow-orb` classes create the dynamic backgrounds.

---

## 🛠️ How to Extend

### Adding a New Section
1. Create a new file in `sections/` (e.g., `TeamSection.tsx`).
2. Build your component using the established design patterns (Tailwind + Framer Motion).
3. Import and add it to `app/page.tsx`.

### Adding a New Component
1. Create a file in `components/` for smaller elements like buttons, inputs, or cards.
2. Ensure it is exported as a default export or named export.

### Wallet Integrations
The `WalletConnectSection.tsx` currently contains a simulated connection flow. To implement real Solana connectivity:
1. Install `@solana/wallet-adapter-react` and related packages.
2. Create a `WalletProvider` component in `lib/` or `app/`.
3. Wrap the root layout in `app/layout.tsx` with your provider.

---

## 📄 Environment Variables

Currently, the frontend is a pure static/client-side demonstration. If you connect it to a backend or RPC, add a `.env.local` file:

```env
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
NEXT_PUBLIC_API_BASE_URL=https://api.eduverse.com
```

---

## 🤝 Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

Developed with ❤️ by the EduVerse Team.
