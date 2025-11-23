'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate subscription
    if (email) {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="p-4">
      <div className="flex flex-col gap-4 rounded-xl bg-primary/20 dark:bg-primary/10 p-6 text-center">
        <h3 className="text-2xl font-bold tracking-tight text-text-light dark:text-text-dark">
          Join the Puzzle Club
        </h3>
        <p className="text-muted-light dark:text-muted-dark">
          Get the latest puzzle reviews and tips delivered straight to your inbox.
        </p>
        {status === 'success' ? (
          <p className="text-primary font-medium py-2">
            Thanks for subscribing! Check your inbox soon.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border-primary/30 bg-background-light/50 px-4 py-2 text-text-light dark:border-primary/50 dark:bg-background-dark/50 dark:text-text-dark dark:placeholder:text-muted-dark/50 focus:border-primary focus:ring-primary"
              placeholder="Enter your email"
              required
            />
            <button
              type="submit"
              className="flex min-w-[120px] max-w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-[#0d1b14] text-base font-bold leading-normal tracking-wide hover:bg-primary/90 transition-colors"
            >
              <span className="truncate">Subscribe</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
