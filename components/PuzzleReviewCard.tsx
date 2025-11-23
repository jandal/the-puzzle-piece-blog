import { PuzzleReview } from '@/lib/types';

interface PuzzleReviewCardProps {
  review: PuzzleReview;
}

function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(max)].map((_, i) => (
        <span
          key={i}
          className={`material-symbols-outlined text-lg ${
            i < Math.floor(rating)
              ? 'text-primary'
              : i < rating
              ? 'text-primary/50'
              : 'text-muted-light/30 dark:text-muted-dark/30'
          }`}
          style={{
            fontVariationSettings: i < rating ? "'FILL' 1" : "'FILL' 0",
          }}
        >
          star
        </span>
      ))}
      <span className="ml-1 text-sm text-muted-light dark:text-muted-dark">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export default function PuzzleReviewCard({ review }: PuzzleReviewCardProps) {
  return (
    <div className="bg-white dark:bg-background-dark/50 rounded-xl p-6 shadow-sm shadow-primary/10 mb-6">
      <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">extension</span>
        Puzzle Details
      </h3>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-muted-light dark:text-muted-dark">Brand</p>
          <p className="font-medium text-text-light dark:text-text-dark">{review.brand}</p>
        </div>
        <div>
          <p className="text-sm text-muted-light dark:text-muted-dark">Pieces</p>
          <p className="font-medium text-text-light dark:text-text-dark">{review.pieceCount}</p>
        </div>
        {review.dimensions && (
          <div>
            <p className="text-sm text-muted-light dark:text-muted-dark">Dimensions</p>
            <p className="font-medium text-text-light dark:text-text-dark">
              {review.dimensions.width} x {review.dimensions.height} {review.dimensions.unit}
            </p>
          </div>
        )}
        {review.completionTime && (
          <div>
            <p className="text-sm text-muted-light dark:text-muted-dark">Completion Time</p>
            <p className="font-medium text-text-light dark:text-text-dark">
              {review.completionTime.hours} hours
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-primary/10 pt-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm text-muted-light dark:text-muted-dark">Overall Rating</p>
          <StarRating rating={review.rating} />
        </div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm text-muted-light dark:text-muted-dark">Difficulty</p>
          <StarRating rating={review.difficulty} />
        </div>
        {review.pieceQuality && (
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-light dark:text-muted-dark">Piece Quality</p>
            <StarRating rating={review.pieceQuality} />
          </div>
        )}
      </div>

      {review.pros && review.pros.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-muted-light dark:text-muted-dark mb-2">Pros</p>
          <ul className="space-y-1">
            {review.pros.map((pro, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-light dark:text-text-dark">
                <span className="material-symbols-outlined text-primary text-base">check_circle</span>
                {pro}
              </li>
            ))}
          </ul>
        </div>
      )}

      {review.cons && review.cons.length > 0 && (
        <div>
          <p className="text-sm font-medium text-muted-light dark:text-muted-dark mb-2">Cons</p>
          <ul className="space-y-1">
            {review.cons.map((con, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-light dark:text-text-dark">
                <span className="material-symbols-outlined text-red-400 text-base">cancel</span>
                {con}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
