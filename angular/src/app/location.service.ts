import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { firstValueFrom } from "rxjs";
import { environment } from "src/environments/environment";

import { I18N } from "./i18n-provider";
import { language } from "./language";
import { GastroLocation } from "./model/gastro-location";
import { NativeGastroLocation, NativeLocation, NativeShoppingLocation } from "./model/native-location";
import { ShoppingLocation } from "./model/shopping-location";
import { VeganCategory } from "./model/vegan-category";
import { OpeningTimesService } from "./opening-times.service";

@Injectable({ providedIn: "root" })
export class LocationService {
    private readonly i18n = inject(I18N);
    private readonly httpClient = inject(HttpClient);
    private readonly openingTimesService = inject(OpeningTimesService);

    getGastroLocations(): Promise<GastroLocation[]> {
        return firstValueFrom(this.httpClient.get<NativeGastroLocation[]>(environment.gastroLocationsUrl))
            .then(locations => locations.map(it => this.newGastroLocation(fix(it))));
    }

    getShoppingLocations(): Promise<ShoppingLocation[]> {
        if (!environment.shoppingLocationsUrl) {
            throw new Error("environment.shoppingLocationsUrl is missing.");
        }
        return firstValueFrom(this.httpClient.get<NativeShoppingLocation[]>(environment.shoppingLocationsUrl))
            .then(locations => locations.map(it => this.newShoppingLocation(fix(it))));
    }

    private newGastroLocation(location: NativeGastroLocation) {
        return new GastroLocation(
            location.id,
            location.dateCreated ? new Date(location.dateCreated) : undefined,
            location.name,
            location.street,
            location.cityCode,
            location.city,
            location.latCoord,
            location.longCoord,
            location.telephone,
            location.website,
            this.openingTimesService.getOpeningTimesCollection(location),
            this.getOpenComment(location),
            this.getVeganCategory(location),
            location.comment,
            location.commentEnglish,
            this.removeFormatting(location.review),
            // Base URL possibly not necessary in production:
            location.reviewURL ? environment.reviewsBaseUrl + location.reviewURL : undefined,
            location.organic,
            location.handicappedAccessible,
            location.pictures,
            location.publicTransport,
            window.location.origin + "/gastro/" + location.id,
            location.tags.map(it => this.i18n.enums.gastroTag[it]).join(", "),
            location.email,
            location.glutenFree,
            location.breakfast,
            location.brunch,
            location.dog,
            location.childChair,
            location.handicappedAccessibleWc,
            location.catering,
            location.wlan,
            location.district,
            location.delivery,
            location.tags.sort(),
        );
    }

    private newShoppingLocation(location: NativeShoppingLocation) {
        return new ShoppingLocation(
            location.id,
            location.dateCreated ? new Date(location.dateCreated) : undefined,
            location.name,
            location.street,
            location.cityCode,
            location.city,
            location.latCoord,
            location.longCoord,
            location.telephone,
            location.website,
            this.openingTimesService.getOpeningTimesCollection(location),
            this.getOpenComment(location),
            this.getVeganCategory(location),
            location.comment,
            location.commentEnglish,
            this.removeFormatting(location.review),
            // Base URL possibly not necessary in production:
            location.reviewURL ? environment.reviewsBaseUrl + location.reviewURL : undefined,
            location.organic,
            location.handicappedAccessible,
            location.pictures,
            undefined,
            window.location.origin + "/shops/" + location.id,
            location.tags.map(it => this.i18n.enums.shoppingTag[it]).join(", "),
            location.tags.sort(),
        );
    }

    private getOpenComment(location: NativeLocation): string | undefined {
        if (language === "en") {
            if (location.openComment && !location.openCommentEnglish) {
                return "Please see location website for opening time details!";
            } else {
                return location.openCommentEnglish;
            }
        } else {
            return location.openComment;
        }
    }

    private getVeganCategory(location: NativeLocation): VeganCategory {
        switch (location.vegan) {
            case 5:
                return "vegan";
            case 4:
                return "vegetarian";
            case 2:
                return "omnivorous";
            default:
                throw new Error("Unexpected value for vegan: " + location.vegan);
        }
    }

    private removeFormatting(review: string | undefined): string | undefined {
        return review ? review.replace(/&shy;/g, "").replace(/<br\/>/g, " ") : review;
    }
}

/**
 * Workaround for server bugs: wrong property name "created", picture URLs with "http://"
 *
 * TODO: Remove when the bugs have been fixed.
 */
function fix<T extends NativeLocation>(location: T): T {
    location.dateCreated = location.dateCreated ?? location.created;
    for (const picture of location.pictures) {
        picture.url = picture.url.replace("http://", "https://");
    }
    return location;
}
