import react from "@vitejs/plugin-react";
import { seoPlugin } from "./build/seoPlugin.js";
import { defineConfig } from "vite";
import { readFileSync, existsSync } from "node:fs";

export default defineConfig(({ mode }) => {
  let https;
  // Phone camera and microphone testing needs a trusted HTTPS certificate.
  if (mode === "https") {
    const key = new URL("./.certs/dev-key.pem", import.meta.url);
    const cert = new URL("./.certs/dev-cert.pem", import.meta.url);
    if (!existsSync(key) || !existsSync(cert))
      throw new Error(
        "Local HTTPS certificates are missing. Follow README.md: Phone camera and microphone testing, then run npm run dev:https again.",
      );
    https = { key: readFileSync(key), cert: readFileSync(cert) };
  }
  return {
    plugins: [react(), seoPlugin()],
    server: { host: true, port: 5173, strictPort: true, https },
  };
});
