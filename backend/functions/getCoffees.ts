import type { APIGatewayProxyResult } from "aws-lambda";
import { getAllCoffees } from "../services/coffeeService";

const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET,OPTIONS"
};

export const handler = async (): Promise<APIGatewayProxyResult> => {
    try {
        const coffees = await getAllCoffees();

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify(coffees)
        };
    } catch (error) {
        console.error("Error retrieving coffees:", error);

        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({
                message: "Failed to retrieve coffees"
            })
        };
    }
};