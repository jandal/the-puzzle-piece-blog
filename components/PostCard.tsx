import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/lib/types';
import { formatDate, getCategoryDisplayName } from '@/lib/posts';

interface PostCardProps {
  post: BlogPost;
}

export default function PostCard({ post }: PostCardProps) {
  const displayInfo = post.puzzleReview
    ? `${post.puzzleReview.pieceCount} pieces`
    : getCategoryDisplayName(post.category);

  return (
    <Link href={`/posts/${post.slug}`} className="block">
      <article className="flex flex-col items-stretch justify-start rounded-xl overflow-hidden bg-white dark:bg-background-dark/50 shadow-sm shadow-primary/10 hover:shadow-md hover:shadow-primary/20 transition-shadow">
        <div className="relative w-full aspect-video">
          <Image
            src={post.featuredImage.url}
            alt={post.featuredImage.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-1 p-4">
          <p className="text-muted-light dark:text-muted-dark text-sm font-medium leading-normal">
            {formatDate(post.publishedDate)} &bull; {displayInfo}
          </p>
          <h3 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em] py-1">
            {post.title}
          </h3>
          <p className="text-muted-light dark:text-muted-dark text-base font-normal leading-normal line-clamp-2">
            {post.excerpt}
          </p>
        </div>
      </article>
    </Link>
  );
}
