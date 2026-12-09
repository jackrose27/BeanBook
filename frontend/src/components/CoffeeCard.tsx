import {
    Card,
    CardContent,
    Typography,
    Chip,
    Stack,
    Box
} from "@mui/material";
import CoffeeIcon from "@mui/icons-material/Coffee";
import type { Coffee } from "../types/Coffee";

interface CoffeeCardProps {
    coffee: Coffee;
}

export default function CoffeeCard({
    coffee
}: CoffeeCardProps) {
    return (
        <Card
            variant="outlined"
            sx={{ height: "100%" }}
        >
            <Box
                sx={{
                    height: 140,
                    bgcolor: "#EDE3D7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                }}
            >
                <CoffeeIcon
                    sx={{
                        fontSize: 64,
                        color: "primary.main"
                    }}
                />
            </Box>

            <CardContent>
                <Typography variant="h6">
                    {coffee.name}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    gutterBottom
                >
                    {coffee.roaster}
                </Typography>

                <Stack
                    direction="row"
                    spacing={1}
                    sx={{ my: 2 }}
                >
                    <Chip
                        label={coffee.roastLevel + " Roast"}
                        size="small"
                        color="primary"
                        variant="outlined"
                    />

                    <Chip
                        label={coffee.origin}
                        size="small"
                    />
                </Stack>

                <Typography variant="body2">
                    {coffee.description}
                </Typography>
            </CardContent>
        </Card>
    );
}