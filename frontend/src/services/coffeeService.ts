import type { Coffee } from "../types/Coffee";

const API_URL = import.meta.env.VITE_API_URL;

export async function getCoffees(
    signal?: AbortSignal
): Promise<Coffee[]> {
    const response = await fetch(`${API_URL}/coffees`, {
        signal
    });

    if (!response.ok) {
        throw new Error(
            `Failed to retrieve coffees: ${response.status}`
        );
    }

    return await response.json();
}