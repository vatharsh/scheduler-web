import { Routes } from '@angular/router';
import { SchedulerPageComponent } from './features/scheduler/scheduler-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'scheduler' },
  { path: 'scheduler', component: SchedulerPageComponent }
];
