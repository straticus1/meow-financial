'use client';

import { useState, useEffect } from 'react';
import { TokenCard } from '@/components/TokenCard';

// Mock token data - replace with actual API calls
const mockTokens = [
  {
    id: 1,
    symbol: 'MEOW',
    name: 'Meow Token',
    price: 0.045,
    change24h: 5.2,
    marketCap: 4500000,
    volume24h: 250000,
    circulatingSupply: 100000000,
  },
  {
    id: 2,
    symbol: 'PURR',
    name: 'Purr Token',
    price: 0.12,
    change24h: -2.4,
    marketCap: 12000000,
    volume24h: 780000,
    circulatingSupply: 100000000,
  },
  {
    id: 3,
    symbol: 'PAW',
    name: 'Paw Token',
    price: 0.089,
    change24h: 12.8,
    marketCap: 8900000,
    volume24h: 450000,
    circulatingSupply: 100000000,
  },
];

export default function TokensPage() {
  const [tokens, setTokens] = useState(mockTokens);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simulate price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTokens(prevTokens =>
        prevTokens.map(token => ({
          ...token,
          price: token.price * (1 + (Math.random() - 0.5) * 0.02),
          change24h: token.change24h + (Math.random() - 0.5) * 2,
        }))
      );
      setLastUpdate(new Date());
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Token Prices</h1>
          <p className="text-xl text-gray-600 mb-2">
            Live market data for Meow Financial ecosystem tokens
          </p>
          <p className="text-sm text-gray-500">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </p>
        </div>

        {/* Market Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-500 mb-1">Total Market Cap</div>
            <div className="text-2xl font-bold text-gray-900">
              ${(tokens.reduce((sum, t) => sum + t.marketCap, 0) / 1000000).toFixed(2)}M
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-500 mb-1">24h Volume</div>
            <div className="text-2xl font-bold text-gray-900">
              ${(tokens.reduce((sum, t) => sum + t.volume24h, 0) / 1000000).toFixed(2)}M
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-500 mb-1">Active Tokens</div>
            <div className="text-2xl font-bold text-gray-900">{tokens.length}</div>
          </div>
        </div>

        {/* Token List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Token
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    24h Change
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Market Cap
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Volume (24h)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Circulating Supply
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tokens.map(token => (
                  <TokenCard key={token.id} token={token} />
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Trading Info */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">How to Buy</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Connect your wallet using the button in the navigation</li>
            <li>Ensure you have ETH in your wallet for gas fees</li>
            <li>Visit our partnered DEX (Decentralized Exchange)</li>
            <li>Swap ETH for your desired Meow Financial token</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
