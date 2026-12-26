import { Injectable } from "@angular/core";
import { Coordinates } from "./model/coordinates";

@Injectable({ providedIn: "root" })
export class GeocoderService {

    private readonly geocoder = new google.maps.Geocoder();

    async getAddress(coordinates: Coordinates): Promise<string> {
        const { results } = await this.geocoder.geocode({
            location: { lat: coordinates.latitude, lng: coordinates.longitude },
        });
        return results[0].formatted_address;
    }
}
