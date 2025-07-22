import {Component, OnInit} from '@angular/core';
import {CommonModule, NgForOf} from '@angular/common';
import {Turno} from '../../interfaces/turno.interface';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {ActivatedRoute, Params, Router} from '@angular/router';
import {TurnosService} from '../../services/turnos.service';

@Component({
  selector: 'app-turno-create-edit-page',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgForOf
  ],
  templateUrl: './turno-create-edit-page.component.html',
  styleUrl: './turno-create-edit-page.component.scss'
})
export class TurnoCreateEditPageComponent implements OnInit {

  public edit = false;
  public turnoForm!: FormGroup;
  public turno: Turno = {};

  servicios: string[] = ['Corte', 'Color', 'Peinado'];

  constructor(private router: Router,
              private activatedRoute: ActivatedRoute,
              private fb: FormBuilder,
              private turnoService: TurnosService) {
  }

  ngOnInit(): void {
    console.log('Servicios:', this.servicios);

    this.initTurnoForm();
    if (this.router.url.includes('edit')) {
      this.activatedRoute.params.forEach((params: Params) => {
        this.editTurno(params['id']);
      });
    } else {
      this.edit = false;
    }
  }

  private initTurnoForm() {
    // TODO: Inicializar correctamente el formulario
    this.turnoForm = this.fb.group({
      cliente: [''],
      servicio: [''],
      fecha: [''],
      hora: [''],
      observaciones: ['']
    });
  }

  private editTurno(id: string) {
    this.edit = true;

    // TODO: Obtener turno por id
    // TODO: Llenar formulario con turno [fillTurnoForm(turno)]
  }

  private fillTurnoForm(turno: Turno) {
    this.turnoForm.patchValue(turno);
  }

  public onSubmit() {
    if (this.turnoForm.invalid) {
      this.turnoForm.markAllAsTouched();
      return;
    }

    this.mapFormAObjeto();

    if (this.edit && this.turnoForm.get('id')!.value !== null) {
      // TODO: Invocar el metodo updateTurno del servicio y redirigir a la lista de turnos
    } else {
      // create
      const {id, ...turnoSinID} = this.turno; // Elimina el campo 'id' para que json-server lo turnogenere
      // TODO: Invocar el metodo createTurno del servicio y redirigir a la lista de turnos
    }
  }

  private mapFormAObjeto() {
    this.turno = this.turnoForm.getRawValue() as Turno;
  }

}
