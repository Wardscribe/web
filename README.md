# WardScribe Web App (Registry Frontend)

This is the official front-end web application for the WardScribe Registry (`wardscribe.io`). It is built using **Next.js 15+ (App Router)** and **Tailwind CSS v4**, designed to provide a stunning, dark-themed interface for browsing, discovering, and analyzing intelligent agents.

## 🚀 Getting Started

First, ensure you have Node.js and npm installed. Then, install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🎨 Design System & Architecture

The web app strictly adheres to the WardScribe Design System, characterized by:

- **Core Theme**: Deep dark backgrounds (`#050C18`) with elevated surfaces (`#0D1424`).
- **Typography**: `Syne` for powerful, modern display headings and `DM Mono` for code snippets, technical tags, and metrics.
- **Dynamic Semantic Colors**:
  - `Amber` (`#F59E0B`): General accents, official agents, and primary CTAs.
  - `Teal` (`#14B8A6`): Data and analysis components.
  - `Emerald` (`#10B981`): Confidence scoring, successful build metrics, and verification states.
  - `Rose` (`#F43F5E`): Destructive actions or system faults (e.g., custom 404).

## 📁 Project Structure

```text
web/
├── src/
│   ├── app/                # Next.js App Router pages (Landing, /agents, /agents/[id])
│   │   ├── globals.css     # Tailwind v4 configuration and CSS variables
│   │   └── layout.tsx      # Global layout, fonts (Syne & DM Mono)
│   ├── components/         # Reusable UI components (Nav, Footer, AgentCard, TerminalBlock)
│   ├── lib/
│   │   ├── mock.ts         # TypeScript models and mock data for Registry
│   │   └── utils.ts        # Helper functions (e.g., `cn` for Tailwind class merging)
└── public/                 # Static assets (fonts, icons, etc.)
```

## 🧠 Core Features

- **Agent Browser**: Client-side filtering across official/community publishers, LLM compatibilities, and specific capabilities.
- **Dynamic Routing**: Detailed agent specifications rendered instantly at `/agents/[id]`.
- **Confidence Tensor Visualizer**: Real-time visual representation of multi-dimensional agent confidence scores (Factual Accuracy, Tool Use, etc.).
- **Usage Modes**: Easy-to-copy CLI snippets for `ward pull`, `ward deploy`, and `ward compose`.

## 🔒 Security

All `.env` overrides are strictly ignored from source control. If you require runtime config changes, structure them safely via standard Vercel environment variable settings. No secrets remain embedded in the application bundles.

## 🤝 Contributing

When contributing to the frontend, please ensure adherence to our Tailwind configuration and maintain the usage of our `lib/utils` `cn()` tailwind-merge helper function to prevent styling conflicts.
