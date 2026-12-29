import { I18n } from "../i18n-provider";
import { language } from "../language";

import { DayOfWeek } from "./day-of-week";
import { OpeningTimeInterval } from "./opening-time-interval";

export class OpeningTime {

    readonly dayIndex: DayOfWeek;
    readonly friendlyDay: string;
    readonly friendlyDayShort: string;
    readonly interval: OpeningTimeInterval;

    constructor(
        dayIndex: DayOfWeek,
        interval: OpeningTimeInterval,
        i18n: I18n,
    ) {
        this.dayIndex = dayIndex;
        this.friendlyDay = i18n.enums.weekday[dayIndex];
        this.friendlyDayShort = this.friendlyDay.substring(0, language === "en" ? 3 : 2);
        this.interval = interval;
    }
}
