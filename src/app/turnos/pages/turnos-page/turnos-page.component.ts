import {Component, OnInit} from '@angular/core';
import {Turno} from '../../interfaces/turno.interface';
import {TurnosService} from '../../services/turnos.service';
import {Router} from '@angular/router';
import {TurnosTableComponent} from '../../components/turnos-table/turnos-table.component';

@Component({
  selector: 'app-turnos-page',
  imports: [
    TurnosTableComponent
  ],
  templateUrl: './turnos-page.component.html',
  styleUrl: './turnos-page.component.scss'
})
export class TurnosPageComponent implements OnInit {

  public turnos: Turno[] = [];

  constructor(private turnosService: TurnosService,
              private router: Router) {
  }

  ngOnInit(): void {
    this.turnosService.getTurnos().subscribe(turnos => this.turnos = turnos);
  }

  onAdd() {
    this.router.navigate(['turno', 'create']);
  }

  deleteTurno(turno: Turno) {
    // TODO: Implementar eliminar turno, invocar al servicio
  }

}
