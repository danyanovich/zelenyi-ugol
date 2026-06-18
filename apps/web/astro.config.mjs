import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  vite: {
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        "@ovoshi/shared": fileURLToPath(new URL("../../packages/shared/src/index.ts", import.meta.url))
      }
    }
  },
  server: {
    host: true,
    port: Number(process.env.PORT ?? 4321)
  }
});
