import { Routes } from '@angular/router';
import {HomePage} from './pages/home-page/home-page';
import {DiagnosticRequestPage} from './pages/diagnostic-request-page/diagnostic-request-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'request', component: DiagnosticRequestPage },
  { path: '**', redirectTo: '' }
];
