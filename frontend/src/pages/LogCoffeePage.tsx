import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import {
    Container,
    Paper,
    Typography,
    TextField,
    MenuItem,
    Rating,
    Button,
    Stack,
    Alert,
    CircularProgress
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { getCoffees } from "../services/coffeeService";
import { createReview } from "../services/reviewService";

import type { Coffee } from "../types/Coffee";

const brewMethods = [
    "Drip",
    "Pour Over",
    "French Press",
    "Espresso",
    "AeroPress",
    "Cold Brew",
    "Other"
];

export default function LogCoffeePage() {
    const navigate = useNavigate();

    const [coffees, setCoffees] = useState<Coffee[]>([]);
    const [coffeeId, setCoffeeId] = useState("");
    const [rating, setRating] = useState(0);
    const [brewMethod, setBrewMethod] = useState("");
    const [tastingNotes, setTastingNotes] = useState("");
    const [demoToken, setDemoToken] = useState("");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const securePage =
        window.location.protocol === "https:" ||
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1";

    useEffect(() => {
        const controller = new AbortController();

        getCoffees(controller.signal)
            .then(setCoffees)
            .catch(() => {
                if (!controller.signal.aborted) {
                    setError("Unable to load coffees.");
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, []);

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();
        setError("");

        if (!securePage) {
            setError("Use HTTPS or localhost to submit reviews.");
            return;
        }

        if (
            !coffeeId ||
            !rating ||
            !brewMethod ||
            !tastingNotes.trim() ||
            !demoToken.trim()
        ) {
            setError("Please complete all fields.");
            return;
        }

        setSubmitting(true);

        try {
            await createReview(
                {
                    coffeeId,
                    rating,
                    brewMethod,
                    tastingNotes: tastingNotes.trim()
                },
                demoToken.trim()
            );

            setDemoToken("");
            navigate("/");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to submit review."
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Container maxWidth="sm" sx={{ py: 5 }}>
            <Typography variant="h4" gutterBottom>
                Log a Coffee
            </Typography>

            <Typography
                color="text.secondary"
                sx={{ mb: 3 }}
            >
                Share your latest coffee experience.
            </Typography>

            {loading ? (
                <CircularProgress />
            ) : (
                <Paper
                    component="form"
                    onSubmit={handleSubmit}
                    variant="outlined"
                    sx={{ p: 3 }}
                >
                    <Stack spacing={3}>
                        {error && (
                            <Alert severity="error">
                                {error}
                            </Alert>
                        )}

                        <TextField
                            select
                            required
                            fullWidth
                            label="Coffee"
                            value={coffeeId}
                            onChange={(e) =>
                                setCoffeeId(e.target.value)
                            }
                        >
                            {coffees.map((coffee) => (
                                <MenuItem
                                    key={coffee.coffeeId}
                                    value={coffee.coffeeId}
                                >
                                    {coffee.name}
                                </MenuItem>
                            ))}
                        </TextField>

                        <div>
                            <Typography gutterBottom>
                                Your Rating
                            </Typography>

                            <Rating
                                value={rating}
                                size="large"
                                onChange={(_, value) =>
                                    setRating(value ?? 0)
                                }
                            />
                        </div>

                        <TextField
                            select
                            required
                            fullWidth
                            label="Brewing Method"
                            value={brewMethod}
                            onChange={(e) =>
                                setBrewMethod(e.target.value)
                            }
                        >
                            {brewMethods.map((method) => (
                                <MenuItem
                                    key={method}
                                    value={method}
                                >
                                    {method}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            required
                            multiline
                            rows={4}
                            label="Tasting Notes"
                            value={tastingNotes}
                            onChange={(e) =>
                                setTastingNotes(e.target.value)
                            }
                            helperText={
                                `${tastingNotes.length}/1000`
                            }
                            slotProps={{
                                htmlInput: { maxLength: 1000 }
                            }}
                        />

                        {!securePage && (
                            <Alert severity="warning">
                                Review submission requires HTTPS
                                or localhost.
                            </Alert>
                        )}

                        <TextField
                            required
                            type="password"
                            label="Demo Access Token"
                            value={demoToken}
                            disabled={!securePage}
                            autoComplete="off"
                            onChange={(e) =>
                                setDemoToken(e.target.value)
                            }
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            size="large"
                            disabled={submitting || !securePage}
                        >
                            {submitting
                                ? "Publishing..."
                                : "Publish Review"}
                        </Button>
                    </Stack>
                </Paper>
            )}
        </Container>
    );
}