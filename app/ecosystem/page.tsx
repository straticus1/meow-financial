export default function EcosystemPage() {
  const products = [
    {
      title: 'Meow Marketplace',
      description: 'Buy, sell, and trade NFTs with zero platform fees. A decentralized marketplace built for the community.',
      features: ['Zero fees', 'Instant transactions', 'Multi-chain support'],
      status: 'Live',
    },
    {
      title: 'Meow Staking',
      description: 'Stake your tokens to earn rewards and participate in ecosystem governance.',
      features: ['Up to 20% APY', 'Flexible terms', 'Governance rights'],
      status: 'Live',
    },
    {
      title: 'Meow DAO',
      description: 'Community-governed organization where token holders make key decisions about the ecosystem.',
      features: ['Democratic voting', 'Proposal system', 'Treasury management'],
      status: 'Live',
    },
    {
      title: 'Meow Bridge',
      description: 'Cross-chain bridge enabling seamless asset transfers between multiple blockchains.',
      features: ['Multi-chain', 'Low fees', 'Fast transfers'],
      status: 'Coming Soon',
    },
    {
      title: 'Meow Gaming',
      description: 'Play-to-earn games featuring your NFTs and ecosystem tokens.',
      features: ['NFT integration', 'Token rewards', 'Multiplayer'],
      status: 'In Development',
    },
    {
      title: 'Meow Launchpad',
      description: 'Launch platform for new pet-themed projects in the ecosystem.',
      features: ['Fair launches', 'Vetting process', 'Community support'],
      status: 'Coming Soon',
    },
  ];

  const partners = [
    { name: 'Partner 1', category: 'Exchange' },
    { name: 'Partner 2', category: 'Blockchain' },
    { name: 'Partner 3', category: 'Gaming' },
    { name: 'Partner 4', category: 'NFT Platform' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Ecosystem</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore the complete suite of products and services that power the Meow Financial ecosystem
          </p>
        </div>

        {/* Products Grid */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Products & Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">{product.title}</h3>
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      product.status === 'Live'
                        ? 'bg-green-100 text-green-800'
                        : product.status === 'In Development'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {product.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <ul className="space-y-2">
                  {product.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center text-sm text-gray-700">
                      <svg
                        className="w-4 h-4 text-primary-600 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                {product.status === 'Live' && (
                  <button className="mt-4 w-full px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded hover:bg-primary-700 transition-colors">
                    Launch App
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Roadmap */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Roadmap</h2>
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="space-y-8">
              <div className="flex">
                <div className="flex-shrink-0 w-32">
                  <span className="inline-block px-3 py-1 text-sm font-semibold text-white bg-primary-600 rounded">
                    Q1 2026
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Foundation</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Launch Meow Marketplace</li>
                    <li>Deploy staking contracts</li>
                    <li>Establish DAO governance</li>
                  </ul>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 w-32">
                  <span className="inline-block px-3 py-1 text-sm font-semibold text-white bg-secondary-600 rounded">
                    Q2 2026
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Expansion</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Launch cross-chain bridge</li>
                    <li>Release gaming alpha</li>
                    <li>Mobile app development</li>
                  </ul>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 w-32">
                  <span className="inline-block px-3 py-1 text-sm font-semibold text-gray-700 bg-gray-200 rounded">
                    Q3-Q4 2026
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Growth</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Launchpad platform release</li>
                    <li>Gaming full launch</li>
                    <li>Strategic partnerships</li>
                    <li>International expansion</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Partners */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Partners</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6 text-center hover:shadow-lg transition-shadow">
                <div className="h-16 flex items-center justify-center mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-full"></div>
                </div>
                <h3 className="font-semibold text-gray-900">{partner.name}</h3>
                <p className="text-sm text-gray-500">{partner.category}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
