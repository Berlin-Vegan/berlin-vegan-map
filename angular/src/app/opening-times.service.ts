import { Injectable, inject } from "@angular/core";

import { I18N } from "./i18n-provider";
import { language } from "./language";
import { DayOfWeek } from "./model/day-of-week";
import { NativeLocation } from "./model/native-location";
import { OpeningTime } from "./model/opening-time";
import { OpeningTimeInterval } from "./model/opening-time-interval";
import { OpeningTimesCollection } from "./model/opening-times-collection";
import { TimeInterval } from "./model/time-interval";
import { formatTimeInterval } from "./util/i18n";

@Injectable({ providedIn: "root" })
export class OpeningTimesService {
    private readonly i18n = inject(I18N);

    getOpeningTimesCollection(location: NativeLocation): OpeningTimesCollection {
        const { otSun, otMon, otTue, otWed, otThu, otFri, otSat } = location;
        return new OpeningTimesCollection(
            [otSun, otMon, otTue, otWed, otThu, otFri, otSat].map((it, day) =>
                new OpeningTime(day as DayOfWeek, this.parseOpeningTimeInterval(it), this.i18n)
            ),
            this.i18n
        );
    }

    private parseOpeningTimeInterval(otString: string): OpeningTimeInterval {
        let timeInterval: TimeInterval | null;
        let friendly: string;

        if (otString) {
            timeInterval = this.parseTimeInterval(otString);
            friendly = formatTimeInterval(timeInterval, language);
        } else {
            timeInterval = null;
            friendly = this.i18n.openingTimes.isClosed;
        }

        return new OpeningTimeInterval(timeInterval, friendly);
    }

    private parseTimeInterval(intervalString: string): TimeInterval {
        const parts = intervalString.split(" - ");
        const begin = parseTimeAsDate(parts[0]);
        const end = parseTimeAsDate(parts[1]);
        return new TimeInterval(begin, end);

        function parseTimeAsDate(timeString: string) {
            const [hours, minutes = 0] = timeString.split(":").map(Number);
            const date = new Date(0);
            date.setHours(hours % 24, minutes);
            return date;
        }
    }
}
