import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Me - The Puzzle Piece',
  description: 'Learn about my puzzle journey and what drives my passion for jigsaw puzzles. Welcome to my little puzzle corner!',
  openGraph: {
    title: 'About Me - The Puzzle Piece',
    description: 'Learn about my puzzle journey and what drives my passion for jigsaw puzzles.',
    type: 'website',
  },
};

export default function AboutPage() {
  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1494059980473-813e73ee784b?w=400',
      alt: 'A completed puzzle of a colorful bookshelf in a library.',
    },
    {
      url: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400',
      alt: 'A completed jigsaw puzzle depicting a vibrant floral bouquet.',
    },
    {
      url: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=400',
      alt: 'A detailed puzzle of a fantastical world map.',
    },
    {
      url: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400',
      alt: 'A puzzle showing an intricate stained glass window pattern.',
    },
  ];

  return (
    <div className="flex w-full flex-col">
      {/* Profile Header */}
      <div className="flex p-4">
        <div className="flex w-full flex-col items-center gap-4">
          <div className="flex flex-col items-center gap-4">
            <div className="relative aspect-square w-32 min-h-32 rounded-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
                alt="A friendly profile picture of the puzzle blogger"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col items-center justify-center">
              <p className="text-[26px] font-bold leading-tight tracking-[-0.015em] text-center text-text-light dark:text-text-dark">
                Hi, I&apos;m a Puzzle Enthusiast!
              </p>
              <p className="text-base font-normal leading-normal text-center text-muted-light dark:text-muted-dark">
                Welcome to my little puzzle corner.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Body Text */}
      <p className="text-base font-normal leading-relaxed pb-3 pt-1 px-4">
        Hello! I&apos;m a lifelong jigsaw puzzle enthusiast. This little corner of the internet is where I share my passion for piecing together beautiful worlds, one puzzle at a time. For me, it&apos;s more than just a hobby; it&apos;s a form of meditation, a way to create order from chaos, and a celebration of art and patience.
      </p>

      {/* How It All Started */}
      <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-2xl">extension</span>
        How It All Started
      </h2>
      <p className="text-base font-normal leading-relaxed pb-3 pt-1 px-4">
        My puzzle journey began on a rainy afternoon at my grandmother&apos;s house. She pulled out a dusty 500-piece landscape, and I was instantly hooked. I love the quiet focus, the satisfying &apos;click&apos; of a perfect fit, and the beautiful image that emerges in the end. This blog is my way of sharing that joy with you, offering tips, reviews, and stories from our wonderful puzzling community.
      </p>

      {/* Image Gallery */}
      <div className="flex flex-col py-4">
        <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em] px-4 pb-4 pt-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-2xl">photo_library</span>
          My Favorite Builds
        </h2>
        <div className="flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-none">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="h-40 w-56 flex-shrink-0 rounded-xl overflow-hidden relative"
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* What to Expect */}
      <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-2xl">visibility</span>
        What to Expect Here
      </h2>
      <p className="text-base font-normal leading-relaxed pb-3 pt-1 px-4">
        On this blog, you&apos;ll find everything from in-depth puzzle reviews and strategy tips to stories about the artists behind the puzzles. My mission is to build a friendly space for us to connect over our shared love for this mindful and beautiful hobby.
      </p>

      {/* Call to Action */}
      <div className="p-4 pt-8">
        <Link
          href="/"
          className="w-full h-12 flex items-center justify-center rounded-lg bg-primary text-[#0d1b14] font-bold text-base transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Explore My Posts
        </Link>
      </div>

      {/* Social Media Links */}
      <div className="flex flex-col items-center gap-4 py-8">
        <p className="text-sm font-medium text-muted-light dark:text-muted-dark">Connect with me</p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="https://instagram.com/thepuzzlepiece"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/20"
          >
            <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 012.792 2.792c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-2.792 2.792c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-2.792-2.792c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 012.792-2.792c.636-.247 1.363-.416 2.427-.465C9.53 2.013 9.884 2 12.315 2zM12 7.043c-2.743 0-4.96 2.217-4.96 4.96s2.217 4.96 4.96 4.96 4.96-2.217 4.96-4.96S14.743 7.043 12 7.043zm0 8.243a3.283 3.283 0 110-6.566 3.283 3.283 0 010 6.566zm6.34-8.82a1.167 1.167 0 11-2.333 0 1.167 1.167 0 012.333 0z"
              />
            </svg>
          </a>
          <a
            href="https://pinterest.com/thepuzzlepiece"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/20"
          >
            <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.073 2.44 7.544 5.918 9.117.06-.39.083-1.045.029-1.531-.059-.283-.37-1.571-.37-1.571s-.096-.192-.096-.479c0-.447.269-.784.606-.784.285 0 .422.213.422.472 0 .286-.182.715-.276 1.114-.08.339.166.618.491.618.587 0 1.033-1.348 1.033-2.968 0-1.401-.98-2.445-2.193-2.445-1.583 0-2.562 1.184-2.562 2.613 0 .337.102.704.229.912.029.048.034.068.025.107-.024.113-.082.327-.11.442-.033.13-.131.169-.258.113-1.022-.442-1.669-1.89-1.669-3.211 0-2.455 1.776-4.529 5.014-4.529 2.613 0 4.416 1.854 4.416 4.145 0 2.684-1.44 4.816-3.394 4.816-.683 0-1.325-.347-1.536-.757 0 0-.323 1.287-.406 1.623-.23.957-.692 1.989-1.026 2.614 1.134.342 2.339.525 3.597.525 5.531 0 10.017-4.486 10.017-10.017S17.548 2 12.017 2z" />
            </svg>
          </a>
          <a
            href="https://twitter.com/thepuzzlepiece"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/20"
          >
            <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.46 6c-.77.35-1.6.58-2.46.67.88-.53 1.56-1.37 1.88-2.38-.83.49-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98-3.54-.18-6.69-1.87-8.8-4.46-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.58-.7-.02-1.37-.21-1.95-.54v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.38-.01-.57.84-.6 1.56-1.36 2.14-2.22z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
