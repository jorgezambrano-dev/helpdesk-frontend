import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService, Ticket } from '../../services/ticket.service';
@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [CommonModule, FormsModule], // Permiten usar ngFor y ngModel
  templateUrl: './ticket-form.component.html',
  styleUrls: ['./ticket-form.component.css'],
})
export class TicketFormComponent implements OnInit {
  listaTickets: Ticket[] = [];
  // Modelo inicial vacío para enlazar al HTML
  ticketActual: Ticket = {
    titulo: '',
    descripcion: '',
    categoria: 'Hardware',
    prioridad: 'Media',
    estado: 'Abierto',
  };
  constructor(
    private ticketService: TicketService,
    private cdr: ChangeDetectorRef, // Herramienta para refrescar la pantalla
  ) {}
  // Se ejecuta automáticamente al abrir la página
  ngOnInit(): void {
    this.cargarTickets();
  }
  cargarTickets(): void {
    this.ticketService.obtenerTickets().subscribe((datos) => {
      this.listaTickets = datos;
      this.cdr.detectChanges(); // Refresca la vista al llegar los datos
    });
  }
  guardar(): void {
    if (!this.ticketActual.titulo) return; // Validación de seguridad
    this.ticketService.crearTicket(this.ticketActual).subscribe(() => {
      this.cargarTickets(); // Recargamos la lista
      // Limpiamos los campos del formulario
      this.ticketActual = {
        titulo: '',
        descripcion: '',
        categoria: 'Hardware',
        prioridad: 'Media',
        estado: 'Abierto',
      };
      this.cdr.detectChanges(); // Refrescamos la vista tras limpiar
    });
  }
}
