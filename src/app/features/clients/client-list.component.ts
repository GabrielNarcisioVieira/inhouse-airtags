import { Component, OnInit } from '@angular/core';
import { ClientService } from '../../core/services/client.service';
import { ClientModel } from '../../core/models/client.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-client-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './client-list.component.html'
})
export class ClientListComponent implements OnInit {
  clients: ClientModel[] = [];
  newClient: ClientModel = { name: '', email: '' };

  constructor(private clientService: ClientService) { }

  async ngOnInit() {
    this.clients = await this.clientService.getAll();
  }

  async addClient() {
    if (!this.newClient.name?.trim() || !this.newClient.email?.trim()) {
      alert('Por favor, preencha todos os campos antes de adicionar!');
      return;
    }

    this.clients = await this.clientService.getAll();

    if (!this.clients.find(c => c.email === this.newClient.email)) {
      await this.clientService.add(this.newClient);
      this.clients = await this.clientService.getAll();
      this.newClient = { name: '', email: '' };
    } else {
      alert('Já existe um cliente com este e-mail!');
    }
  }

  async deleteClient(email: string) {
    await this.clientService.delete(email);
    this.clients = await this.clientService.getAll();
  }
}
