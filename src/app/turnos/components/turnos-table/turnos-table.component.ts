import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Turno} from '../../interfaces/turno.interface';
import {Router} from '@angular/router';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'turnos-table',
  imports: [
    NgForOf
  ],
  templateUrl: './turnos-table.component.html',
  styleUrl: './turnos-table.component.scss'
})
export class TurnosTableComponent {

  @Input() turnos!: Turno[];
  @Output() onDeleteTurno = new EventEmitter<Turno>();

  constructor(private router: Router) {
  }

  onEdit(turno: Turno) {
    // TODO: Implementar redireccion a editar turno
  }

  onDelete(turno: Turno) {
    // TODO: Implementar eliminar turno, emitir evento
  }

}
