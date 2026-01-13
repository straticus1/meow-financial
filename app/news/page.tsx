'use client';

import { useState } from 'react';

// Mock news data
const mockNews = [
  {
    id: 1,
    title: 'Meow Financial Launches New NFT Collection',
    excerpt: 'We are excited to announce the launch of our latest NFT collection featuring 10,000 unique digital pets.',
    date: '2026-01-10',
    category: 'Announcement',
    author: 'Meow Team',
    readTime: '3 min read',
  },
  {
    id: 2,
    title: 'MEOW Token Listed on Major Exchange',
    excerpt: 'Our native token is now available for trading on a leading cryptocurrency exchange, bringing greater liquidity to the ecosystem.',
    date: '2026-01-08',
    category: 'Partnership',
    author: 'Meow Team',
    readTime: '2 min read',
  },
  {
    id: 3,
    title: 'Community AMA Recap: January 2026',
    excerpt: 'Catch up on all the insights from our latest community Ask Me Anything session with the founding team.',
    date: '2026-01-05',
    category: 'Community',
    author: 'Sarah Johnson',
    readTime: '5 min read',
  },
  {
    id: 4,
    title: 'Staking Rewards Increase by 25%',
    excerpt: 'Good news for stakers! We are increasing APY rewards to thank our loyal community members.',
    date: '2026-01-03',
    category: 'Product Update',
    author: 'Meow Team',
    readTime: '2 min read',
  },
  {
    id: 5,
    title: 'Meow Gaming Beta Opens to Public',
    excerpt: 'Our play-to-earn gaming platform is now open for beta testing. Join now and earn exclusive rewards.',
    date: '2025-12-28',
    category: 'Product Launch',
    author: 'Gaming Team',
    readTime: '4 min read',
  },
  {
    id: 6,
    title: 'Year in Review: 2025 Achievements',
    excerpt: 'Looking back at an incredible year of growth, innovation, and community building in the Meow Financial ecosystem.',
    date: '2025-12-20',
    category: 'Recap',
    author: 'Meow Team',
    readTime: '6 min read',
  },
];

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...Array.from(new Set(mockNews.map(item => item.category)))];

  const filteredNews = selectedCategory === 'all'
    ? mockNews
    : mockNews.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">News & Updates</h1>
          <p className="text-xl text-gray-600">
            Stay up to date with the latest from Meow Financial
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2 justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category === 'all' ? 'All News' : category}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map(item => (
            <article key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                <svg className="w-20 h-20 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 text-xs font-medium bg-primary-100 text-primary-800 rounded-full">
                    {item.category}
                  </span>
                  <span className="text-xs text-gray-500">{item.readTime}</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h2>
                <p className="text-gray-600 mb-4">{item.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{item.author}</span>
                  <span>{new Date(item.date).toLocaleDateString()}</span>
                </div>
                <button className="mt-4 w-full px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded hover:bg-primary-700 transition-colors">
                  Read More
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-primary-600 rounded-lg shadow-xl p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
          <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive the latest news, updates, and exclusive content directly in your inbox.
          </p>
          <form className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-primary-600 font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
