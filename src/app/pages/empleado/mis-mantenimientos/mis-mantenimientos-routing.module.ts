import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MisMantenimientosPage } from './mis-mantenimientos.page';

const routes: Routes = [
  {
    path: '',
    component: MisMantenimientosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MisMantenimientosPageRoutingModule {}
