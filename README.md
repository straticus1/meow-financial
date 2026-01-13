# Meow Financial

Your gateway to the pet ecosystem. Discover NFTs, tokens, and innovative blockchain solutions designed for pet lovers worldwide.

## Features

- **✨ AI NFT Generator**: Create unique pet-themed NFT artwork using FAL AI (NEW!)
- **NFT Gallery**: Browse and filter exclusive pet-themed NFT collections
- **Token Prices**: Live market data and price tracking for ecosystem tokens
- **Wallet Connection**: Connect with MetaMask and WalletConnect
- **Ecosystem Overview**: Explore products, services, and roadmap
- **News & Updates**: Stay informed with the latest announcements

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Web3**: Wagmi + Viem
- **State Management**: TanStack Query (React Query)
- **AI**: FAL AI (Image Generation)

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd meow.financial
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables:
```bash
cp .env.example .env.local
```

4. Edit `.env.local` and add your API keys:

   **WalletConnect (Required for wallet connection):**
   - Visit https://cloud.walletconnect.com/
   - Create a new project
   - Copy your Project ID
   - Add to `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`

   **FAL AI (Required for AI NFT Generator):**
   - Visit https://fal.ai/
   - Sign up and get your API key
   - Add to `FAL_KEY`

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
meow.financial/
├── app/                    # Next.js app router pages
│   ├── api/
│   │   └── generate/       # AI image generation API route
│   ├── layout.tsx          # Root layout with navigation
│   ├── page.tsx            # Homepage
│   ├── ai-generator/       # AI NFT Generator page ✨ NEW
│   ├── nfts/               # NFT gallery page
│   ├── tokens/             # Token prices page
│   ├── ecosystem/          # Ecosystem overview page
│   └── news/               # News & updates page
├── components/             # Reusable React components
│   ├── Navigation.tsx      # Header navigation
│   ├── Footer.tsx          # Footer component
│   ├── WalletButton.tsx    # Wallet connection button
│   ├── AIImageGenerator.tsx # AI image generation form ✨ NEW
│   ├── NFTCard.tsx         # NFT display card
│   └── TokenCard.tsx       # Token price row
├── lib/                    # Utility functions and configs
│   ├── wagmi.ts            # Wagmi Web3 configuration
│   └── fal.ts              # FAL AI configuration ✨ NEW
└── public/                 # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Adding More Chains

Edit `lib/wagmi.ts` to add more blockchain networks:

```typescript
import { mainnet, sepolia, polygon } from 'wagmi/chains';

export const config = createConfig({
  chains: [mainnet, sepolia, polygon],
  // ...
});
```

### Connecting to Real APIs

The current implementation uses mock data. To connect to real APIs:

1. **Token Prices**: Integrate CoinGecko or similar API in `app/tokens/page.tsx`
2. **NFT Data**: Connect to OpenSea API or your smart contract in `app/nfts/page.tsx`
3. **News**: Set up a headless CMS (Contentful, Sanity, etc.) for `app/news/page.tsx`

### AI Features

The AI NFT Generator uses FAL AI's Flux Schnell model for rapid, high-quality image generation:

**Features:**
- Text-to-image generation with customizable prompts
- Multiple art styles (Digital Art, Oil Painting, Watercolor, 3D Render, Anime, Pixel Art, etc.)
- Flexible image sizes (Square, Portrait, Landscape)
- Instant download of generated artwork
- Example prompts to get started quickly

**How it works:**
1. User enters a text description of desired artwork
2. Selects art style and image dimensions
3. Request sent to `/api/generate` route
4. Server calls FAL AI API with enhanced prompt
5. Generated image returned and displayed
6. User can download for NFT minting

**Customization:**
- Change AI model in `app/api/generate/route.ts`
- Adjust prompt enhancement logic
- Add more art styles or presets
- Modify image generation parameters

### Styling

The project uses Tailwind CSS with custom color scheme defined in `tailwind.config.ts`. Modify the colors to match your brand:

```typescript
colors: {
  primary: { /* your colors */ },
  secondary: { /* your colors */ },
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Digital Ocean App Platform
- Railway

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC

## Support

For support, email support@meow.financial or join our Discord community.
