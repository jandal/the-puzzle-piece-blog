import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <span className="material-symbols-outlined text-6xl text-primary mb-4">
        search_off
      </span>
      <h1 className="text-3xl font-bold text-text-light dark:text-text-dark mb-2">
        Page Not Found
      </h1>
      <p className="text-muted-light dark:text-muted-dark mb-8 max-w-md">
        Looks like this puzzle piece went missing! The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-primary text-[#0d1b14] px-6 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors"
      >
        <span className="material-symbols-outlined">home</span>
        Back to Home
      </Link>
    </div>
  );
}
