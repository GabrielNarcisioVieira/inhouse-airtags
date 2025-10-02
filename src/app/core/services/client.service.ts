import { Injectable } from "@angular/core";
import { ClientModel } from "../models/client.model";
import { db } from "../db/app.db";

@Injectable({ providedIn: 'root' })
export class ClientService {
    getAll() {
        return db.clients.toArray();
    }

    getById(id: number) {
        return db.clients.get(id);
    }

    add(client: ClientModel) {
        return db.clients.add(client);
    }

    update(id: number, client: Partial<ClientModel>) {
        return db.clients.update(id, client);
    }

    delete(email: string) {
        return db.clients.where('email').equals(email).delete();
    }
}