import { afterNextRender, Component, effect, ElementRef, inject, Injector, input, OnInit, output, viewChild } from "@angular/core";
import { environment } from "src/environments/environment";

import { ConfigurationService } from "../../../configuration.service";
import { I18N } from "../../../i18n-provider";
import { LocalStorageService } from "../../../local-storage.service";
import { Coordinates } from "../../../model/coordinates";
import { Location } from "../../../model/location";

@Component({
    selector: "app-google-map",
    template: `<div #mapDiv></div>`,
    styles: [`div { width: 100%; height: 100%; }`],
})
export class GoogleMapComponent implements OnInit {
    private readonly i18n = inject(I18N);
    private readonly configurationService = inject(ConfigurationService);
    private readonly localStorageService = inject(LocalStorageService);
    private readonly injector = inject(Injector);

    readonly locations = input.required<Location[]>();
    readonly coordinates = input<Coordinates>();
    readonly locationSelect = output<Location>();

    private readonly mapDiv = viewChild.required<ElementRef<HTMLElement>>("mapDiv");
    private map: google.maps.Map;
    private coordinatesMarker?: google.maps.Marker;
    private readonly markers = new Map<Location, google.maps.Marker>();
    private readonly infoWindow = new google.maps.InfoWindow();

    constructor() {
        effect(() => this.showLocations(this.locations()));
        effect(() => this.showCoordinates(this.coordinates()));
    }

    ngOnInit() {
        const element = this.mapDiv().nativeElement;
        this.map = new google.maps.Map(element, {
            zoom: environment.area.zoom,
            center: environment.area.center,
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            gestureHandling: "greedy",
            mapTypeControl: this.localStorageService.settings.map.mapTypeControl,
            zoomControl: this.localStorageService.settings.map.zoomControl,
        });

        // For accessibility. See https://stackoverflow.com/a/50845779.
        google.maps.event.addListenerOnce(this.map, "idle", () => {
            element.querySelectorAll("iframe").forEach(it => it.title = "Google Maps");
        });
    }

    selectLocation(location: Location, center: boolean) {
        // The map may still be hidden, so wait until the current changes are rendered.
        afterNextRender(() => {
            if (center) {
                this.map.setCenter({ lat: location.latCoord, lng: location.longCoord });
            }
            google.maps.event.trigger(this.markers.get(location)!, "click");
        }, { injector: this.injector });
    }

    selectCoordinates() {
        // The marker may not exist until the current changes are rendered.
        afterNextRender(() => {
            if (this.coordinatesMarker) {
                google.maps.event.trigger(this.coordinatesMarker, "click");
            }
        }, { injector: this.injector });
    }

    private showLocations(locations: Location[]) {
        const visibleLocations = new Set(locations);
        for (const [location, marker] of this.markers) {
            const map = visibleLocations.has(location) ? this.map : null;
            if (marker.getMap() !== map) {
                marker.setMap(map);
            }
        }
        for (const location of locations) {
            if (!this.markers.has(location)) {
                this.markers.set(location, this.createMarker(location));
            }
        }
    }

    private createMarker(location: Location): google.maps.Marker {
        const marker = new google.maps.Marker({
            map: this.map,
            position: { lat: location.latCoord, lng: location.longCoord },
            title: location.name,
            icon: {
                url: this.configurationService.getIconUrl(location.veganCategory),
                scaledSize: new google.maps.Size(30, 30),
            },
        });
        marker.addListener("click", () => {
            this.infoWindow.setContent(location.name);
            this.infoWindow.open(this.map, marker);
            this.locationSelect.emit(location);
        });
        return marker;
    }

    private showCoordinates(coordinates: Coordinates | undefined) {
        if (!coordinates) {
            this.coordinatesMarker?.setMap(null);
            this.coordinatesMarker = undefined;
            return;
        }
        const position = { lat: coordinates.latitude, lng: coordinates.longitude };
        if (this.coordinatesMarker) {
            this.coordinatesMarker.setPosition(position);
            return;
        }
        const marker = new google.maps.Marker({
            map: this.map,
            position,
            title: this.i18n.geolocation.currentPosition,
            icon: this.configurationService.getIconUrlForCoordinates(),
        });
        marker.addListener("click", () => {
            this.map.setCenter(marker.getPosition()!);
            this.infoWindow.setContent(marker.getTitle());
            this.infoWindow.open(this.map, marker);
        });
        this.coordinatesMarker = marker;
    }
}
