import {
    Card,
    CardContent,
    Typography,
    Rating,
    Chip,
    Stack,
    Avatar,
    Divider
} from "@mui/material";

import type { Review } from "../types/Review";
import type { Coffee } from "../types/Coffee";

interface ReviewCardProps {
    review: Review;
    coffee?: Coffee;
}

export default function ReviewCard({
    review,
    coffee
}: ReviewCardProps) {
    return (
        <Card variant="outlined">
            <CardContent>
                <Stack
                    direction="row"
                    spacing={2}
                    sx={{ alignItems: "center" }}
                >
                    <Avatar sx={{ bgcolor: "primary.main" }}>
                        C
                    </Avatar>

                    <div>
                        <Typography sx={{ fontWeight: 600 }}>
                            {review.userId === "user-001"
                                ? "coffeeenthusiast"
                                : review.userId}
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            {new Date(
                                review.createdAt
                            ).toLocaleDateString()}
                        </Typography>
                    </div>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Typography variant="h6">
                    {coffee?.name ?? "Unknown Coffee"}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    {coffee?.roaster}
                </Typography>

                <Rating
                    value={review.rating}
                    readOnly
                    sx={{ my: 1 }}
                />

                <Typography sx={{ mb: 2 }}>
                    {review.tastingNotes}
                </Typography>

                <Chip
                    label={review.brewMethod}
                    color="success"
                    variant="outlined"
                    size="small"
                />
            </CardContent>
        </Card>
    );
}
