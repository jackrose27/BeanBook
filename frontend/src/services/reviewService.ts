import type {
    Review,
    CreateReviewRequest
} from "../types/Review";

const API_URL = import.meta.env.VITE_API_URL;

export async function getReviews(): Promise<Review[]> {
    const response = await fetch(`${API_URL}/reviews`);

    if (!response.ok) {
        throw new Error("Failed to retrieve reviews");
    }

    return await response.json();
}

export async function createReview(
    review: CreateReviewRequest,
    demoToken: string
): Promise<Review> {
    const response = await fetch(`${API_URL}/reviews`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Demo-Token": demoToken
        },
        body: JSON.stringify(review)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Failed to create review"
        );
    }

    return data;
}