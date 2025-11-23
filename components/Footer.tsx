import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-8 bg-background-light dark:bg-background-dark border-t border-primary/20 dark:border-primary/10">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted-light dark:text-muted-dark">
            &copy; {new Date().getFullYear()} The Puzzle Piece. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <Link
              href="/about"
              className="text-muted-light dark:text-muted-dark hover:text-text-light dark:hover:text-text-dark transition-colors"
            >
              About Me
            </Link>
            <a
              href="https://instagram.com/thepuzzlepiece"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-light dark:text-muted-dark hover:text-text-light dark:hover:text-text-dark transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://pinterest.com/thepuzzlepiece"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-light dark:text-muted-dark hover:text-text-light dark:hover:text-text-dark transition-colors"
            >
              Pinterest
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
