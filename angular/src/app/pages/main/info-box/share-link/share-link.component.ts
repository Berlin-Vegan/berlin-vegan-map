import { Component, ElementRef, viewChild, input } from "@angular/core";
import { MatMenuTrigger, MatMenu, MatMenuItem } from "@angular/material/menu";

// TODO: Move to library
@Component({
    selector: "app-share-link",
    templateUrl: "./share-link.component.html",
    styleUrl: "./share-link.component.scss",
    imports: [MatMenuTrigger, MatMenu, MatMenuItem]
})
export class ShareLinkComponent {
    readonly title = input.required<string>();
    readonly header = input.required<string>();
    readonly url = input.required<string>();
    readonly clipboardTitle = input.required<string>();

    readonly matMenuTrigger = viewChild.required(MatMenuTrigger);
    readonly input = viewChild.required<ElementRef>("input");

    onMatButtonClick() {
        this.input().nativeElement.select();
    }

    onClipboardClick() {
        this.input().nativeElement.select();
        const success = document.execCommand("copy");
        if (!success) {
            alert("Could not copy text to clipboard.");
        }
        this.matMenuTrigger().closeMenu();
    }
}
