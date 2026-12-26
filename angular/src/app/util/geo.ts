import { Coordinates } from "../model/coordinates";

/** Great-circle distance (haversine formula) */
export function getDistanceInKm(a: Coordinates, b: Coordinates): number {
    const earthRadiusInKm = 6371;
    const sinLat = Math.sin(toRadians(b.latitude - a.latitude) / 2);
    const sinLng = Math.sin(toRadians(b.longitude - a.longitude) / 2);
    const h = sinLat ** 2 + Math.cos(toRadians(a.latitude)) * Math.cos(toRadians(b.latitude)) * sinLng ** 2;
    return earthRadiusInKm * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function toRadians(degrees: number): number {
    return degrees * Math.PI / 180;
}
