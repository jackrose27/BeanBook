import type { APIGatewayProxyResult } from "aws-lambda";
import { getAllReviews } from "../services/reviewService";
import { httpResponse } from "../services/httpResponse";

export const handler = async (): Promise<APIGatewayProxyResult> => {
    try {
        const reviews = await getAllReviews();

        return httpResponse(200, reviews);
    } catch (error) {
        console.error("Error retrieving reviews:", error);

        return httpResponse(500, {
            message: "Failed to retrieve reviews"
        });
    }
};