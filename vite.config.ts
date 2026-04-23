import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const disableHmr = process.env.VITE_DISABLE_HMR === "1";

// One port for HTTP + HMR. If 5173 is busy, free it (`lsof -i :5173`) or use `npm run dev:no-hmr` (no WebSocket; refresh manually).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    ...(disableHmr ? { hmr: false } : {}),
  },
});
