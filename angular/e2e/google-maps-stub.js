// Stands in for the Google Maps script, so that the tests need neither network nor API key.
// It keeps the markers in window.testMarkers.
(() => {
    class MapsObject {
        constructor(options) { Object.assign(this, options); }
        setMap(map) { this.map = map; }
        getMap() { return this.map; }
        getPosition() { return this.position; }
        setCenter() { }
        setContent() { }
        open() { }
        addListener() { }
    }

    window.testMarkers = [];
    class Marker extends MapsObject {
        constructor(options) {
            super(options);
            window.testMarkers.push(this);
        }
    }

    window.google = {
        maps: {
            Map: MapsObject,
            Marker,
            InfoWindow: MapsObject,
            Geocoder: MapsObject,
            LatLng: class { constructor(lat, lng) { Object.assign(this, { lat, lng }); } },
            Size: class { },
            MapTypeId: { ROADMAP: "roadmap" },
            places: { Autocomplete: MapsObject },
            event: {
                addListener: (target, name, callback) => {
                    (target.listeners ??= {})[name] = callback;
                },
                addListenerOnce: () => { },
                trigger: (target, name) => target.listeners?.[name]?.(),
            },
        },
    };
})();
