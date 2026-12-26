import { Component, DestroyRef, inject, input, linkedSignal } from "@angular/core";
import type PhotoSwipe from "photoswipe";
import PhotoSwipeLightbox from "photoswipe/lightbox";

import { I18N } from "../../../../i18n-provider";
import { Picture } from "../../../../model/picture";

@Component({
    selector: "app-picture-gallery",
    templateUrl: "./picture-gallery.component.html",
    styleUrl: "./picture-gallery.component.scss",
})
export class PictureGalleryComponent {
    protected readonly i18n = inject(I18N).gallery;

    readonly pictures = input.required<Picture[]>();
    protected readonly index = linkedSignal({ source: this.pictures, computation: () => 0 });

    private readonly lightbox = new PhotoSwipeLightbox({
        pswpModule: () => import("photoswipe"),
        loop: false,
        showHideAnimationType: "none", // PhotoSwipe ignores destroy() while its opening animation runs.
        closeTitle: this.i18n.close,
        zoomTitle: this.i18n.zoom,
        arrowPrevTitle: this.i18n.previous,
        arrowNextTitle: this.i18n.next,
        errorMsg: this.i18n.error,
    });

    constructor() {
        this.lightbox.on("change", () => this.index.set(this.lightbox.pswp!.currIndex));
        this.lightbox.on("uiRegister", () => this.registerDownloadButton(this.lightbox.pswp!));
        // The full view is attached to the body, so it would outlive this component.
        inject(DestroyRef).onDestroy(() => this.lightbox.destroy());
    }

    openFullView() {
        this.lightbox.loadAndOpen(
            this.index(),
            this.pictures().map(it => ({ src: it.url, width: it.width, height: it.height }))
        );
    }

    private registerDownloadButton(photoSwipe: PhotoSwipe) {
        photoSwipe.ui?.registerElement({
            name: "download",
            order: 8,
            isButton: true,
            tagName: "a",
            title: this.i18n.download,
            html: `<span class="fa-solid fa-circle-down" aria-hidden="true"></span>`,
            onInit: (element: HTMLElement) => {
                const link = element as HTMLAnchorElement;
                link.download = "";
                link.target = "_blank";
                link.rel = "noopener";
                photoSwipe.on("change", () => link.href = photoSwipe.currSlide?.data.src ?? "");
            },
        });
    }
}
