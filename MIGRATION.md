# Migration from Angular 9 to 22

## What changed

* The app uses standalone components, signals, and the block control flow. `app.module.ts` is replaced by
  `app.config.ts` and `app.routes.ts`.
* The app runs without `zone.js`. State that changes outside of template event handlers (timers, promises,
  Google Maps callbacks) must be a signal, otherwise the view does not update.
* Templates are checked with `strictTemplates`.
* ESLint replaces TSLint. Karma and Jasmine are gone, because there were no tests.
* TypeScript stays on 6.0, because Angular 22 does not support TypeScript 7.

## Replaced dependencies

| Removed | Replacement |
| --- | --- |
| `@kolkov/ngx-gallery` | `PictureGalleryComponent` with [PhotoSwipe](https://photoswipe.com/) for the full view |
| `hammerjs`, `hammer-timejs` | `SwipeDirective` (Angular 22 has no `HammerModule`) |
| `moment` | `Date` |
| `@marco-eckstein/js-utils` | `src/app/util/` |
| `@marco-eckstein/angular-lib-common` | `ExternalHrefDirective` |
| `@berlin-vegan/berlin-vegan-data-js` | `src/app/model/native-location.ts` (only types were used) |
| `@marco-eckstein/lighthouse-ignore` | `lighthouse` with `lighthouse.config.mjs` |
| Font Awesome 5 from a CDN | `@fortawesome/fontawesome-free` |
| `env-cmd` and `.env` | not needed, the build works with current OpenSSL versions |

`npm run lighthouse` now writes `lighthouse-report.html`. It does not compare scores with a baseline anymore.

## Open points

Google recommends replacing these APIs, but has not announced an end date:

* `google.maps.Marker` by `AdvancedMarkerElement`. This needs a map ID from the Google Cloud console.
* `google.maps.places.Autocomplete` by `PlaceAutocompleteElement`.
