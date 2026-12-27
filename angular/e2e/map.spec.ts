import { expect, Page, test } from "@playwright/test";
import * as path from "path";

import { gastroLocations, shoppingLocations } from "./locations";

const results = (page: Page) => page.locator("app-results-list h1");
const visibleMarkers = (page: Page) => page.evaluate(() =>
    (window as any).testMarkers.filter((it: any) => it.map).map((it: any) => it.title).sort()
);

let errors: string[];

test.beforeEach(async ({ page }) => {
    errors = [];
    page.on("pageerror", error => errors.push(error.message));

    // Later routes win: nothing leaves the machine except what is answered below.
    await page.route(url => url.hostname !== "localhost", route => route.abort());
    await page.route("https://maps.googleapis.com/maps/api/js?*", route =>
        route.fulfill({ path: path.join(__dirname, "google-maps-stub.js"), contentType: "text/javascript" }));
    await page.route("/app/data/GastroLocations.json", route =>
        route.fulfill({ json: gastroLocations }));
    await page.route("/app/data/ShoppingLocations.json", route =>
        route.fulfill({ json: shoppingLocations }));
});

test.afterEach(() => {
    expect(errors).toEqual([]);
});

test("shows the restaurants in the list and on the map", async ({ page }) => {
    await page.goto("/map/");
    await expect(results(page)).toHaveCount(3);
    await expect(page.locator("app-statistics")).toContainText("3 Treffer von 3");
    expect(await visibleMarkers(page)).toEqual(["Café Linse", "Imbiss Kichererbse", "Pizzeria Rucola"]);
});

test("shows the shops", async ({ page }) => {
    await page.goto("/map/");
    await page.getByRole("link", { name: "Geschäfte" }).click();
    await expect(results(page)).toHaveText(["Laden Hafer"]);
});

test("loads the data from its own host", async ({ page, baseURL }) => {
    const request = page.waitForRequest(/ShoppingLocations\.json/);
    await page.goto("/map/shops");
    expect((await request).url()).toBe(`${baseURL}/app/data/ShoppingLocations.json`);
    await expect(results(page)).toHaveText(["Laden Hafer"]);
});

test("shows the details of a restaurant, from the list and from the map", async ({ page }) => {
    await page.goto("/map/");
    const details = page.locator("app-info-box");
    await results(page).getByRole("button", { name: "Café Linse" }).click();
    await expect(details).toContainText("Teststraße 1");
    await expect(details).toContainText("030 1234567");
    await expect(details).toContainText("Kuchen und Torten");

    await page.evaluate(() => {
        const marker = (window as any).testMarkers.find((it: any) => it.title === "Pizzeria Rucola");
        (window as any).google.maps.event.trigger(marker, "click");
    });
    await expect(details.locator("h1")).toHaveText("Pizzeria Rucola");
});

test("finds a restaurant by text", async ({ page }) => {
    await page.goto("/map/");
    await page.getByPlaceholder("Suchtext").fill("falafel");
    await expect(results(page)).toHaveText(["Imbiss Kichererbse"]);
    expect(await visibleMarkers(page)).toEqual(["Imbiss Kichererbse"]);
});

test("filters by feature and by kind of place", async ({ page }) => {
    await page.goto("/map/");
    await page.getByRole("checkbox", { name: "Lieferdienst" }).check();
    await expect(results(page)).toHaveText(["Pizzeria Rucola"]);
    await page.getByRole("checkbox", { name: "Lieferdienst" }).uncheck();
    await page.getByRole("checkbox", { name: "Café", exact: true }).uncheck();
    await expect(results(page)).toHaveText(["Imbiss Kichererbse", "Pizzeria Rucola"]);
});
