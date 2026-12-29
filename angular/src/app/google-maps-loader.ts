import { language } from "./language";

declare global {
    interface Window {
        onGoogleMapsLoad?: () => void;
    }
}

export function loadGoogleMaps(): Promise<void> {
    return new Promise((resolve, reject) => {
        window.onGoogleMapsLoad = resolve;
        const script = document.createElement("script");
        script.src = "https://maps.googleapis.com/maps/api/js?" + new URLSearchParams({
            v: "3",
            loading: "async",
            callback: "onGoogleMapsLoad",
            libraries: "places,marker,geocoding",
            key: "AIzaSyBTt9G9li1KDLuTn8Czv-m57Ehc6Hl-Hrg",
            language,
            region: language === "en" ? "us" : "de",
        });
        script.async = true;
        script.onerror = () => reject(new Error("Google Maps could not be loaded."));
        document.head.appendChild(script);
    });
}
