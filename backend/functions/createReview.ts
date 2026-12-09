import type {
    APIGatewayProxyEvent,
    APIGatewayProxyResult
} from "aws-lambda";

import {
    createReview,
    coffeeExists
} from "../services/reviewService";

import { httpResponse } from "../services/httpResponse";

export const handler = async (
    event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
    try {
        const expectedToken = process.env.DEMO_TOKEN;

        const suppliedToken = Object.entries(event.headers ?? {})
            .find(([key]) =>
                key.toLowerCase() === "x-demo-token"
            )?.[1];

        if (!expectedToken || suppliedToken !== expectedToken) {
            return httpResponse(403, {
                message: "Invalid demo access token"
            });
        }

        if (!event.body) {
            return httpResponse(400, {
                message: "Request body is required"
            });
        }

        let body;

        try {
            const rawBody = event.isBase64Encoded
                ? Buffer.from(event.body, "base64").toString("utf8")
                : event.body;

            body = JSON.parse(rawBody);
        } catch {
            return httpResponse(400, {
                message: "Invalid JSON"
            });
        }

        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return httpResponse(400, {
                message: "Invalid request body"
            });
        }

        const {
            coffeeId,
            rating,
            tastingNotes,
            brewMethod
        } = body;

        if (
            typeof coffeeId !== "string" ||
            !coffeeId.trim()
        ) {
            return httpResponse(400, {
                message: "Coffee ID is required"
            });
        }

        if (
            typeof rating !== "number" ||
            !Number.isInteger(rating) ||
            rating < 1 ||
            rating > 5
        ) {
            return httpResponse(400, {
                message: "Rating must be an integer between 1 and 5"
            });
        }

        if (
            typeof tastingNotes !== "string" ||
            !tastingNotes.trim() ||
            tastingNotes.length > 1000
        ) {
            return httpResponse(400, {
                message: "Tasting notes must contain 1-1000 characters"
            });
        }

        if (
            typeof brewMethod !== "string" ||
            !brewMethod.trim() ||
            brewMethod.length > 100
        ) {
            return httpResponse(400, {
                message: "A valid brewing method is required"
            });
        }

        if (!(await coffeeExists(coffeeId))) {
            return httpResponse(404, {
                message: "Coffee not found"
            });
        }

        const review = await createReview(
            {
                coffeeId,
                rating,
                tastingNotes: tastingNotes.trim(),
                brewMethod: brewMethod.trim()
            },
            "user-001"
        );

        return httpResponse(201, review);

    } catch (error) {
        console.error("Error creating review:", error);

        return httpResponse(500, {
            message: "Failed to create review"
        });
    }
};