import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://nightstage.es",
  server: { host: true, port: 4321 }
});
