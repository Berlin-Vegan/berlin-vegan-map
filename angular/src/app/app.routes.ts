import { Routes } from "@angular/router";

import { environment } from "../environments/environment";

import { AboutComponent } from "./pages/about/about.component";
import { MainComponent } from "./pages/main/main.component";
import { SettingsComponent } from "./pages/settings/settings.component";

export const routes: Routes = [
    { path: "gastro", component: MainComponent },
    { path: "shops", component: MainComponent },
    { path: "about", component: AboutComponent },
    { path: "settings", component: SettingsComponent },
    { path: "shopping", redirectTo: "shops" }, // Legacy
    { path: "**", redirectTo: "gastro" },
].filter(it => environment.shoppingLocationsUrl || !it.path.startsWith("shop"));
