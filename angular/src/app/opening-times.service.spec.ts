import { TestBed } from "@angular/core/testing";

import { NativeLocation } from "./model/native-location";
import { OpeningTimesService } from "./opening-times.service";

describe("OpeningTimesService", () => {
    it("parses the opening times of each weekday", () => {
        const location = { otMon: "11:00 - 18:30", otSun: "09:30 - 24:00" } as NativeLocation;
        const { openingTimes } = TestBed.inject(OpeningTimesService).getOpeningTimesCollection(location);
        expect(openingTimes.map(it => it.dayIndex)).toEqual([0, 1, 2, 3, 4, 5, 6]);
        expect(openingTimes[0].interval.friendly).toBe("9:30 – 0 Uhr");
        expect(openingTimes[1].interval.friendly).toBe("11 – 18:30 Uhr");
        expect(openingTimes[2].interval.isOpen()).toBe(false);
    });
});
