import type { ProductReview } from "../types/store";

// by product id
export const reviewsByProductId: Record<string, ProductReview[]> = {
  "p-001": [
    {
      id: "r-1",
      author: "Alex M.",
      rating: 5,
      date: "2026-01-12",
      title: "Daily driver",
      text: "Smooth crema and real chocolate depth. Our office orders this every month."
    },
    {
      id: "r-2",
      author: "Ioana P.",
      rating: 5,
      date: "2025-12-03",
      text: "Balanced and forgiving in the espresso machine. Great value."
    },
    {
      id: "r-3",
      author: "Chris T.",
      rating: 4,
      date: "2025-11-20",
      text: "Very consistent bag to bag. A touch darker than I expected but delicious."
    }
  ],
  "p-002": [
    {
      id: "r-4",
      author: "Maria D.",
      rating: 5,
      date: "2026-02-01",
      title: "Bright and sweet",
      text: "Citrus comes through clearly in V60. Lovely as espresso too."
    },
    {
      id: "r-5",
      author: "Andrei V.",
      rating: 5,
      date: "2026-01-08",
      text: "One of the best Colombians I have tried this year."
    }
  ],
  "p-007": [
    {
      id: "r-6",
      author: "Elena R.",
      rating: 4,
      date: "2026-01-15",
      text: "Solid mug for camping—lightweight and the print still looks new after weeks."
    }
  ]
};

export const getReviewsForProduct = (productId: string): ProductReview[] =>
  reviewsByProductId[productId] ?? [];
