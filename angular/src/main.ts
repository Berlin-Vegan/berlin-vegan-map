import { bootstrapApplication } from "@angular/platform-browser";

import { AppComponent } from "./app/app.component";
import { appConfig } from "./app/app.config";
import { loadGoogleMaps } from "./app/google-maps-loader";
import { language } from "./app/language";

if (location.hostname !== "localhost" && location.protocol === "http:") {
    location.replace(location.href.replace("http:", "https:"));
} else {
    document.documentElement.lang = language;
    loadGoogleMaps()
        .then(() => bootstrapApplication(AppComponent, appConfig))
        .catch(error => console.error(error));
}
