export class RentalModel {
    constructor(
        public deviceId: number,
        public clientId: number,
        public start: Date,
        public id?: number,
        public end?: Date,
        public price?: number,
    ) { }
}