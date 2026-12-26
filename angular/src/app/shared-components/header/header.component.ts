import { Component, inject, output, input } from "@angular/core";
import { Router, RouterLinkActive, RouterLink } from "@angular/router";
import { environment } from "src/environments/environment";

import { ConfigurationService } from "../../configuration.service";
import { I18N } from "../../i18n-provider";
import { language } from "../../language";
import { LocalStorageService } from "../../local-storage.service";
import { ExternalHrefDirective } from "../../shared/external-href/external-href.directive";
import { MatMenuTrigger, MatMenu, MatMenuItem } from "@angular/material/menu";

@Component({
    selector: "app-header",
    templateUrl: "./header.component.html",
    styleUrl: "./header.component.scss",
    imports: [ExternalHrefDirective, MatMenuTrigger, MatMenu, MatMenuItem, RouterLinkActive, RouterLink]
})
export class HeaderComponent {
    readonly i18n = inject(I18N);
    private readonly router = inject(Router);
    readonly localStorageService = inject(LocalStorageService);
    private readonly configurationService = inject(ConfigurationService);

    readonly searchButtonIsDisabled = input(true);
    readonly fullMapViewButtonIsDisabled = input(true);
    readonly searchClick = output<void>();
    readonly fullMapViewClick = output<void>();

    protected readonly languages = ["de", "en"] as const;
    protected readonly language = language;
    readonly environment = environment;

    readonly paths = [
        { name: "gastro" as const, faClass: "fa-solid fa-utensils" },
        { name: "shops" as const, faClass: "fa-solid fa-cart-shopping" },
        { name: "settings" as const, faClass: "fa-solid fa-gear" },
        { name: "about" as const, faClass: "fa-solid fa-circle-info" },
    ].filter(it =>
        environment.shoppingLocationsUrl || it.name !== "shops"
    );

    readonly links = [
        {
            name: "reportNewLocation" as const,
            faClass: "fa-solid fa-pen-to-square",
            href: environment.reportNewLocationUrl
        },
        {
            name: "googleListUrl" as const,
            faClass: "fa-solid fa-map-pin",
            href: environment.googleListUrl
        },
    ].filter(it => !!it.href) as { name: "reportNewLocation" | "googleListUrl", faClass: string, href: string }[];

    get pathName() {
        return this.router.url.replace("/", "") as "gastro" | "shops" | "settings" | "about";
    }

    protected readonly hasMobileSize = this.configurationService.hasMobileSize;
}
