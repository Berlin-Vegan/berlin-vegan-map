import { Component, inject, input, linkedSignal, OnDestroy, OnInit, output, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { environment } from "src/environments/environment";

import { GeocoderService } from "../../../../geocoder.service";
import { I18N } from "../../../../i18n-provider";
import { Place } from "../../../../model/place";

import { PlaceSelectComponent } from "./place-select/place-select.component";

@Component({
    selector: "app-geolocation",
    templateUrl: "./geolocation.component.html",
    styleUrl: "./geolocation.component.scss",
    imports: [FormsModule, PlaceSelectComponent],
})
export class GeolocationComponent implements OnInit, OnDestroy {
    protected readonly i18n = inject(I18N);
    private readonly geocoderService = inject(GeocoderService);

    readonly place = input<Place | null>(null);
    readonly placeChange = output<Place | null>();
    readonly manualHighlightRequest = output<void>();
    readonly autoHighlightRequest = output<void>();

    protected readonly isGeolocationSupported = !!navigator.geolocation;
    protected readonly isChecked = linkedSignal(() => !!this.place());
    protected readonly isDetecting = signal(false);
    /** Whether there is no result yet */
    protected readonly isWaiting = signal(false);
    protected readonly error = signal("");
    /** Lets callbacks of an ended detection notice that they are outdated */
    private currentRun = 0;

    ngOnInit() {
        if (this.place()?.isCurrent) {
            this.detectPlace();
        }
    }

    ngOnDestroy() {
        this.currentRun++;
    }

    onCheckboxChange() {
        if (this.isChecked()) {
            this.detectPlace();
        } else {
            this.resetDetection();
            if (this.place()) {
                this.placeChange.emit(null);
            }
        }
    }

    onPlaceChange(place: Place) {
        this.resetDetection();
        this.placeChange.emit(place);
        this.autoHighlightRequest.emit();
    }

    detectPlace() {
        this.isChecked.set(true);
        this.isDetecting.set(true);
        this.isWaiting.set(true);
        this.updatePlace(++this.currentRun, true);
    }

    private resetDetection() {
        this.currentRun++;
        this.isWaiting.set(false);
        this.error.set("");
        this.isDetecting.set(false);
    }

    private updatePlace(run: number, firstCall: boolean) {
        if (run !== this.currentRun) {
            return;
        }
        navigator.geolocation.getCurrentPosition(
            position => this.onPosition(position, run, firstCall),
            error => this.onPositionError(error, run, firstCall),
            {
                enableHighAccuracy: true,
                timeout: environment.geoLocation.updateMillis,
            }
        );
    }

    private scheduleUpdate(run: number) {
        setTimeout(() => this.updatePlace(run, false), environment.geoLocation.updateMillis);
    }

    private async onPosition(position: GeolocationPosition, run: number, firstCall: boolean) {
        if (run !== this.currentRun) {
            return;
        }
        this.isWaiting.set(false);
        this.error.set("");
        const { latitude, longitude } = position.coords;
        const coordinates = { latitude, longitude };
        const address = await this.geocoderService.getAddress(coordinates);
        if (run !== this.currentRun) {
            return;
        }
        this.placeChange.emit(new Place({ coordinates, address, isCurrent: true }));
        if (firstCall) {
            this.autoHighlightRequest.emit();
        }
        this.scheduleUpdate(run);
    }

    private onPositionError(error: GeolocationPositionError, run: number, firstCall: boolean) {
        if (run !== this.currentRun) {
            return;
        }
        this.isWaiting.set(false);
        this.error.set(this.i18n.geolocation.theError + ": " + this.getReason(error));
        if (!firstCall) {
            this.scheduleUpdate(run);
        }
    }

    private getReason(error: GeolocationPositionError): string {
        switch (error.code) {
            case error.PERMISSION_DENIED:
                return this.i18n.geolocation.PERMISSION_DENIED;
            case error.POSITION_UNAVAILABLE:
                return this.i18n.geolocation.POSITION_UNAVAILABLE;
            default:
                return this.i18n.geolocation.TIMEOUT;
        }
    }
}
