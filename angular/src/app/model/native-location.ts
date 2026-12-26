import { GastroTag } from "./gastro-tag";
import { Picture } from "./picture";
import { ShoppingTag } from "./shopping-tag";
import { YesNoUnknown } from "./yes-no-unknown";

/** A location as delivered in GastroLocations.json and ShoppingLocations.json. */
export interface NativeLocation {
    /** Not guaranteed to be stable between multiple versions of the JSON file */
    id: string;
    /** Creation date of the record (not of the actual location), format "YYYY-MM-DD" (UTC) */
    dateCreated?: string;
    /** Wrong name for `dateCreated`, due to a server bug */
    created?: string;
    name: string;
    street: string;
    cityCode: number;
    city: string;
    latCoord: number;
    longCoord: number;
    telephone?: string;
    website?: string;
    /** Opening times like "11:00 - 18:30". Empty means closed, "00:00 - 00:00" means always open. */
    otMon: string;
    otTue: string;
    otWed: string;
    otThu: string;
    otFri: string;
    otSat: string;
    otSun: string;
    openComment?: string;
    openCommentEnglish?: string;
    /** 2 = omnivorous, 4 = vegetarian, 5 = 100% vegan */
    vegan: 2 | 4 | 5;
    comment?: string;
    commentEnglish?: string;
    organic: YesNoUnknown;
    handicappedAccessible: YesNoUnknown;
    review?: string;
    /** Relative to the reviews base URL */
    reviewURL?: string;
    pictures: Picture[];
}

export interface NativeGastroLocation extends NativeLocation {
    district: string;
    publicTransport?: string;
    handicappedAccessibleWc: YesNoUnknown;
    dog: YesNoUnknown;
    childChair: YesNoUnknown;
    catering: YesNoUnknown;
    wlan: YesNoUnknown;
    glutenFree: YesNoUnknown;
    breakfast: YesNoUnknown;
    brunch: YesNoUnknown;
    delivery: YesNoUnknown;
    tags: GastroTag[];
    email?: string;
}

export interface NativeShoppingLocation extends NativeLocation {
    tags: ShoppingTag[];
}
