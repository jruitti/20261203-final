import {Routes} from '@angular/router';
import {TurnosPageComponent} from './turnos/pages/turnos-page/turnos-page.component';
import {TurnoCreateEditPageComponent} from './turnos/pages/turno-create-edit-page/turno-create-edit-page.component';

export const routes: Routes = [
  {
    path: '',
    component: TurnosPageComponent
  },
  {
    path: 'turno/create',
    component: TurnoCreateEditPageComponent
  },
  {
    path: 'turno/edit/:id',
    component: TurnoCreateEditPageComponent
  },
  {
    path: '**',
    redirectTo: ''
  }];
