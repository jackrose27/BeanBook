import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import { docClient } from "./dynamodb";
import type { Coffee } from "../types/Coffee";

const TABLE_NAME = process.env.COFFEES_TABLE || "BeanBook-Coffees";

export async function getAllCoffees(): Promise<Coffee[]> {
    const command = new ScanCommand({
        TableName: TABLE_NAME
    });

    const response = await docClient.send(command);

    return (response.Items ?? []) as Coffee[];
}