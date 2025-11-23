import { Metadata } from 'next';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact Me - The Puzzle Piece',
  description: 'Have a question or want to share your puzzle experiences? Get in touch with me!',
  openGraph: {
    title: 'Contact Me - The Puzzle Piece',
    description: 'Have a question or want to share your puzzle experiences? Get in touch!',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col px-4">
      {/* Introduction Text */}
      <p className="text-base font-normal leading-relaxed pt-4 pb-6 text-muted-light dark:text-muted-dark">
        Have a question, want to share your own puzzle experiences, or inquire about a collaboration? I&apos;d love to hear from you!
      </p>

      {/* Contact Form */}
      <ContactForm />

      {/* Social Media Section */}
      <div className="mt-12 text-center">
        <h2 className="text-base font-medium text-muted-light dark:text-muted-dark">
          Connect on Social Media
        </h2>
        <div className="flex justify-center items-center gap-6 mt-4">
          <a
            href="https://instagram.com/thepuzzlepiece"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center size-12 rounded-full border border-border-light dark:border-border-dark hover:bg-primary/20 dark:hover:bg-primary/20 transition-colors"
            aria-label="Instagram Profile"
          >
            <svg aria-hidden="true" className="h-6 w-6 text-text-light dark:text-text-dark" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 012.792 2.792c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-2.792 2.792c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-2.792-2.792c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 012.792-2.792c.636-.247 1.363-.416 2.427-.465C9.53 2.013 9.884 2 12.315 2zM12 7.043c-2.743 0-4.96 2.217-4.96 4.96s2.217 4.96 4.96 4.96 4.96-2.217 4.96-4.96S14.743 7.043 12 7.043zm0 8.243a3.283 3.283 0 110-6.566 3.283 3.283 0 010 6.566zm6.34-8.82a1.167 1.167 0 11-2.333 0 1.167 1.167 0 012.333 0z"
              />
            </svg>
          </a>
          <a
            href="https://facebook.com/thepuzzlepiece"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center size-12 rounded-full border border-border-light dark:border-border-dark hover:bg-primary/20 dark:hover:bg-primary/20 transition-colors"
            aria-label="Facebook Profile"
          >
            <svg aria-hidden="true" className="h-6 w-6 text-text-light dark:text-text-dark" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
              />
            </svg>
          </a>
          <a
            href="https://pinterest.com/thepuzzlepiece"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center size-12 rounded-full border border-border-light dark:border-border-dark hover:bg-primary/20 dark:hover:bg-primary/20 transition-colors"
            aria-label="Pinterest Profile"
          >
            <svg aria-hidden="true" className="h-6 w-6 text-text-light dark:text-text-dark" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.073 2.44 7.544 5.918 9.117.06-.39.083-1.045.029-1.531-.059-.283-.37-1.571-.37-1.571s-.096-.192-.096-.479c0-.447.269-.784.606-.784.285 0 .422.213.422.472 0 .286-.182.715-.276 1.114-.08.339.166.618.491.618.587 0 1.033-1.348 1.033-2.968 0-1.401-.98-2.445-2.193-2.445-1.583 0-2.562 1.184-2.562 2.613 0 .337.102.704.229.912.029.048.034.068.025.107-.024.113-.082.327-.11.442-.033.13-.131.169-.258.113-1.022-.442-1.669-1.89-1.669-3.211 0-2.455 1.776-4.529 5.014-4.529 2.613 0 4.416 1.854 4.416 4.145 0 2.684-1.44 4.816-3.394 4.816-.683 0-1.325-.347-1.536-.757 0 0-.323 1.287-.406 1.623-.23.957-.692 1.989-1.026 2.614 1.134.342 2.339.525 3.597.525 5.531 0 10.017-4.486 10.017-10.017S17.548 2 12.017 2z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="py-12 text-center text-sm text-muted-light dark:text-muted-dark">
        <p>&copy; {new Date().getFullYear()} The Puzzle Piece. All rights reserved.</p>
      </div>
    </div>
  );
}
