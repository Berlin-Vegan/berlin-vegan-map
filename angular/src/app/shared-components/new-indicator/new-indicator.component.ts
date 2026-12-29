import { Component, computed, inject, input } from "@angular/core";

import { I18N } from "../../i18n-provider";
import { LocalStorageService } from "../../local-storage.service";
import { Location } from "../../model/location";

@Component({
    selector: "app-new-indicator",
    template: `@if (isNew()) {<span>{{i18n.features.isNew}}</span>}`,
    styleUrl: "new-indicator.component.scss"
})
export class NewIndicatorComponent {
    readonly i18n = inject(I18N);
    private readonly localStorageService = inject(LocalStorageService);

    readonly location = input.required<Location>();
    readonly isNew = computed(() =>
        this.location().hasBeenCreatedInLastMonths(this.localStorageService.settings.monthsNew)
    );
}
