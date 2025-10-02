import { Component, OnInit } from '@angular/core';
import { DeviceService } from '../../core/services/device.service';
import { DeviceModel } from '../../core/models/device.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-device-list',
  imports: [FormsModule, CommonModule],
  templateUrl: './device-list.component.html'
})
export class DeviceListComponent implements OnInit {
  devices: DeviceModel[] = [];
  newDevice: DeviceModel = { macAddress: '', name: '', rented: false };

  constructor(private deviceService: DeviceService) { }

  async ngOnInit() {
    this.devices = await this.deviceService.getAll();
  }

  async addDevice() {
    if (!this.newDevice.macAddress?.trim() || !this.newDevice.name?.trim()) {
      alert('Por favor, preencha todos os campos antes de adicionar o device!');
      return;
    }

    this.devices = await this.deviceService.getAll();
    if (this.devices.find(d => d.macAddress === this.newDevice.macAddress)) {
      alert('Já existe um device cadastrado com este MAC Address!');
      return;
    }

    await this.deviceService.add({ ...this.newDevice, rented: false });
    this.devices = await this.deviceService.getAll();
    this.newDevice = { macAddress: '', name: '', rented: false };
  }


  async deleteDevice(id: number) {
    await this.deviceService.delete(id);
    this.devices = await this.deviceService.getAll();
  }
}