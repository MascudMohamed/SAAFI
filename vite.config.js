import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ""), ...process.env };

  // The public address used by the QR code. VITE_SITE_URL wins; otherwise the
  // host tells us its production address (Vercel: VERCEL_PROJECT_PRODUCTION_URL,
  // Netlify: URL), so preview deployments never end up in the printed code.
  const vercelUrl = env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl =
    env.VITE_SITE_URL ||
    (vercelUrl ? `https://${vercelUrl}` : "") ||
    (env.NETLIFY ? env.URL : "") ||
    "";

  return {
    plugins: [react()],
    define: { __SITE_URL__: JSON.stringify(siteUrl) },
  };
});
