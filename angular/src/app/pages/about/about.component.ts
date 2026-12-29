import { Component, inject } from "@angular/core";

import { environment } from "../../../environments/environment";
import { versionInfo } from "../../../environments/version-info";
import { I18N } from "../../i18n-provider";
import { HeaderComponent } from "../../shared-components/header/header.component";
import { ExternalHrefDirective } from "../../shared/external-href/external-href.directive";
import { DatePipe } from "@angular/common";

@Component({
    selector: "app-about",
    templateUrl: "./about.component.html",
    styleUrl: "./about.component.scss",
    imports: [HeaderComponent, ExternalHrefDirective, DatePipe]
})
export class AboutComponent {
    readonly i18n = inject(I18N);

    readonly production = environment.production;
    readonly versionInfo = versionInfo;

    get gitHubCommitUrl(): string {
        const vi = this.versionInfo;
        const baseUrl = vi.repositoryUrl.substring(0, vi.repositoryUrl.length - 4); // Remove ".git"
        const sha1 = vi.gitDescription.hash.substring(1); // Remove "g"
        return `${baseUrl}/commit/${sha1}`;
    }
}
