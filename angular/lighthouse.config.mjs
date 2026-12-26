export default {
    extends: "lighthouse:default",
    settings: {
        skipAudits: [
            "color-contrast", // White on Berlin-Vegan green. The green is not dark enough, but it is the brand color.
            "geolocation-on-start", // We consciously decided to do this on mobile devices.
        ],
    },
};
