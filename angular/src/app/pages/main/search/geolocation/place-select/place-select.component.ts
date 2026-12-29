import { Component, computed, ElementRef, input, OnInit, output, viewChild } from "@angular/core";
import { environment } from "src/environments/environment";

import { Place } from "../../../../../model/place";
import { TextClearComponent } from "../../../../../shared-components/text-clear/text-clear.component";

@Component({
    selector: "app-place-select",
    templateUrl: "./place-select.component.html",
    styleUrl: "./place-select.component.scss",
    imports: [TextClearComponent],
})
export class PlaceSelectComponent implements OnInit {
    readonly placeholder = input("");
    readonly place = input<Place | null>(null);
    readonly placeChange = output<Place>();

    protected readonly address = computed(() => {
        const place = this.place();
        return place?.address && !place.isCurrent ? place.address : "";
    });
    private readonly input = viewChild.required<ElementRef<HTMLInputElement>>("input");

    ngOnInit() {
        const inputElement = this.input().nativeElement;
        const autocomplete = new google.maps.places.Autocomplete(inputElement, {
            componentRestrictions: { country: environment.area.country },
            bounds: environment.area.bounds,
            strictBounds: true,
            types: ["address"],
        });
        autocomplete.addListener("place_changed", () => {
            const location = autocomplete.getPlace().geometry?.location;
            if (!location) {
                return; // The user pressed enter without selecting a suggestion.
            }
            this.placeChange.emit(new Place({
                coordinates: { latitude: location.lat(), longitude: location.lng() },
                address: inputElement.value,
                isCurrent: false,
            }));
        });
    }
}
