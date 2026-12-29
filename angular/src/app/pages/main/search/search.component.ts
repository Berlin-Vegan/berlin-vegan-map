import { Component, computed, inject, input, output } from "@angular/core";

import { environment } from "../../../../environments/environment";
import { ConfigurationService } from "../../../configuration.service";
import { I18N, I18n } from "../../../i18n-provider";
import { GastroQuery } from "../../../model/gastro-query";
import { GastroTag, getGastroTags } from "../../../model/gastro-tag";
import { Place } from "../../../model/place";
import { ShoppingQuery } from "../../../model/shopping-query";
import { getShoppingTags, ShoppingTag } from "../../../model/shopping-tag";
import { FormsModule } from "@angular/forms";
import { TextClearComponent } from "../../../shared-components/text-clear/text-clear.component";
import { GeolocationComponent } from "./geolocation/geolocation.component";
import { KilometerPipe } from "../kilometer.pipe";

@Component({
    selector: "app-search",
    templateUrl: "./search.component.html",
    styleUrl: "./search.component.scss",
    imports: [FormsModule, TextClearComponent, GeolocationComponent, KilometerPipe]
})
export class SearchComponent {
    readonly i18n = inject(I18N);
    readonly configurationService = inject(ConfigurationService);

    /** Gets modified in place, queryChange just notifies about it. */
    readonly query = input.required<GastroQuery | ShoppingQuery>();
    readonly queryChange = output<void>();
    readonly manualPlaceHighlightRequest = output<void>();
    readonly autoPlaceHighlightRequest = output<void>();

    protected readonly weekDays = [1, 2, 3, 4, 5, 6, 0] as const;

    readonly isGastro = computed(() => this.query() instanceof GastroQuery);

    readonly veganCategoryOptions = computed(() =>
        this.isGastro() ? environment.gastroVeganCategoryOptions : environment.shoppingVeganCategoryOptions
    );

    protected readonly tagNames: Record<GastroTag | ShoppingTag, string> = { ...this.i18n.enums.gastroTag, ...this.i18n.enums.shoppingTag };

    readonly tags = computed<(GastroTag | ShoppingTag)[]>(() =>
        this.isGastro() ? getGastroTags() : getShoppingTags()
    );

    readonly features = computed<(keyof I18n["features"] | "_")[]>(() =>
        this.isGastro() ? [
            "isNew",
            "_", // Note this.
            "organic",
            "glutenFree",
            "breakfast",
            "brunch",
            "handicappedAccessible",
            "handicappedAccessibleWc",
            "childChair",
            "dog",
            "delivery",
            "catering",
            "wlan",
            "review",
        ] : [
            // "isNew", // Not supported by the server yet.
            "organic",
            "handicappedAccessible",
            "review",
        ]
    );

    // The longest text of each of the two columns. Note that due to variable-width fonts, this is
    // not guaranteed to be the one that actually displays with maximum width.
    readonly longestFeatureTexts = computed(() =>
        [0, 1].map(column =>
            this.features()
                .filter((_, index) => index % 2 === column)
                .map(it => it === "_" ? "" : this.i18n.features[it])
                .sort((a, b) => b.length - a.length)[0]
        )
    );

    onQueryChange() {
        this.queryChange.emit();
    }

    onPlaceChange(place: Place | null) {
        this.query().distance.place = place;
        this.queryChange.emit();
    }

    onQueryTextKeyPress(event: KeyboardEvent) {
        if (event.key === "Enter") {
            event.preventDefault();
            (document.activeElement as HTMLElement).blur();
        }
    }
}
