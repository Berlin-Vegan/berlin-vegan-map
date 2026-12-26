import { Language } from "../model/language";
import { TimeInterval } from "../model/time-interval";

export type Translated<T> = T extends { en: string; de: string } ? string : { readonly [K in keyof T]: Translated<T[K]> };

/** Reduces a tree with { en, de } leaves to a tree with strings of one language. */
export function translate<T extends object>(node: T, language: Language): Translated<T>;
export function translate(node: any, language: Language): any {
    return Object.fromEntries(
        Object.entries<any>(node).map(([key, child]) =>
            [key, typeof child.de === "string" ? child[language] : translate(child, language)]
        )
    );
}

export function formatTimeInterval({ begin, end }: TimeInterval, language: Language): string {
    const interval = `${formatTime(begin, language)} – ${formatTime(end, language)}`;
    return language === "en" ? interval : `${interval} Uhr`;
}

function formatTime(date: Date, language: Language): string {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const minutesPostfix = minutes === 0 ? "" : ":" + String(minutes).padStart(2, "0");
    if (language === "de") {
        return hours + minutesPostfix;
    }
    if (minutes === 0 && hours === 0) {
        return "12 midnight";
    }
    if (minutes === 0 && hours === 12) {
        return "12 noon";
    }
    return `${hours % 12 || 12}${minutesPostfix} ${hours < 12 ? "am" : "pm"}`;
}
