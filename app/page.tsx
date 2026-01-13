import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Vibrant gradient */}
      <section className="relative gradient-primary py-24 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">🐱</div>
          <div className="absolute bottom-10 right-10 text-9xl">💰</div>
          <div className="absolute top-1/2 right-1/4 text-7xl">✨</div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="mb-4">
              <img
                src="/meow-financial-logo.png"
                alt="Meow Financial Logo"
                className="w-32 h-32 mx-auto"
                style={{ mixBlendMode: 'multiply' }}
              />
            </div>
            <h1 className="text-5xl tracking-tight font-extrabold text-white sm:text-6xl md:text-7xl">
              <span className="block">Welcome to</span>
              <span className="block mt-2">Meow Financial</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-xl text-white/90 leading-relaxed">
              Your gateway to the pet ecosystem. Discover NFTs, tokens, and innovative blockchain solutions designed for pet lovers worldwide.
            </p>

            {/* AI Generator Highlight */}
            <div className="mt-10 max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl p-6">
                <div className="flex items-center justify-center space-x-3 mb-3">
                  <span className="text-4xl">✨</span>
                  <span className="text-lg font-bold text-white">NEW: AI-Powered NFT Generator</span>
                </div>
                <p className="text-white/90 text-center mb-4">
                  Create unique pet NFT artwork in seconds using artificial intelligence
                </p>
                <Link
                  href="/ai-generator"
                  className="block w-full text-center px-8 py-4 bg-white text-purple-600 font-bold rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
                >
                  🎨 Try AI Generator Now
                </Link>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/nfts"
                className="inline-flex items-center justify-center px-10 py-4 border-2 border-white text-lg font-bold rounded-xl text-white hover:bg-white hover:text-purple-600 transition-all transform hover:scale-105 shadow-lg"
              >
                🖼️ Explore NFTs
              </Link>
              <Link
                href="/tokens"
                className="inline-flex items-center justify-center px-10 py-4 border-2 border-white bg-white text-lg font-bold rounded-xl text-purple-600 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all transform hover:scale-105 shadow-lg"
              >
                💎 View Tokens
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-[var(--foreground)] mb-4">
              Ecosystem Features
            </h2>
            <p className="text-xl text-[var(--muted-foreground)]">
              Everything you need in one comprehensive platform
            </p>
          </div>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            <div className="group bg-[var(--card)] border-2 border-[var(--border)] rounded-2xl p-8 hover:border-purple-500 hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-5xl mb-4">🖼️</div>
              <h3 className="text-xl font-bold text-[var(--foreground)] mb-3">NFT Collections</h3>
              <p className="text-[var(--muted-foreground)] mb-4">
                Unique digital collectibles featuring adorable pets and exclusive artwork.
              </p>
              <Link href="/nfts" className="inline-flex items-center text-purple-600 hover:text-purple-700 font-semibold group-hover:gap-2 transition-all">
                Learn more
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="group bg-[var(--card)] border-2 border-[var(--border)] rounded-2xl p-8 hover:border-orange-500 hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-5xl mb-4">💎</div>
              <h3 className="text-xl font-bold text-[var(--foreground)] mb-3">Tokens</h3>
              <p className="text-[var(--muted-foreground)] mb-4">
                Track live prices and market data for all ecosystem tokens in real-time.
              </p>
              <Link href="/tokens" className="inline-flex items-center text-orange-600 hover:text-orange-700 font-semibold group-hover:gap-2 transition-all">
                View prices
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="group bg-[var(--card)] border-2 border-[var(--border)] rounded-2xl p-8 hover:border-pink-500 hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-5xl mb-4">🌐</div>
              <h3 className="text-xl font-bold text-[var(--foreground)] mb-3">Ecosystem</h3>
              <p className="text-[var(--muted-foreground)] mb-4">
                Discover our products, roadmap, and partnerships in the pet blockchain space.
              </p>
              <Link href="/ecosystem" className="inline-flex items-center text-pink-600 hover:text-pink-700 font-semibold group-hover:gap-2 transition-all">
                Explore more
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="group bg-[var(--card)] border-2 border-[var(--border)] rounded-2xl p-8 hover:border-blue-500 hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-5xl mb-4">📰</div>
              <h3 className="text-xl font-bold text-[var(--foreground)] mb-3">News & Updates</h3>
              <p className="text-[var(--muted-foreground)] mb-4">
                Stay informed with the latest news, announcements, and community updates.
              </p>
              <Link href="/news" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold group-hover:gap-2 transition-all">
                Read news
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 gradient-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="text-4xl mb-2">🏆</div>
              <div className="text-4xl font-extrabold text-white">10K+</div>
              <div className="mt-2 text-lg text-white/90">NFTs Minted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">👥</div>
              <div className="text-4xl font-extrabold text-white">50K+</div>
              <div className="mt-2 text-lg text-white/90">Community Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">💰</div>
              <div className="text-4xl font-extrabold text-white">$5M+</div>
              <div className="mt-2 text-lg text-white/90">Trading Volume</div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🤝</div>
              <div className="text-4xl font-extrabold text-white">25+</div>
              <div className="mt-2 text-lg text-white/90">Partners</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--background)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-extrabold text-[var(--foreground)] mb-6">
            Ready to Join the Ecosystem?
          </h2>
          <p className="text-xl text-[var(--muted-foreground)] mb-10">
            Connect your wallet and start exploring the world of pet-themed digital assets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/nfts"
              className="inline-flex items-center justify-center px-10 py-4 gradient-primary text-white text-lg font-bold rounded-xl hover:opacity-90 transition-all transform hover:scale-105 shadow-lg"
            >
              🚀 Get Started
            </Link>
            <Link
              href="/ecosystem"
              className="inline-flex items-center justify-center px-10 py-4 border-2 border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] text-lg font-bold rounded-xl hover:border-purple-500 transition-all transform hover:scale-105"
            >
              📚 Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
