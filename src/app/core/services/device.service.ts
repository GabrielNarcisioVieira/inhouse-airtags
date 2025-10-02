import { Injectable } from "@angular/core";
import { DeviceModel } from "../models/device.model";
import { db } from "../db/app.db";

@Injectable({ providedIn: 'root' })
export class DeviceService {
    getAll() {
        return db.devices.toArray();
    }

    getAvailable() {
        return db.devices.where('rented').equals(0).toArray(); 
    }

    add(device: Omit<DeviceModel, 'id'>) {
        return db.devices.add({ ...device, rented: false });
    }

    update(id: string, device: Partial<DeviceModel>) {
        return db.devices.update(Number(id), device);
    }

    delete(id: number) {
        return db.devices.delete(id);
    }
}