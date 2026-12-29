import { ApplicationConfig } from "@angular/core";
import { MATERIAL_ANIMATIONS } from "@angular/material/core";
import { provideRouter } from "@angular/router";
import { provideServiceWorker } from "@angular/service-worker";

import { environment } from "../environments/environment";

import { routes } from "./app.routes";

export const appConfig: ApplicationConfig = {
    providers: [
        provideRouter(routes),
        provideServiceWorker("./ngsw-worker.js", { enabled: environment.production }),
        { provide: MATERIAL_ANIMATIONS, useValue: { animationsDisabled: true } },
    ],
};
