import { Pipe, PipeTransform } from "@angular/core";

import { language } from "../../language";

const nbsp = "\xa0"; // Non-breaking space

@Pipe({ name: "kilometer" })
export class KilometerPipe implements PipeTransform {
    transform(number: number): string {
        return number.toFixed(1).replace(".", language === "de" ? "," : ".") + nbsp + "km";
    }
}
