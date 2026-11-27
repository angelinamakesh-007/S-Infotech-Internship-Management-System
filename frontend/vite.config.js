import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The React dev server runs on :5173 and talks to Django on :8000
// (the base URL is set with VITE_API_URL, see frontend/.env.example).
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
});
