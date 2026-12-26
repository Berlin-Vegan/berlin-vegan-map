import { Coordinates } from "./coordinates";

export class Place {

    constructor(props: any = null) {
        if (props) {
            this.coordinates = props.coordinates;
            this.address = props.address;
            this.isCurrent = props.isCurrent;
        }
    }

    coordinates?: Coordinates;
    address?: string;
    isCurrent: boolean;
}
