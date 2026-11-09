# Fish Dock – Customer E-Commerce Website

Official customer-facing Next.js application for **Fish Dock**, Bangladesh's fresh seafood online platform.

## Architecture & Features
- **Framework**: Next.js 16+ App Router, React 19, TypeScript
- **Styling**: Tailwind CSS v4 with custom **FISH DOCK** oceanic brand identity (`#0f4c81` Deep Marine Blue, `#ff6f59` Coral Salmon)
- **State Management**: Zustand with persistent client storage
- **Animations & Delight**: Canvas Confetti order celebrations, smooth category pills slider
- **WhatsApp Workflow**:
  - Live indicative pricing cards
  - Dynamic weight selector supporting decimal kilogram weights (0.5 kg, 1.0 kg, 1.5 kg, etc.)
  - Cutting style selector (Whole, Curry Cut, Fry Slices, Steak Cut, Head Split)
  - Guest checkout without mandatory login
  - Direct deep linking to WhatsApp Business with pre-filled readable order summary
  - Public order tracking (`/track`) by Order ID or phone number.

## Running Locally

```bash
# Install dependencies
npm install

# Start development server on Port 3000
npm run dev -- -p 3000
```

Website will be live at `http://localhost:3000`.

## Production Build & Docker

```bash
# Build standalone bundle
npm run build

# Start production server
npm start
```
