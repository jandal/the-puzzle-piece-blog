import Link from 'next/link';
import { getCategoryDisplayName, slugify } from '@/lib/posts';

interface CategoryChipProps {
  category: string;
  isActive?: boolean;
}

export default function CategoryChip({ category, isActive = false }: CategoryChipProps) {
  return (
    <Link
      href={`/category/${slugify(category)}`}
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-colors ${
        isActive
          ? 'bg-primary text-[#0d1b14]'
          : 'bg-primary/10 text-text-light dark:text-text-dark hover:bg-primary/20'
      }`}
    >
      {getCategoryDisplayName(category)}
    </Link>
  );
}
