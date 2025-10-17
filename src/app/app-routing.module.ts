import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)
  },

   {
    path: 'register',
    loadChildren: () => import('./pages/register/register.module').then( m => m.RegisterPageModule)
  },

  {
    path: 'dashboard',
    loadChildren: () => import('./pages/admin/dashboard/dashboard.module').then( m => m.DashboardPageModule)
  },
  {
    path: 'empleados',
    loadChildren: () => import('./pages/admin/empleados/empleados.module').then( m => m.EmpleadosPageModule)
  },
  {
    path: 'equipos',
    loadChildren: () => import('./pages/admin/equipos/equipos.module').then( m => m.EquiposPageModule)
  },
  {
    path: 'salones',
    loadChildren: () => import('./pages/admin/salones/salones.module').then( m => m.SalonesPageModule)
  },
  {
    path: 'reportes',
    loadChildren: () => import('./pages/admin/reportes/reportes.module').then( m => m.ReportesPageModule)
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./pages/empleado/dashboard/dashboard.module').then( m => m.DashboardPageModule)
  },
  {
    path: 'mis-mantenimientos',
    loadChildren: () => import('./pages/empleado/mis-mantenimientos/mis-mantenimientos.module').then( m => m.MisMantenimientosPageModule)
  },
  {
    path: 'registrar-mantenimiento',
    loadChildren: () => import('./pages/empleado/registrar-mantenimiento/registrar-mantenimiento.module').then( m => m.RegistrarMantenimientoPageModule)
  },
 
 
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
