import type { APIGatewayProxyResult } from "aws-lambda";
import { getAllCoffees } from "../services/coffeeService";

export const handler = async (): Promise<APIGatewayProxyResult> => {
    try {
        const coffees = await getAllCoffees();

        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(coffees)
        };
    } catch (error) {
        console.error("Error retrieving coffees:", error);

        return {
            statusCode: 500,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: "Failed to retrieve coffees"
            })
        };
    }
};