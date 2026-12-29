import { Location } from "./location";

describe("Location.hasBeenCreatedInLastMonths", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it("compares with the same day some months ago", () => {
        vi.setSystemTime(new Date(2026, 5, 15, 12));
        expect(isNew(new Date(2026, 2, 16))).toBe(true);
        expect(isNew(new Date(2026, 2, 14))).toBe(false);
    });

    it("uses the last day of a shorter month", () => {
        vi.setSystemTime(new Date(2026, 4, 31, 12)); // There is no 31 February.
        expect(isNew(new Date(2026, 2, 1))).toBe(true);
        expect(isNew(new Date(2026, 1, 28))).toBe(false);
    });

    it("goes back into the previous year", () => {
        vi.setSystemTime(new Date(2026, 0, 15, 12));
        expect(isNew(new Date(2025, 9, 16))).toBe(true);
        expect(isNew(new Date(2025, 9, 14))).toBe(false);
    });

    it("is false without a creation date", () => {
        expect(isNew(undefined)).toBe(false);
    });
});

function isNew(dateCreated: Date | undefined): boolean {
    return Location.prototype.hasBeenCreatedInLastMonths.call({ dateCreated } as Location, 3);
}
