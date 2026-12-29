import { Component, computed, inject, input, output } from "@angular/core";

import { I18N } from "../../../i18n-provider";
import { language } from "../../../language";
import { LocalStorageService } from "../../../local-storage.service";
import { Location } from "../../../model/location";
import { Place } from "../../../model/place";
import { isPhone } from "../../../util/browser";
import { ExternalHrefDirective } from "../../../shared/external-href/external-href.directive";
import { ShareLinkComponent } from "./share-link/share-link.component";
import { NewIndicatorComponent } from "../../../shared-components/new-indicator/new-indicator.component";
import { AddressComponent } from "./address/address.component";
import { PictureGalleryComponent } from "./picture-gallery/picture-gallery.component";
import { KilometerPipe } from "../kilometer.pipe";

@Component({
    selector: "app-info-box",
    templateUrl: "info-box.component.html",
    styleUrl: "info-box.component.scss",
    imports: [ExternalHrefDirective, ShareLinkComponent, NewIndicatorComponent, AddressComponent, PictureGalleryComponent, KilometerPipe]
})
export class InfoBoxComponent {
    readonly i18n = inject(I18N);
    private readonly localStorageService = inject(LocalStorageService);

    readonly location = input.required<Location>();
    readonly place = input<Place | null>(null);

    readonly centerLocation = output<void>();
    // eslint-disable-next-line @angular-eslint/no-output-native
    readonly close = output<void>();

    readonly isPhone = isPhone();
    readonly pictures = computed(() =>
        this.localStorageService.settings.showPictures ? this.location().pictures : []
    );
    readonly comment = computed(() => this.location().getLocalizedComment(language));

    get openingTimesInnerHtml(): string {
        const today = new Date().getDay();
        return this.location().openingTimes.getCompressed()
            .map(group => {
                const firstDay = group[0].friendlyDayShort;
                const lastDay = group[group.length - 1].friendlyDayShort;
                const days = group.length === 1 ? firstDay : `${firstDay}–${lastDay}`;
                const interval = group[0].interval.friendly;
                const isToday = group.some(it => it.dayIndex === today);
                return `<b>${days}:</b> ` + (isToday ? `<b>${interval}</b>` : interval);
            })
            .join("<br/>");
    }
}
