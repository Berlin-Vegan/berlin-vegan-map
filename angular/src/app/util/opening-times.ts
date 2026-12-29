import { DayOfWeek } from "../model/day-of-week";
import { TimeInterval } from "../model/time-interval";

/**
 * Whether a location is open at a weekday and time. Without a time, any opening on that day counts.
 *
 * An interval that ends before it begins extends into the next day. Equal begin and end mean open all day.
 *
 * @param intervals one entry per weekday, starting with Sunday, null = closed
 */
export function isOpen(intervals: (TimeInterval | null)[], day: DayOfWeek, time?: Date): boolean {
    const today = intervals[day];
    if (!time) {
        return !!today;
    }
    const now = minuteOfDay(time);
    if (today) {
        const begin = minuteOfDay(today.begin);
        const end = minuteOfDay(today.end);
        if (begin === end || (now >= begin && (now < end || end < begin))) {
            return true;
        }
    }
    const yesterday = intervals[(day + 6) % 7];
    if (yesterday) {
        const end = minuteOfDay(yesterday.end);
        return end < minuteOfDay(yesterday.begin) && now < end;
    }
    return false;
}

function minuteOfDay(date: Date): number {
    return date.getHours() * 60 + date.getMinutes();
}
