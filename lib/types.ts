export interface Author {
  name: string;
  bio: string;
  avatar: string;
  social?: {
    instagram?: string;
    pinterest?: string;
  };
}

export interface FeaturedImage {
  url: string;
  alt: string;
  caption?: string;
}

export interface PuzzleReview {
  puzzleName: string;
  brand: string;
  artist?: string;
  pieceCount: number;
  actualPieceCount?: number;
  dimensions?: {
    width: number;
    height: number;
    unit: string;
  };
  difficulty: number;
  difficultyNotes?: string;
  completionTime?: {
    hours: number;
    sessions?: number;
    averageSessionLength?: number;
  };
  rating: number;
  pieceQuality?: number;
  imageClarity?: number;
  colorAccuracy?: number;
  fitAndFeel?: number;
  boxAndPackaging?: number;
  valueForMoney?: number;
  purchasePrice?: number;
  currency?: string;
  purchaseLocation?: string;
  puzzleType?: string;
  finish?: string;
  specialFeatures?: string[];
  pros?: string[];
  cons?: string[];
  wouldRecommend?: boolean;
  recommendedFor?: string[];
  similarPuzzles?: string[];
}

export interface SEO {
  metaTitle: string;
  metaDescription: string;
  keywords?: string[];
  canonicalUrl?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage: FeaturedImage;
  publishedDate: string;
  updatedDate?: string;
  author: Author;
  readingTime: number;
  category: string;
  tags: string[];
  puzzleReview?: PuzzleReview | null;
  seo: SEO;
  engagement?: {
    comments?: number;
    likes?: number;
    shares?: number;
  };
}
