import { Component, OnInit } from "@angular/core";
import { RentalModel } from "../../core/models/rental.model";
import { RentalService } from "../../core/services/rental.service";
import { ClientService } from "../../core/services/client.service";
import { DeviceService } from "../../core/services/device.service";
import { ClientModel } from "../../core/models/client.model";
import { DeviceModel } from "../../core/models/device.model";
import { CommonModule, DatePipe, NgForOf } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-rental-list',
  templateUrl: './rental-list.component.html',
  standalone: true,
  imports: [NgForOf, DatePipe, CommonModule, FormsModule]
})
export class RentalListComponent implements OnInit {
  rentals: RentalModel[] = [];
  clients: ClientModel[] = [];
  devices: DeviceModel[] = [];

  newRental: Partial<RentalModel> = {
    clientId: 0,
    deviceId: 0
  };

  constructor(
    private rentalService: RentalService,
    private clientService: ClientService,
    private deviceService: DeviceService
  ) { }

  async ngOnInit() {
    this.rentals = await this.rentalService.getAll();
    this.clients = await this.clientService.getAll();
    this.devices = await this.deviceService.getAll();
  }

  async startRental() {
    if (!this.newRental.clientId || !this.newRental.deviceId) {
      alert('Selecione cliente e device antes de iniciar o aluguel.');
      return;
    }

    const activeRentals = this.rentals.filter(
      r => r.deviceId === this.newRental.deviceId && !r.end
    );

    if (activeRentals.length > 0) {
      alert('Este device já está alugado para outro cliente.');
      return;
    }

    await this.rentalService.startRental(
      this.newRental.clientId,
      this.newRental.deviceId
    );

    this.rentals = await this.rentalService.getAll();
    this.devices = await this.deviceService.getAll();

    this.newRental = { clientId: 0, deviceId: 0 };
  }

  async endRental(rental: RentalModel) {
    await this.rentalService.endRental(rental);
    this.rentals = await this.rentalService.getAll();
    this.devices = await this.deviceService.getAll();
  }
}
