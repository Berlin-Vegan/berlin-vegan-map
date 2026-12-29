import { Component, ElementRef, inject } from "@angular/core";

/** Adds a clear button to a projected text input. The input needs a placeholder. */
@Component({
    selector: "app-text-clear",
    template: `
        <ng-content select="input"/>
        <button type="button" tabindex="-1" aria-hidden="true" (mousedown)="$event.preventDefault()" (click)="clear()">✕</button>
    `,
    styleUrl: "./text-clear.component.scss",
})
export class TextClearComponent {
    private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

    protected clear() {
        const input = this.element.querySelector("input")!;
        input.value = "";
        input.dispatchEvent(new Event("input"));
        input.focus();
    }
}
