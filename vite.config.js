var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
var disableHmr = process.env.VITE_DISABLE_HMR === "1";
// One port for HTTP + HMR. If 5173 is busy, free it (`lsof -i :5173`) or use `npm run dev:no-hmr` (no WebSocket; refresh manually).
export default defineConfig({
    plugins: [react()],
    server: __assign({ port: 5173, strictPort: true }, (disableHmr ? { hmr: false } : {}))
});
