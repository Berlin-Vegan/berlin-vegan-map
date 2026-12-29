import { afterNextRender, Component, computed, ElementRef, inject, Injector, signal, viewChild } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { ActivatedRoute } from "@angular/router";
import { switchMap } from "rxjs/operators";

import { ConfigurationService } from "../../configuration.service";
import { I18N } from "../../i18n-provider";
import { language } from "../../language";
import { LocalStorageService } from "../../local-storage.service";
import { LocationService } from "../../location.service";
import { GastroQuery } from "../../model/gastro-query";
import { Location } from "../../model/location";
import { Place } from "../../model/place";
import { ShoppingQuery } from "../../model/shopping-query";
import { SearchService } from "../../search.service";
import { isPhoneOrTablet } from "../../util/browser";

import { GoogleMapComponent } from "./google-map/google-map.component";
import { ResultsListComponent } from "./results-list/results-list.component";
import { SearchComponent } from "./search/search.component";
import { HeaderComponent } from "../../shared-components/header/header.component";
import { SwipeDirective } from "../../shared/swipe/swipe.directive";
import { SortComponent } from "./sort/sort.component";
import { StatisticsComponent } from "./statistics/statistics.component";
import { InfoBoxComponent } from "./info-box/info-box.component";

@Component({
    selector: "app-main",
    templateUrl: "./main.component.html",
    styleUrl: "./main.component.scss",
    imports: [HeaderComponent, SwipeDirective, SearchComponent, SortComponent, StatisticsComponent, ResultsListComponent, GoogleMapComponent, InfoBoxComponent]
})
export class MainComponent {
    readonly i18n = inject(I18N);
    private readonly route = inject(ActivatedRoute);
    private readonly locationService = inject(LocationService);
    private readonly searchService = inject(SearchService);
    private readonly configurationService = inject(ConfigurationService);
    private readonly localStorageService = inject(LocalStorageService);
    private readonly injector = inject(Injector);

    private readonly resultsListComponent = viewChild(ResultsListComponent);
    private readonly googleMapComponent = viewChild.required(GoogleMapComponent);
    private readonly preSearchDiv = viewChild.required<ElementRef<HTMLElement>>("preSearchDiv");

    protected readonly allLocations = signal<Location[]>([]);
    /** The query gets modified in place, so each set() counts as a change. */
    protected readonly query = signal<GastroQuery | ShoppingQuery | undefined>(undefined, { equal: () => false });
    protected readonly filteredLocations = computed(() => {
        const query = this.query();
        return query ?
            this.allLocations()
                .filter(it => this.searchService.isResult(it, query))
                .sort(this.getSortFunction(query))
            :
            [];
    });
    protected readonly selectedLocation = signal<Location | null>(null);
    protected readonly fullMapView = this.configurationService.fullMapView;
    private readonly hasMobileSize = this.configurationService.hasMobileSize;

    constructor() {
        // Results that arrive after the user has left the page are dropped.
        this.route.url
            .pipe(switchMap(url => this.load(url[0].path)), takeUntilDestroyed())
            .subscribe(({ locations, query }) => {
                this.allLocations.set(locations);
                this.query.set(query);
                if (query.distance.place) {
                    this.googleMapComponent().selectCoordinates();
                }
            });
    }

    private async load(path: string) {
        const isGastro = path === "gastro";
        const locations: Location[] = await (isGastro ?
            this.locationService.getGastroLocations()
            :
            this.locationService.getShoppingLocations());
        return { locations, query: this.getInitialQuery(isGastro) };
    }

    private getInitialQuery(isGastro: boolean): GastroQuery | ShoppingQuery {
        const initialQuery = this.localStorageService.settings.rememberLastQuery ?
            (isGastro ? this.localStorageService.gastroQuery : this.localStorageService.shoppingQuery)
            :
            (isGastro ? new GastroQuery() : new ShoppingQuery());
        if (!initialQuery.storedAt && isPhoneOrTablet()) {
            initialQuery.distance.place = new Place({ isCurrent: true });
            initialQuery.sortOrder = "distance";
        }
        return initialQuery;
    }

    onSwipeLeft() {
        if (this.hasMobileSize()) {
            this.fullMapView.set(true);
        }
    }

    onSwipeRight() {
        if (this.hasMobileSize()) {
            this.fullMapView.set(false);
        }
    }

    onQueryChange(query: GastroQuery | ShoppingQuery) {
        this.query.set(query);
        if (this.localStorageService.settings.rememberLastQuery) {
            if (query instanceof GastroQuery) {
                this.localStorageService.saveGastroQuery();
            } else {
                this.localStorageService.saveShoppingQuery();
            }
        }
    }

    onLocationSelectInResultsList(location: Location, center: boolean) {
        if (this.hasMobileSize()) {
            this.fullMapView.set(true);
        }
        this.googleMapComponent().selectLocation(location, center);
        this.selectedLocation.set(location);
    }

    onLocationCenterInInfoBox(location: Location) {
        this.googleMapComponent().selectLocation(location, true);
    }

    onLocationSelectInGoogleMap(location: Location) {
        this.resultsListComponent()?.makeVisible(location);
        this.selectedLocation.set(location);
    }

    scrollSearchIntoView() {
        this.fullMapView.set(false);
        afterNextRender(() => this.preSearchDiv().nativeElement.scrollIntoView(), { injector: this.injector });
    }

    enableFullMapView() {
        this.fullMapView.set(true);
    }

    onPlaceHighlightRequest(manual: boolean) {
        if (manual && this.hasMobileSize()) {
            this.fullMapView.set(true);
        }
        this.selectedLocation.set(null);
        this.googleMapComponent().selectCoordinates();
    }

    onInfoBoxClose() {
        this.selectedLocation.set(null);
    }

    private getSortFunction(query: GastroQuery | ShoppingQuery): (a: Location, b: Location) => number {
        const coordinates = query.distance.place?.coordinates;
        switch (query.sortOrder) {
            case "name":
                return (a, b) => a.name.localeCompare(b.name, language);
            case "distance":
                return (a, b) => coordinates ?
                    a.getDistanceToCoordinatesInKm(coordinates) - b.getDistanceToCoordinatesInKm(coordinates)
                    :
                    0;
        }
    }
}
