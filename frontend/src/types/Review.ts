export interface Review {
    reviewId: string;
    userId: string;
    coffeeId: string;
    rating: number;
    tastingNotes: string;
    brewMethod: string;
    createdAt: string;
}

export interface CreateReviewRequest {
    coffeeId: string;
    rating: number;
    tastingNotes: string;
    brewMethod: string;
}