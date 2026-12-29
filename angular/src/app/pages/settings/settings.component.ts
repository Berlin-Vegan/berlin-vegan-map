import { Component, inject } from "@angular/core";

import { I18N } from "../../i18n-provider";
import { isLocalStorageAvailable } from "../../local-storage-wrapper";
import { LocalStorageService } from "../../local-storage.service";
import { Settings } from "../../model/settings";
import { HeaderComponent } from "../../shared-components/header/header.component";
import { FormsModule } from "@angular/forms";

@Component({
    selector: "app-settings",
    templateUrl: "./settings.component.html",
    imports: [HeaderComponent, FormsModule]
})
export class SettingsComponent {
    readonly i18n = inject(I18N);
    readonly localStorageService = inject(LocalStorageService);

    readonly isLocalStorageAvailable = isLocalStorageAvailable();
    private lastValidMonthsNew = this.localStorageService.settings.monthsNew;

    onSettingsChange() {
        if (this.isMonthsNewValid) {
            this.lastValidMonthsNew = this.localStorageService.settings.monthsNew;
            this.localStorageService.saveSettings();
        } else {
            this.localStorageService.settings.monthsNew = this.lastValidMonthsNew;
        }
    }

    private get isMonthsNewValid(): boolean {
        const value = this.localStorageService.settings.monthsNew;
        return value === Math.floor(value) && value > 0;
    }

    onRememberLastQueryChange() {
        if (!this.localStorageService.settings.rememberLastQuery) {
            if (confirm(this.i18n.settings.deleteQueriesConfirmation)) {
                this.localStorageService.deleteQueries();
            }
        }
    }

    onResetButtonClick() {
        Object.assign(this.localStorageService.settings, new Settings());
        this.localStorageService.saveSettings();
    }
}
