import { Injectable } from "@angular/core";
import { db } from "../db/app.db";
import { RentalModel } from "../models/rental.model";

@Injectable({ providedIn: 'root' })
export class RentalService {
    private readonly pricePerMinute = 0.52;

    async startRental(clientId: number, deviceId: number) {
        const start = new Date();

        const devices = await db.devices.where('macAddress').equals(deviceId).toArray();
        if (!devices || devices.length == 0) {
            throw new Error('Device não existe.');
        }

        const device = devices[0];

        if (!device || device.rented) {
            throw new Error('Device já está alugado.');
        }

        await db.devices.update(deviceId, { rented: true });
        const id = await db.rentals.add({ clientId, deviceId, start });
        return id;
    }

    async endRental(rentalValue: RentalModel) {
        const rentals = await db.rentals
            .where('clientId')
            .equals(rentalValue.clientId)
            .and(r => r.deviceId === rentalValue.deviceId && !r.end)
            .toArray();

        if (!rentals.length) return;

        const rental = rentals[0];
        const end = new Date();
        const minutes = Math.ceil((end.getTime() - new Date(rental.start).getTime()) / 60000);
        const price = minutes * this.pricePerMinute;

        await db.devices.update(rental.deviceId, { rented: false });
        await db.rentals.update(rental.id!, { end, price });
        return { ...rental, end, price };
    }

    getAll() {
        return db.rentals.toArray();
    }
}
