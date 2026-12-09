import {
    AppBar,
    Toolbar,
    Typography,
    CssBaseline,
    Button,
    Box
} from "@mui/material";

import { ThemeProvider } from "@mui/material/styles";
import CoffeeIcon from "@mui/icons-material/Coffee";

import {
    HashRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

import DiscoverPage from "./pages/DiscoverPage";
import FeedPage from "./pages/FeedPage";
import LogCoffeePage from "./pages/LogCoffeePage";

import { theme } from "./theme";

export default function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />

            <HashRouter>
                <AppBar position="static" elevation={0}>
                    <Toolbar sx={{ flexWrap: "wrap" }}>
                        <CoffeeIcon sx={{ mr: 1.5 }} />

                        <Typography
                            variant="h6"
                            component={Link}
                            to="/"
                            sx={{
                                color: "inherit",
                                textDecoration: "none"
                            }}
                        >
                            BeanBook
                        </Typography>

                        <Box sx={{ flexGrow: 1 }} />

                        <Button
                            color="inherit"
                            component={Link}
                            to="/"
                        >
                            Feed
                        </Button>

                        <Button
                            color="inherit"
                            component={Link}
                            to="/discover"
                        >
                            Discover
                        </Button>

                        <Button
                            color="inherit"
                            component={Link}
                            to="/log"
                        >
                            Log Coffee
                        </Button>
                    </Toolbar>
                </AppBar>

                <Routes>
                    <Route
                        path="/"
                        element={<FeedPage />}
                    />

                    <Route
                        path="/discover"
                        element={<DiscoverPage />}
                    />

                    <Route
                        path="/log"
                        element={<LogCoffeePage />}
                    />
                </Routes>
            </HashRouter>
        </ThemeProvider>
    );
}