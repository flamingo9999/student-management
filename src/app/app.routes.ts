import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { AttendanceComponent } from './attendance/attendance';
import { QrcodeComponent } from './qr-code/qr-code';
import { RegisterComponent } from './register/register';

export const appRoutes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'attendance', component: AttendanceComponent },
  { path: 'qr-code', component: QrcodeComponent },
  { path: '', redirectTo: '/login', pathMatch: "full" }
];