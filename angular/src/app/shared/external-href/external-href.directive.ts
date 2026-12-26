import { computed, Directive, input } from "@angular/core";

/** Opens external links in a new tab, unless the link has an explicit target. */
@Directive({
    // eslint-disable-next-line @angular-eslint/directive-selector
    selector: "a[href]",
    host: {
        "[attr.href]": "href()",
        "[attr.target]": "effectiveTarget()",
        "[attr.rel]": "effectiveTarget() === '_blank' ? 'noopener' : null",
    },
})
export class ExternalHrefDirective {
    readonly href = input.required<string | undefined>();
    readonly target = input<string>();

    protected readonly effectiveTarget = computed(() =>
        this.target() ?? (/^https?:\/\//.test(this.href() ?? "") ? "_blank" : null)
    );
}
