import { DayOfWeek } from "../model/day-of-week";
import { TimeInterval } from "../model/time-interval";

import { isOpen } from "./opening-times";

const sunday = 0;
const monday = 1;
const tuesday = 2;
const saturday = 6;

describe("isOpen", () => {
    it("is closed on a day without an interval", () => {
        expect(isOpen(week(monday, "11:00", "18:30"), tuesday, at("12:00"))).toBe(false);
    });

    it("counts any opening on the day if there is no time", () => {
        const intervals = week(monday, "18:00", "02:00");
        expect(isOpen(intervals, monday)).toBe(true);
        expect(isOpen(intervals, tuesday)).toBe(false);
    });

    it.each([
        ["10:59", false],
        ["11:00", true],
        ["18:29", true],
        ["18:30", false],
    ])("includes the begin and excludes the end (%s)", (time, expected) => {
        expect(isOpen(week(monday, "11:00", "18:30"), monday, at(time))).toBe(expected);
    });

    it("extends an interval past midnight into the next day", () => {
        const intervals = week(monday, "18:00", "02:00");
        expect(isOpen(intervals, monday, at("01:00"))).toBe(false);
        expect(isOpen(intervals, monday, at("18:00"))).toBe(true);
        expect(isOpen(intervals, tuesday, at("01:59"))).toBe(true);
        expect(isOpen(intervals, tuesday, at("02:00"))).toBe(false);
    });

    it("extends Saturday into Sunday", () => {
        expect(isOpen(week(saturday, "18:00", "02:00"), sunday, at("01:00"))).toBe(true);
    });

    it("does not extend an interval that ends at midnight", () => {
        const intervals = week(monday, "18:00", "00:00");
        expect(isOpen(intervals, monday, at("23:59"))).toBe(true);
        expect(isOpen(intervals, tuesday, at("00:00"))).toBe(false);
    });

    it("treats an equal begin and end as open all day", () => {
        const intervals = week(monday, "00:00", "00:00");
        expect(isOpen(intervals, monday, at("23:59"))).toBe(true);
        expect(isOpen(intervals, tuesday, at("00:00"))).toBe(false);
    });
});

/** A week that is open on one day only. */
function week(openDay: DayOfWeek, begin: string, end: string): (TimeInterval | null)[] {
    const intervals = Array<TimeInterval | null>(7).fill(null);
    intervals[openDay] = new TimeInterval(at(begin), at(end));
    return intervals;
}

function at(time: string): Date {
    const [hours, minutes] = time.split(":").map(Number);
    return new Date(1970, 0, 1, hours, minutes);
}
