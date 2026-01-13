'use client';

import { useState } from 'react';
import { NFTCard } from '@/components/NFTCard';

// Mock NFT data - replace with actual API calls
const mockNFTs = [
  {
    id: 1,
    name: 'Meow Cat #001',
    image: '/images/nft-placeholder.svg',
    collection: 'Meow Cats',
    price: '0.5 ETH',
    rarity: 'Rare',
  },
  {
    id: 2,
    name: 'Meow Cat #002',
    image: '/images/nft-placeholder.svg',
    collection: 'Meow Cats',
    price: '0.3 ETH',
    rarity: 'Common',
  },
  {
    id: 3,
    name: 'Meow Dog #001',
    image: '/images/nft-placeholder.svg',
    collection: 'Meow Dogs',
    price: '0.8 ETH',
    rarity: 'Legendary',
  },
  {
    id: 4,
    name: 'Meow Cat #003',
    image: '/images/nft-placeholder.svg',
    collection: 'Meow Cats',
    price: '0.4 ETH',
    rarity: 'Uncommon',
  },
  {
    id: 5,
    name: 'Meow Dog #002',
    image: '/images/nft-placeholder.svg',
    collection: 'Meow Dogs',
    price: '0.6 ETH',
    rarity: 'Rare',
  },
  {
    id: 6,
    name: 'Meow Cat #004',
    image: '/images/nft-placeholder.svg',
    collection: 'Meow Cats',
    price: '0.7 ETH',
    rarity: 'Epic',
  },
];

export default function NFTsPage() {
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [selectedRarity, setSelectedRarity] = useState<string>('all');

  const collections = ['all', ...Array.from(new Set(mockNFTs.map(nft => nft.collection)))];
  const rarities = ['all', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];

  const filteredNFTs = mockNFTs.filter(nft => {
    const collectionMatch = selectedCollection === 'all' || nft.collection === selectedCollection;
    const rarityMatch = selectedRarity === 'all' || nft.rarity === selectedRarity;
    return collectionMatch && rarityMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">NFT Gallery</h1>
          <p className="text-xl text-gray-600">
            Explore our exclusive collection of pet-themed NFTs
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="collection" className="block text-sm font-medium text-gray-700 mb-2">
                Collection
              </label>
              <select
                id="collection"
                value={selectedCollection}
                onChange={(e) => setSelectedCollection(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 rounded-md"
              >
                {collections.map(collection => (
                  <option key={collection} value={collection}>
                    {collection === 'all' ? 'All Collections' : collection}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="rarity" className="block text-sm font-medium text-gray-700 mb-2">
                Rarity
              </label>
              <select
                id="rarity"
                value={selectedRarity}
                onChange={(e) => setSelectedRarity(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 rounded-md"
              >
                {rarities.map(rarity => (
                  <option key={rarity} value={rarity}>
                    {rarity === 'all' ? 'All Rarities' : rarity}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* NFT Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNFTs.map(nft => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>

        {filteredNFTs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No NFTs found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
