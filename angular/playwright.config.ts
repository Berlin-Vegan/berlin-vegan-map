import { defineConfig, devices } from "@playwright/test";

// Tests the production build in dist/, which must have been built with --base-href=/map/.
export default defineConfig({
    testDir: "e2e",
    forbidOnly: !!process.env.CI,
    reporter: "list",
    timeout: 15_000,
    use: {
        ...devices["Desktop Chrome"],
        baseURL: "http://localhost:8123",
        // Requests of a service worker would bypass the routes in the tests.
        serviceWorkers: "block",
        trace: "retain-on-failure",
    },
    webServer: {
        command: "ws --port 8123 --directory dist --rewrite '/map/(.*) -> /$1' --spa index.html",
        url: "http://localhost:8123/map/index.html",
    },
});
