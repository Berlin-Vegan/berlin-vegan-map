import { Component, computed, inject, input } from "@angular/core";

import { I18N } from "../../../../i18n-provider";
import { language } from "../../../../language";
import { GastroLocation } from "../../../../model/gastro-location";
import { Location } from "../../../../model/location";
import { Place } from "../../../../model/place";
import { ExternalHrefDirective } from "../../../../shared/external-href/external-href.directive";
import { MatMenuTrigger, MatMenu, MatMenuItem } from "@angular/material/menu";

@Component({
    selector: "app-address",
    templateUrl: "address.component.html",
    styleUrl: "address.component.scss",
    imports: [ExternalHrefDirective, MatMenuTrigger, MatMenu, MatMenuItem]
})
export class AddressComponent {
    readonly i18n = inject(I18N);

    readonly location = input.required<Location>();
    readonly place = input<Place | null>(null);

    readonly googleMapsSearchUrl = computed(() =>
        encodeURI(`https://www.google.com/maps/search/?api=1&query=${getGoogleMapsAddress(this.location())}`)
    );

    readonly googleMapsDirectionsUrl = computed(() => {
        const coordinates = this.place()?.coordinates;
        return coordinates && encodeURI(
            `https://www.google.com/maps/dir/?api=1`
            + `&origin=${coordinates.latitude}, ${coordinates.longitude}`
            + `&destination=${getGoogleMapsAddress(this.location())}`
        );
    });

    readonly bvgDirectionsUrl = computed(() => {
        const place = this.place();
        return place?.coordinates && encodeURI(
            `https://fahrinfo.bvg.de/Fahrinfo/bin/query.bin/${language}?`
            + `pk_campaign=BVG.de_Eingabe`
            + `&from=${getBvgAddressOfPlace(place)}`
            + `&REQ0JourneyStopsS0ID=&REQ0JourneyStopsfromID=`
            + `&REQ0JourneyStopsSA1=7&HWAI%3DJS%21js=yes&HWAI%3DJS%21ajax=yes`
            + `&to=${getBvgAddressOfLocation(this.location())}`
            + `&REQ0JourneyStopsZ0ID=&REQ0JourneyStopstoID=&REQ0JourneyStopsZA1=7&timesel=depart`
            + `&lang=${language}`
            + `&start=0&existTotal_enable=yes&application=PRIVATETRANSPORT&REQ0Total_Foot_enable=1`
            + `&REQ0Total_Foot_minDist=0&REQ0Total_Foot_maxDist=2000&REQ0Total_Foot_speed=100`
            + `&REQ0Total_Bike_enable=1&REQ0Total_Bike_minDist=1000&REQ0Total_Bike_maxDist=5000`
            + `&getstop=1`
        );
    });
}

function getGoogleMapsAddress(l: Location) {
    return `${l.name} ${l.street} ${l.cityCode} ${l.city}`;
}

function getBvgAddressOfPlace(p: Place) {
    return p.address ? p.address.replace(", Deutschland", "") : "";
}

function getBvgAddressOfLocation(l: Location) {
    return `${l.cityCode} ${l.city}${getBvgDistrictPostfix(l)}, ${l.street}`;
}

function getBvgDistrictPostfix(l: Location) {
    return l instanceof GastroLocation ? `-${l.district}` : ``;
}
