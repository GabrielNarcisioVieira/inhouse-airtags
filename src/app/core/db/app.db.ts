import Dexie, { Table } from 'dexie';
import { ClientModel } from '../models/client.model';
import { DeviceModel } from '../models/device.model';
import { RentalModel } from '../models/rental.model';

export class AppDb extends Dexie {
    clients!: Table<ClientModel, number>;
    devices!: Table<DeviceModel, number>;
    rentals!: Table<RentalModel, number>;

    constructor() {
    super('AppDB');
    this.version(1).stores({
      clients: '++id, name, email',
      devices: '++id, macAddress, name, rented',
      rentals: '++id, clientId, deviceId, start, end, price'
    });
  }
}

export const db = new AppDb();