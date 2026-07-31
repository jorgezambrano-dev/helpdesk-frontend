import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// Definimos la estructura exacta que tiene nuestro backend en Java
export interface Ticket {
  id?: number;
  titulo: string;
  descripcion: string;
  categoria: string;
  prioridad: string;
  estado: string;
}
@Injectable({ providedIn: 'root' })
export class TicketService {
  // La ruta exacta donde corre nuestro Spring Boot
  private apiUrl = 'https://backend-api-o43d.onrender.com/api/tickets';
  constructor(private http: HttpClient) {}
  // Petición GET: Trae la lista de tickets
  obtenerTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(this.apiUrl);
  }
  // Petición POST: Envía un ticket nuevo
  crearTicket(ticket: Ticket): Observable<Ticket> {
    return this.http.post<Ticket>(this.apiUrl, ticket);
  }
}
