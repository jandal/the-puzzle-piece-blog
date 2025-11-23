import { getAllPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Newsletter from '@/components/Newsletter';

export default function HomePage() {
  const posts = getAllPosts();

  // Split posts: first 2, then newsletter, then rest
  const firstPosts = posts.slice(0, 2);
  const remainingPosts = posts.slice(2);

  return (
    <main className="flex-grow">
      {/* HeadlineText */}
      <h1 className="text-text-light dark:text-text-dark tracking-light text-[32px] font-bold leading-tight px-4 text-left pb-3 pt-6">
        Putting it all together, one piece at a time.
      </h1>
      {/* BodyText */}
      <p className="text-muted-light dark:text-muted-dark text-base font-normal leading-normal pb-3 pt-1 px-4">
        Welcome to my personal blog where I share my journey through the world of jigsaw puzzles, one piece at a time.
      </p>

      {/* First Posts */}
      {firstPosts.map((post, index) => (
        <PostCard key={post.slug} post={post} isFirst={index === 0} />
      ))}

      {/* Newsletter CTA */}
      <Newsletter />

      {/* Remaining Posts */}
      {remainingPosts.map((post) => (
        <PostCard key={post.slug} post={post} isFirst={false} />
      ))}

      {/* Load More Button */}
      <div className="p-4 pt-2">
        <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-primary/20 dark:bg-primary/10 text-text-light dark:text-text-dark text-base font-bold leading-normal hover:bg-primary/30 dark:hover:bg-primary/20 transition-colors">
          <span className="truncate">Load More Posts</span>
        </button>
      </div>
    </main>
  );
}
