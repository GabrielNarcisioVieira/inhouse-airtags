import { Routes } from '@angular/router';
import { ClientListComponent } from './features/clients/client-list.component';
import { DeviceListComponent } from './features/devices/device-list-component';
import { RentalListComponent } from './features/rentals/rental-list.component';

export const routes: Routes = [
    { path: 'clients', component: ClientListComponent },
    { path: 'devices', component: DeviceListComponent },
    { path: 'rentals', component: RentalListComponent },
    { path: '', redirectTo: 'clients', pathMatch: 'full' }
];
