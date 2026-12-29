import { Injectable, signal } from "@angular/core";

import { VeganCategory } from "./model/vegan-category";

@Injectable({ providedIn: "root" })
export class ConfigurationService {

    // Keep this in sync with $min-width-1 in styles/_variables.scss!
    private readonly mobileSizeQuery = window.matchMedia("not all and (min-width: 568px)");
    private readonly _hasMobileSize = signal(this.mobileSizeQuery.matches);
    readonly hasMobileSize = this._hasMobileSize.asReadonly();

    /** Whether the main page shows only the map. Survives navigation between pages. */
    readonly fullMapView = signal(this._hasMobileSize());

    constructor() {
        this.mobileSizeQuery.addEventListener("change", event => this._hasMobileSize.set(event.matches));
    }

    getColor(veganCategory: VeganCategory): string {
        switch (veganCategory) {
            case "omnivorous":
                return "red";
            case "vegetarian":
                return "orange";
            case "vegan":
                return "green";
            default:
                throw new Error("Unexpected value for veganCategory: " + veganCategory);
        }
    }

    getIconUrl(veganCategory: VeganCategory): string {
        return new URL(`assets/images/bv-pin-${this.getColor(veganCategory)}.png`, document.baseURI).href;
    }

    getIconUrlForCoordinates(): string {
        return "https://maps.google.com/mapfiles/ms/icons/blue-dot.png";
    }
}
