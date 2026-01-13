'use client';

import Link from 'next/link';
import { useState } from 'react';
import { WalletButton } from './WalletButton';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[var(--card)] shadow-sm border-b border-[var(--border)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center gap-2">
                <img
                  src="/meow-financial-logo-variant.png"
                  alt="Meow Financial"
                  className="w-10 h-10"
                  style={{ mixBlendMode: 'multiply' }}
                />
                <span className="text-xl font-bold gradient-primary bg-clip-text text-transparent">
                  Meow Financial
                </span>
              </Link>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                href="/"
                className="border-transparent text-[var(--foreground)] hover:border-purple-500 hover:text-purple-600 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors"
              >
                Home
              </Link>
              <Link
                href="/nfts"
                className="border-transparent text-[var(--muted-foreground)] hover:border-purple-500 hover:text-purple-600 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors"
              >
                NFTs
              </Link>
              <Link
                href="/tokens"
                className="border-transparent text-[var(--muted-foreground)] hover:border-purple-500 hover:text-purple-600 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors"
              >
                Tokens
              </Link>
              <Link
                href="/ecosystem"
                className="border-transparent text-[var(--muted-foreground)] hover:border-purple-500 hover:text-purple-600 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors"
              >
                Ecosystem
              </Link>
              <Link
                href="/news"
                className="border-transparent text-[var(--muted-foreground)] hover:border-purple-500 hover:text-purple-600 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors"
              >
                News
              </Link>
              <Link
                href="/ai-generator"
                className="border-transparent gradient-primary text-white hover:opacity-90 inline-flex items-center px-4 pt-1 border-b-2 text-sm font-medium rounded-t-lg transition-opacity"
              >
                ✨ AI Generator
              </Link>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center gap-4">
            <ThemeSwitcher />
            <WalletButton />
          </div>
          <div className="-mr-2 flex items-center sm:hidden gap-3">
            <ThemeSwitcher />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500 transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="sm:hidden bg-[var(--card)]">
          <div className="pt-2 pb-3 space-y-1">
            <Link
              href="/"
              className="border-transparent text-[var(--foreground)] hover:bg-[var(--muted)] hover:border-purple-500 hover:text-purple-600 block pl-3 pr-4 py-2 border-l-4 text-base font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              href="/nfts"
              className="border-transparent text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:border-purple-500 hover:text-purple-600 block pl-3 pr-4 py-2 border-l-4 text-base font-medium transition-colors"
            >
              NFTs
            </Link>
            <Link
              href="/tokens"
              className="border-transparent text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:border-purple-500 hover:text-purple-600 block pl-3 pr-4 py-2 border-l-4 text-base font-medium transition-colors"
            >
              Tokens
            </Link>
            <Link
              href="/ecosystem"
              className="border-transparent text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:border-purple-500 hover:text-purple-600 block pl-3 pr-4 py-2 border-l-4 text-base font-medium transition-colors"
            >
              Ecosystem
            </Link>
            <Link
              href="/news"
              className="border-transparent text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:border-purple-500 hover:text-purple-600 block pl-3 pr-4 py-2 border-l-4 text-base font-medium transition-colors"
            >
              News
            </Link>
            <Link
              href="/ai-generator"
              className="gradient-primary text-white hover:opacity-90 block pl-3 pr-4 py-2 text-base font-medium transition-opacity"
            >
              ✨ AI Generator
            </Link>
          </div>
          <div className="pt-4 pb-3 border-t border-[var(--border)]">
            <div className="px-4">
              <WalletButton />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
