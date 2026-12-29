import { keys } from "./local-storage-keys";
import { getItem } from "./local-storage-wrapper";
import { Language } from "./model/language";

/** The language of this page view. Changing it requires a reload. */
export const language: Language = getLanguage();

function getLanguage(): Language {
    const language =
        new URLSearchParams(window.location.search).get("lang")
        || getItem(keys.language)
        || "de";

    if (language === "en" || language === "de") {
        return language;
    }
    alert(`Illegal value '${language}' for language. Expected 'en' or 'de'. Defaulting to 'en'.`);
    return "en";
}
