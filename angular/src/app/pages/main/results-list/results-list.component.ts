import { Component, inject, input, output } from "@angular/core";

import { ConfigurationService } from "../../../configuration.service";
import { I18N } from "../../../i18n-provider";
import { LocalStorageService } from "../../../local-storage.service";
import { Location } from "../../../model/location";
import { isElementVisible } from "../../../util/browser";
import { Coordinates } from "../../../model/coordinates";
import { NewIndicatorComponent } from "../../../shared-components/new-indicator/new-indicator.component";
import { KilometerPipe } from "../kilometer.pipe";

@Component({
    selector: "app-results-list",
    templateUrl: "./results-list.component.html",
    styleUrl: "./results-list.component.scss",
    imports: [NewIndicatorComponent, KilometerPipe]
})
export class ResultsListComponent {
    readonly i18n = inject(I18N);
    readonly configurationService = inject(ConfigurationService);
    private readonly localStorageService = inject(LocalStorageService);

    readonly locations = input.required<Location[]>();
    readonly coordinates = input<Coordinates>();
    readonly locationSelect = output<Location>();
    readonly locationCenter = output<Location>();

    readonly expandOpenComments = new Map<Location, boolean>();

    makeVisible(location: Location) {
        const locationElement = document.getElementById(location.id); // null if filtered out

        if (locationElement && !isElementVisible(locationElement)) {
            locationElement.scrollIntoView();
        }
    }

    onLocationClick(location: Location) {
        if (this.localStorageService.settings.clickInListCentersLocation) {
            this.locationCenter.emit(location);
        } else {
            this.locationSelect.emit(location);
        }
    }
}
