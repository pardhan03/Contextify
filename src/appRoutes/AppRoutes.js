import { createBrowserRouter } from "react-router";
import Home from "../screens/Home";

// New routing with v7
export const router = createBrowserRouter([
    {
        path: '/',
        Component: Home
    }
])