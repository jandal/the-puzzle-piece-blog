import { getAllPosts, getAllCategories } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Newsletter from '@/components/Newsletter';
import CategoryChip from '@/components/CategoryChip';

export default function HomePage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  // Split posts: first 2, then newsletter, then rest
  const firstPosts = posts.slice(0, 2);
  const remainingPosts = posts.slice(2);

  return (
    <div>
      {/* Hero Section */}
      <h1 className="text-text-light dark:text-text-dark tracking-light text-[32px] font-bold leading-tight px-4 text-left pb-3 pt-6">
        Putting it all together, one piece at a time.
      </h1>
      <p className="text-muted-light dark:text-muted-dark text-base font-normal leading-normal pb-3 pt-1 px-4">
        Welcome to my personal blog where I share my journey through the world of jigsaw puzzles, one piece at a time.
      </p>

      {/* Categories */}
      <div className="px-4 pb-4 flex flex-wrap gap-2">
        {categories.map((category) => (
          <CategoryChip key={category} category={category} />
        ))}
      </div>

      {/* First Posts */}
      {firstPosts.map((post, index) => (
        <div key={post.slug} className={`p-4 ${index > 0 ? 'pt-0' : ''}`}>
          <PostCard post={post} />
        </div>
      ))}

      {/* Newsletter CTA */}
      <Newsletter />

      {/* Remaining Posts */}
      {remainingPosts.map((post) => (
        <div key={post.slug} className="p-4 pt-0">
          <PostCard post={post} />
        </div>
      ))}

      {/* Stats Section */}
      <div className="p-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-primary/10 rounded-xl p-4">
            <p className="text-2xl font-bold text-primary">{posts.length}</p>
            <p className="text-sm text-muted-light dark:text-muted-dark">Posts</p>
          </div>
          <div className="bg-primary/10 rounded-xl p-4">
            <p className="text-2xl font-bold text-primary">{categories.length}</p>
            <p className="text-sm text-muted-light dark:text-muted-dark">Categories</p>
          </div>
          <div className="bg-primary/10 rounded-xl p-4">
            <p className="text-2xl font-bold text-primary">
              {posts.filter((p) => p.puzzleReview).length}
            </p>
            <p className="text-sm text-muted-light dark:text-muted-dark">Reviews</p>
          </div>
        </div>
      </div>
    </div>
  );
}
