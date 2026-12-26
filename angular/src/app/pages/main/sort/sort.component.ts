import { Component, inject, input, model } from "@angular/core";

import { I18N } from "../../../i18n-provider";
import { SortOrder } from "../../../model/sort-order";
import { FormsModule } from "@angular/forms";

@Component({
    selector: "app-sort",
    templateUrl: "./sort.component.html",
    imports: [FormsModule]
})
export class SortComponent {
    readonly i18n = inject(I18N);

    readonly isDistanceEnabled = input.required<boolean>();
    readonly sortOrder = model.required<SortOrder>();
    id = Math.random().toString();
}
