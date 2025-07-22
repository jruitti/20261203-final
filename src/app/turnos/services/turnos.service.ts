import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {Turno} from '../interfaces/turno.interface';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TurnosService {

  private http = inject(HttpClient);

  constructor() {
  }

  getTurnos(): Observable<Turno[]> {
    return this.http.get<Turno[]>('http://localhost:3000/turnos');
  }

  // TODO: Crear metodo para obtener un turno por id

  // TODO: Crear metodo para crear un turno

  // TODO: Crear metodo para actualizar un turno

  // TODO: Crear metodo para eliminar un turno
}
