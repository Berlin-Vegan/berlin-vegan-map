import { getBasePath } from "./util/browser";

const basePath = getBasePath();
const prefix = (basePath ? basePath + ":" : "") + "berlin-vegan-map.";

export const keys = {
    settings: prefix + "settings",
    gastroQuery: prefix + "gastroQuery",
    language: prefix + "lang",
    shoppingQuery: prefix + "shoppingQuery",
};
