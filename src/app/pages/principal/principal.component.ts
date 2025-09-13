import { Component, inject, signal, SimpleChanges } from '@angular/core';
import { Client } from '../../shared/models/Client';
import { ClientesService } from '../../shared/services/client.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClientComponent } from "../client/client.component";
import { AuthService } from '../../shared/services/auth.service';



@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [CommonModule, RouterModule, ClientComponent],
  templateUrl: './principal.component.html',
  styleUrl: './principal.component.css'
})
export class PrincipalComponent {

  private authService = inject(AuthService);
  clients = signal<Client[]>([]);
  private clientService = inject(ClientesService);
  puedeEliminar = false;

  constructor(){
    this.puedeEliminar = this.authService.hasRole(['fullcontrol']);

  }

  ngOnInit(): void {
    this.getclients();
    //this.getCategories();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.getclients()

  }

  private getclients() {
    this.clientService.getAll()
      .subscribe({
        next: (clients) => {
          this.clients.set(clients);
        },
        error: () => {

        }
      })
  }


  deleteClient(id: string | undefined) {
    if (!id) return;
    if (!this.puedeEliminar) {
    alert('❌ No tienes permisos para eliminar este cliente');
    return;
  }

    this.clientService.delete(id).subscribe({
      next: () => {
        const actualizados = this.clients().filter(c => c._id !== id);
        this.clients.set(actualizados);

        alert('Cliente eliminado correctamente');
      }
    });



  }



}
