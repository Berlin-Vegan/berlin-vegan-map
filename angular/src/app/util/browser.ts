export function isPhone(): boolean {
    return /android.+mobile|iphone|ipod/i.test(navigator.userAgent);
}

export function isPhoneOrTablet(): boolean {
    return /android|iphone|ipod|ipad/i.test(navigator.userAgent);
}

/** Path of the base URI without leading and trailing slashes */
export function getBasePath(): string {
    return new URL(document.baseURI).pathname.replace(/^\/+|\/+$/g, "");
}

/** Whether at least one corner of the element is in the viewport and not covered by another element. */
export function isElementVisible(element: Element): boolean {
    const { left, right, top, bottom } = element.getBoundingClientRect();
    return [[left, top], [right, top], [right, bottom], [left, bottom]]
        .some(([x, y]) => element.contains(document.elementFromPoint(x, y)));
}
