export class DeviceModel{
    constructor(
        public macAddress: string,
        public name: string,
        public rented: boolean = false,
        public id?: number, 
    ) {};
}