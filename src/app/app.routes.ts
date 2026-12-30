import { Routes } from '@angular/router';

import { NotFound } from './error-routing/not-found/not-found';
import { UncaughtError } from './error-routing/error/uncaught-error';
import { IlComponent } from './il/il.component';

export const routes: Routes = [
  { path: '', redirectTo: 'il', pathMatch: 'full' },
  { path: 'error', component: UncaughtError },
  { path: 'il', component: IlComponent, data: { text: 'Il' } },
  { path: '**', component: NotFound } // must always be last
];
