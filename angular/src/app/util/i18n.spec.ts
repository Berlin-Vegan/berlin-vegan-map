import { TimeInterval } from "../model/time-interval";

import { formatTimeInterval } from "./i18n";

describe("formatTimeInterval", () => {
    it.each([
        [[11, 0], [18, 30], "11 – 18:30 Uhr", "11 am – 6:30 pm"],
        [[9, 5], [12, 0], "9:05 – 12 Uhr", "9:05 am – 12 noon"],
        [[12, 30], [0, 0], "12:30 – 0 Uhr", "12:30 pm – 12 midnight"],
        [[18, 0], [0, 30], "18 – 0:30 Uhr", "6 pm – 12:30 am"],
    ])("formats %j to %j", (begin, end, german, english) => {
        const interval = new TimeInterval(at(begin), at(end));
        expect(formatTimeInterval(interval, "de")).toBe(german);
        expect(formatTimeInterval(interval, "en")).toBe(english);
    });
});

function at([hours, minutes]: number[]): Date {
    return new Date(1970, 0, 1, hours, minutes);
}
