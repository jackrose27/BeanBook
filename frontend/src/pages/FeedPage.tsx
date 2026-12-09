import { useEffect, useState } from "react";
import {
    Container,
    Typography,
    Stack,
    CircularProgress,
    Alert,
    Button,
    Box
} from "@mui/material";

import { Link } from "react-router-dom";
import ReviewCard from "../components/ReviewCard";
import { getReviews } from "../services/reviewService";
import { getCoffees } from "../services/coffeeService";

import type { Review } from "../types/Review";
import type { Coffee } from "../types/Coffee";

export default function FeedPage() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [coffees, setCoffees] = useState<Coffee[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadData() {
            try {
                const [reviewData, coffeeData] =
                    await Promise.all([
                        getReviews(),
                        getCoffees()
                    ]);

                if (active) {
                    setReviews(reviewData);
                    setCoffees(coffeeData);
                }
            } catch {
                if (active) {
                    setError("Unable to load community feed.");
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        loadData();

        return () => {
            active = false;
        };
    }, []);

    return (
        <Container maxWidth="md" sx={{ py: 5 }}>
            <Stack
                direction="row"
                sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3
                }}
            >
                <Box>
                    <Typography variant="h4">
                        Community Feed
                    </Typography>

                    <Typography color="text.secondary">
                        See what everyone is brewing.
                    </Typography>
                </Box>

                <Button
                    component={Link}
                    to="/log"
                    variant="contained"
                >
                    Log Coffee
                </Button>
            </Stack>

            {loading && <CircularProgress />}

            {error && (
                <Alert severity="error">{error}</Alert>
            )}

            {!loading && !error && reviews.length === 0 && (
                <Alert severity="info">
                    Be the first to review a coffee!
                </Alert>
            )}

            {!loading && !error && (
                <Stack spacing={3}>
                    {reviews.map((review) => (
                        <ReviewCard
                            key={review.reviewId}
                            review={review}
                            coffee={coffees.find(
                                (coffee) =>
                                    coffee.coffeeId ===
                                    review.coffeeId
                            )}
                        />
                    ))}
                </Stack>
            )}
        </Container>
    );
}
