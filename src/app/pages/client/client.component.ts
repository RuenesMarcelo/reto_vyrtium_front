import { Component, inject } from '@angular/core';
import { Client } from '../../shared/models/Client';
import { ClientesService } from '../../shared/services/client.service';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { Router } from 'express';


@Component({
  selector: 'app-client',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './client.component.html',
  styleUrl: './client.component.css'
})
export class ClientComponent {

  private authService = inject(AuthService);
  puedeEditar = false;


  private clientService = inject(ClientesService);
  private route = inject(ActivatedRoute);
  idCliente: string | null = null;



  constructor() {
    this.idCliente = this.route.snapshot.paramMap.get('id');
    this.puedeEditar = this.authService.hasRole(['fullcontrol']);

    if (this.idCliente) {
      this.clientService.getById(this.idCliente).subscribe(cliente => {
        this.nuevoCliente = cliente;
      });
    }
  }


  //idCliente: string  = "";

  nuevoCliente: Client = {
    nombre: '',
    apellido: '',
    emails: [''],
    direcciones: [''],
    categoria: {
      id: 1,
      nivel: 'Básico'
    }
  };

  /*addClient() {
    this.clientService.create(this.nuevoCliente).subscribe(cliente => {
      this.nuevoCliente = {
        nombre: '',
        apellido: '',
        emails: [''],
        direcciones: [''],
        categoria: { id: 1, nivel: 'Básico' }
      };
    });
  }*/
  saveClient() {
    if (this.idCliente) {

      if (!this.puedeEditar) {
        alert('No tienes permisos para editar');
        return;
      }

      this.clientService.update(this.idCliente!, this.nuevoCliente).subscribe(() => {
        alert('✅ Cliente actualizado');
      });
    } else {
      this.clientService.create(this.nuevoCliente).subscribe(cliente => {
        this.nuevoCliente = {
          nombre: '',
          apellido: '',
          emails: [''],
          direcciones: [''],
          categoria: { id: 1, nivel: 'Básico' }
        };
      });
    }
  }





  updateClient() {
    this.clientService.update(this.idCliente!, this.nuevoCliente).subscribe(() => {
      alert('✅ Cliente actualizado');
      // No navegas aquí, el botón lo hace
    });


  }

}
