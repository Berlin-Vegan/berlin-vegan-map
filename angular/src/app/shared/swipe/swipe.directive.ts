import { Directive, output } from "@angular/core";

const minDistancePx = 90;
const minVelocityPxPerMs = 0.7;

/** Emits horizontal swipes by touch or pen. Vertical panning stays with the browser. */
@Directive({
    selector: "[appSwipe]",
    host: {
        "[style.touch-action]": "'pan-y'",
        "(pointerdown)": "onPointerDown($event)",
        "(pointerup)": "onPointerUp($event)",
        "(pointercancel)": "start = undefined",
    },
})
export class SwipeDirective {
    readonly swipeLeft = output<void>();
    readonly swipeRight = output<void>();

    protected start?: PointerEvent;

    protected onPointerDown(event: PointerEvent) {
        // A second finger makes it a pinch, not a swipe.
        this.start = event.isPrimary && event.pointerType !== "mouse" ? event : undefined;
    }

    protected onPointerUp(event: PointerEvent) {
        const start = this.start;
        this.start = undefined;
        if (!start || start.pointerId !== event.pointerId) {
            return;
        }
        const deltaX = event.clientX - start.clientX;
        const distance = Math.abs(deltaX);
        const isHorizontal = distance > Math.abs(event.clientY - start.clientY);
        const velocity = distance / (event.timeStamp - start.timeStamp);

        if (isHorizontal && distance >= minDistancePx && velocity >= minVelocityPxPerMs) {
            (deltaX < 0 ? this.swipeLeft : this.swipeRight).emit();
        }
    }
}
