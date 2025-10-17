import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MisMantenimientosPageRoutingModule } from './mis-mantenimientos-routing.module';

import { MisMantenimientosPage } from './mis-mantenimientos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MisMantenimientosPageRoutingModule
  ],
  declarations: [MisMantenimientosPage]
})
export class MisMantenimientosPageModule {}
