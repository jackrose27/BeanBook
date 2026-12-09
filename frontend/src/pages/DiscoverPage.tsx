import { useEffect, useState } from "react";
import {
    Alert,
    Box,
    CircularProgress,
    Container,
    Typography
} from "@mui/material";

import CoffeeCard from "../components/CoffeeCard";
import { getCoffees } from "../services/coffeeService";
import type { Coffee } from "../types/Coffee";

export default function DiscoverPage() {
    const [coffees, setCoffees] = useState<Coffee[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadCoffees() {
            try {
                const data = await getCoffees(controller.signal);
                setCoffees(data);
            } catch (err) {
                if (!controller.signal.aborted) {
                    console.error(err);
                    setError("Unable to load coffees.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadCoffees();

        return () => controller.abort();
    }, []);

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <Typography variant="h4" gutterBottom>
                Discover Coffee
            </Typography>

            <Typography
                color="text.secondary"
                sx={{ mb: 4 }}
            >
                Explore new coffees and find your next favorite.
            </Typography>

            {loading && (
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        py: 8
                    }}
                >
                    <CircularProgress />
                </Box>
            )}

            {error && (
                <Alert severity="error">
                    {error}
                </Alert>
            )}

            {!loading && !error && coffees.length === 0 && (
                <Alert severity="info">
                    No coffees have been added yet.
                </Alert>
            )}

            {!loading && !error && (
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(2, 1fr)",
                            md: "repeat(3, 1fr)"
                        },
                        gap: 3
                    }}
                >
                    {coffees.map((coffee) => (
                        <CoffeeCard
                            key={coffee.coffeeId}
                            coffee={coffee}
                        />
                    ))}
                </Box>
            )}
        </Container>
    );
}