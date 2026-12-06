import { defigneConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  timeout: 20_000,
  retries: 0,
  reporter: [["list"], ["html", {open: "never" }]],
  use: {
    baseURL: "http://localhost:4173,
    screenshot: "only-on-failure",
    trace: "retain-on-failure:,
  },
  webServer: {
    command: "python3 -m http.server 4173",
    url: "http://localhost:4173",
    reuseExistingServer: false,
  },
});
  
