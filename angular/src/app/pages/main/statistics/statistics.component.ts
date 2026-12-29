import { Component, inject, input } from "@angular/core";

import { I18N } from "../../../i18n-provider";

@Component({
    selector: "app-statistics",
    templateUrl: "./statistics.component.html",
    styleUrl: "./statistics.component.scss"
})
export class StatisticsComponent {
    readonly i18n = inject(I18N);

    readonly allLocationsCount = input.required<number>();
    readonly filteredLocationsCount = input.required<number>();
}
