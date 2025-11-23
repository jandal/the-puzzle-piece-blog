import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getAllCategories,
  getPostsByCategory,
  getCategoryDisplayName,
  slugify,
} from '@/lib/posts';
import PostCard from '@/components/PostCard';
import CategoryChip from '@/components/CategoryChip';

interface PageProps {
  params: { category: string };
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    category: slugify(category),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const categories = getAllCategories();
  const matchedCategory = categories.find(
    (cat) => slugify(cat) === params.category
  );

  if (!matchedCategory) {
    return {
      title: 'Category Not Found - The Puzzle Piece',
    };
  }

  const displayName = getCategoryDisplayName(matchedCategory);
  const posts = getPostsByCategory(matchedCategory);

  return {
    title: `${displayName} - The Puzzle Piece`,
    description: `Browse ${posts.length} posts in the ${displayName} category. Discover puzzle ${displayName.toLowerCase()} and tips.`,
    openGraph: {
      title: `${displayName} - The Puzzle Piece`,
      description: `Browse ${posts.length} posts in the ${displayName} category.`,
      type: 'website',
    },
  };
}

export default function CategoryPage({ params }: PageProps) {
  const categories = getAllCategories();
  const matchedCategory = categories.find(
    (cat) => slugify(cat) === params.category
  );

  if (!matchedCategory) {
    notFound();
  }

  const posts = getPostsByCategory(matchedCategory);
  const displayName = getCategoryDisplayName(matchedCategory);

  return (
    <div>
      {/* Header */}
      <div className="p-4">
        <nav className="flex items-center gap-2 text-sm text-muted-light dark:text-muted-dark mb-4">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span className="material-symbols-outlined text-base">chevron_right</span>
          <span>Categories</span>
          <span className="material-symbols-outlined text-base">chevron_right</span>
          <span className="text-text-light dark:text-text-dark">{displayName}</span>
        </nav>

        <h1 className="text-[32px] font-bold leading-tight tracking-tight text-text-light dark:text-text-dark">
          {displayName}
        </h1>
        <p className="mt-2 text-muted-light dark:text-muted-dark">
          {posts.length} post{posts.length !== 1 ? 's' : ''} in this category
        </p>
      </div>

      {/* Other Categories */}
      <div className="px-4 pb-4 flex flex-wrap gap-2">
        {categories.map((category) => (
          <CategoryChip
            key={category}
            category={category}
            isActive={category === matchedCategory}
          />
        ))}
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
            No posts in this category yet.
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
