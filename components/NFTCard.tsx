interface NFT {
  id: number;
  name: string;
  image: string;
  collection: string;
  price: string;
  rarity: string;
}

export function NFTCard({ nft }: { nft: NFT }) {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Common':
        return 'bg-gray-100 text-gray-800';
      case 'Uncommon':
        return 'bg-green-100 text-green-800';
      case 'Rare':
        return 'bg-blue-100 text-blue-800';
      case 'Epic':
        return 'bg-purple-100 text-purple-800';
      case 'Legendary':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="aspect-square bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
        <svg className="w-32 h-32 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{nft.name}</h3>
          <span className={`px-2 py-1 text-xs font-medium rounded ${getRarityColor(nft.rarity)}`}>
            {nft.rarity}
          </span>
        </div>
        <p className="text-sm text-gray-500 mb-3">{nft.collection}</p>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-primary-600">{nft.price}</span>
          <button className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded hover:bg-primary-700 transition-colors">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
