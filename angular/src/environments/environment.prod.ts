import { environmentDefault } from "./environment-default";
import { Environment } from "./environment-type-def";

export const environment: Environment = {
    ...environmentDefault,
    production: true,
    geoLocation: {
        timeoutMillis: 15000,
        firefoxWorkaroundTimeoutMillis: 16000,
        updateMillis: 20000
    },
    // Without a host, so that the same build works on the test server and on the real site.
    gastroLocationsUrl: "/app/data/GastroLocations.json",
    shoppingLocationsUrl: "/app/data/ShoppingLocations.json",
};
