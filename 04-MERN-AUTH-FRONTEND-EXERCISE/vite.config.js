import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const BACKEND = "https://zero3-mern-user-request-exercises.onrender.com";

export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            "/api": {
                target: BACKEND,
                changeOrigin: true
            }
        }
    }
});