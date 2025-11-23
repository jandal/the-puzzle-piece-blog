import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllSlugs, getPostBySlug, formatDate, getCategoryDisplayName } from '@/lib/posts';
import MarkdownContent from '@/components/MarkdownContent';
import PuzzleReviewCard from '@/components/PuzzleReviewCard';
import TagChip from '@/components/TagChip';
import CategoryChip from '@/components/CategoryChip';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found - The Puzzle Piece',
    };
  }

  return {
    title: post.seo.metaTitle,
    description: post.seo.metaDescription,
    keywords: post.seo.keywords,
    openGraph: {
      title: post.seo.metaTitle,
      description: post.seo.metaDescription,
      type: 'article',
      publishedTime: post.publishedDate,
      modifiedTime: post.updatedDate,
      authors: [post.author.name],
      images: [
        {
          url: post.featuredImage.url,
          alt: post.featuredImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seo.metaTitle,
      description: post.seo.metaDescription,
      images: [post.featuredImage.url],
    },
  };
}

export default function PostPage({ params }: PageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const displayInfo = post.puzzleReview
    ? `${post.puzzleReview.pieceCount} pieces`
    : getCategoryDisplayName(post.category);

  return (
    <article className="p-4">
      {/* Post Header */}
      <div className="mb-4">
        <p className="text-sm font-medium text-muted-light dark:text-muted-dark">
          {displayInfo}
        </p>
        <h1 className="mt-1 text-[32px] font-bold leading-tight tracking-tight text-text-light dark:text-text-dark">
          {post.title}
        </h1>
        <div className="mt-3 flex items-center gap-3">
          <div className="relative h-10 w-10 rounded-full overflow-hidden">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-bold text-text-light dark:text-text-dark">
              {post.author.name}
            </p>
            <p className="text-sm text-muted-light dark:text-muted-dark">
              {formatDate(post.publishedDate)} &bull; {post.readingTime} min read
            </p>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="my-6 w-full overflow-hidden rounded-xl">
        <div className="relative aspect-video w-full">
          <Image
            src={post.featuredImage.url}
            alt={post.featuredImage.alt}
            fill
            className="object-cover"
            priority
          />
        </div>
        {post.featuredImage.caption && (
          <p className="text-sm text-muted-light dark:text-muted-dark text-center mt-2">
            {post.featuredImage.caption}
          </p>
        )}
      </div>

      {/* Category and Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        <CategoryChip category={post.category} />
        {post.tags.slice(0, 5).map((tag) => (
          <TagChip key={tag} tag={tag} />
        ))}
      </div>

      {/* Puzzle Review Card (if applicable) */}
      {post.puzzleReview && <PuzzleReviewCard review={post.puzzleReview} />}

      {/* Post Content */}
      <MarkdownContent content={post.content} />

      {/* Tags Section */}
      <div className="mt-8 pt-6 border-t border-primary/20 dark:border-primary/10">
        <h3 className="text-lg font-bold text-text-light dark:text-text-dark mb-3">
          Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <TagChip key={tag} tag={tag} />
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-8 pt-6 border-t border-primary/20 dark:border-primary/10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Back to all posts
        </Link>
      </div>

      {/* Comments Section (static placeholder) */}
      <section className="mt-8 pt-6 border-t border-primary/20 dark:border-primary/10">
        <h3 className="text-xl font-bold text-text-light dark:text-text-dark">
          Comments
        </h3>
        <p className="mt-4 text-muted-light dark:text-muted-dark">
          Comments are coming soon! In the meantime, feel free to reach out via the{' '}
          <Link href="/contact" className="text-primary hover:underline">
            contact page
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
