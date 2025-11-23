import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllTags, getPostsByTag, slugify } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import TagChip from '@/components/TagChip';

interface PageProps {
  params: { tag: string };
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({
    tag: slugify(tag),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const tags = getAllTags();
  const matchedTag = tags.find((t) => slugify(t) === params.tag);

  if (!matchedTag) {
    return {
      title: 'Tag Not Found - The Puzzle Piece',
    };
  }

  const posts = getPostsByTag(matchedTag);

  return {
    title: `Posts tagged "${matchedTag}" - The Puzzle Piece`,
    description: `Browse ${posts.length} posts tagged with "${matchedTag}". Discover puzzle content and tips.`,
    openGraph: {
      title: `Posts tagged "${matchedTag}" - The Puzzle Piece`,
      description: `Browse ${posts.length} posts tagged with "${matchedTag}".`,
      type: 'website',
    },
  };
}

export default function TagPage({ params }: PageProps) {
  const tags = getAllTags();
  const matchedTag = tags.find((t) => slugify(t) === params.tag);

  if (!matchedTag) {
    notFound();
  }

  const posts = getPostsByTag(matchedTag);
  const popularTags = tags.slice(0, 10);

  return (
    <div>
      {/* Header */}
      <div className="p-4">
        <nav className="flex items-center gap-2 text-sm text-muted-light dark:text-muted-dark mb-4">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span className="material-symbols-outlined text-base">chevron_right</span>
          <span>Tags</span>
          <span className="material-symbols-outlined text-base">chevron_right</span>
          <span className="text-text-light dark:text-text-dark">{matchedTag}</span>
        </nav>

        <h1 className="text-[32px] font-bold leading-tight tracking-tight text-text-light dark:text-text-dark flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">sell</span>
          {matchedTag}
        </h1>
        <p className="mt-2 text-muted-light dark:text-muted-dark">
          {posts.length} post{posts.length !== 1 ? 's' : ''} with this tag
        </p>
      </div>

      {/* Popular Tags */}
      <div className="px-4 pb-4">
        <p className="text-sm font-medium text-muted-light dark:text-muted-dark mb-2">
          Popular Tags
        </p>
        <div className="flex flex-wrap gap-2">
          {popularTags.map((tag) => (
            <TagChip key={tag} tag={tag} isActive={tag === matchedTag} />
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post.slug} className="p-4 pt-0">
            <PostCard post={post} />
          </div>
        ))
      ) : (
        <div className="p-4 text-center">
          <p className="text-muted-light dark:text-muted-dark">
            No posts with this tag yet.
          </p>
        </div>
      )}

      {/* Back Link */}
      <div className="p-4 pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Back to all posts
        </Link>
      </div>
    </div>
  );
}
