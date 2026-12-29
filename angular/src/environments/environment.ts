// `ng serve` uses this file. The production build replaces it with `environment.prod.ts`.
// See `fileReplacements` in `angular.json`.

import { environmentDefault } from "./environment-default";

export const environment: typeof environmentDefault = {
    ...environmentDefault
};
