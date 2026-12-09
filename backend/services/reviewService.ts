import {
    GetCommand,
    PutCommand,
    paginateScan
} from "@aws-sdk/lib-dynamodb";

import { randomUUID } from "node:crypto";
import { docClient } from "./dynamodb";

import type {
    Review,
    CreateReviewRequest
} from "../types/Review";

const REVIEWS_TABLE =
    process.env.REVIEWS_TABLE || "BeanBook-Reviews";

const COFFEES_TABLE =
    process.env.COFFEES_TABLE || "BeanBook-Coffees";

export async function getAllReviews(): Promise<Review[]> {
    const reviews: Review[] = [];

    const paginator = paginateScan(
        { client: docClient },
        { TableName: REVIEWS_TABLE }
    );

    for await (const page of paginator) {
        reviews.push(...((page.Items ?? []) as Review[]));
    }

    return reviews.sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
    );
}

export async function coffeeExists(
    coffeeId: string
): Promise<boolean> {
    const response = await docClient.send(
        new GetCommand({
            TableName: COFFEES_TABLE,
            Key: { coffeeId }
        })
    );

    return response.Item !== undefined;
}

export async function createReview(
    request: CreateReviewRequest,
    userId: string
): Promise<Review> {
    const review: Review = {
        ...request,
        reviewId: randomUUID(),
        userId,
        createdAt: new Date().toISOString()
    };

    await docClient.send(
        new PutCommand({
            TableName: REVIEWS_TABLE,
            Item: review,
            ConditionExpression:
                "attribute_not_exists(reviewId)"
        })
    );

    return review;
}