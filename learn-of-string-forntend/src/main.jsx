import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { Toaster } from "sonner";
import "./index.css";
import AuthProvider from "./providers/AuthProvider.jsx";
import router from "./routes/Routes.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
        <Toaster richColors position="top-right" />
    </StrictMode>
);
