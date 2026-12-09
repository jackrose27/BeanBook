import type { APIGatewayProxyResult } from "aws-lambda";

export function httpResponse(
    statusCode: number,
    data: unknown
): APIGatewayProxyResult {
    return {
        statusCode,
        headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers":
                "Content-Type,X-Demo-Token",
            "Access-Control-Allow-Methods":
                "GET,POST,OPTIONS"
        },
        body: JSON.stringify(data)
    };
}