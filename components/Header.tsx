'use client';

import Link from 'next/link';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10 border-b border-primary/20 dark:border-primary/10">
      <Link href="/" className="flex size-10 shrink-0 items-center justify-center">
        <span className="material-symbols-outlined text-3xl text-text-light dark:text-text-dark">
          grid_view
        </span>
      </Link>
      <Link href="/">
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center text-text-light dark:text-text-dark">
          The Puzzle Piece
        </h2>
      </Link>
      <div className="flex w-10 items-center justify-end">
        <button
          onClick={() => setIsMenuOpen(prev => !prev)}
          className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent text-text-light dark:text-text-dark"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background-light dark:bg-background-dark border-b border-primary/20 dark:border-primary/10 shadow-lg">
          <nav className="flex flex-col p-4 gap-2">
            <div className="flex items-center justify-between px-4 py-2">
              <span className="text-sm text-muted-light dark:text-muted-dark">Theme</span>
              <ThemeToggle />
            </div>
            <div className="border-t border-primary/10 pt-2">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="py-2 px-4 rounded-lg hover:bg-primary/10 text-text-light dark:text-text-dark font-medium block"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMenuOpen(false)}
                className="py-2 px-4 rounded-lg hover:bg-primary/10 text-text-light dark:text-text-dark font-medium block"
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="py-2 px-4 rounded-lg hover:bg-primary/10 text-text-light dark:text-text-dark font-medium block"
              >
                Contact
              </Link>
            </div>
            <div className="border-t border-primary/10 pt-2 mt-2">
              <p className="text-sm text-muted-light dark:text-muted-dark px-4 pb-2">Categories</p>
              <Link
                href="/category/review"
                onClick={() => setIsMenuOpen(false)}
                className="py-2 px-4 rounded-lg hover:bg-primary/10 text-text-light dark:text-text-dark block"
              >
                Reviews
              </Link>
              <Link
                href="/category/journey"
                onClick={() => setIsMenuOpen(false)}
                className="py-2 px-4 rounded-lg hover:bg-primary/10 text-text-light dark:text-text-dark block"
              >
                My Journey
              </Link>
              <Link
                href="/category/techniques"
                onClick={() => setIsMenuOpen(false)}
                className="py-2 px-4 rounded-lg hover:bg-primary/10 text-text-light dark:text-text-dark block"
              >
                Techniques
              </Link>
              <Link
                href="/category/accessories"
                onClick={() => setIsMenuOpen(false)}
                className="py-2 px-4 rounded-lg hover:bg-primary/10 text-text-light dark:text-text-dark block"
              >
                Accessories
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
