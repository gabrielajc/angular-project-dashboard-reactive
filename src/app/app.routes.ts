import { Routes } from '@angular/router';
import { FormConfigComponent } from './form-config/form-config.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
   { path: 'config', component: FormConfigComponent},
   { path: 'dashboard', component: DashboardComponent},
   { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];
