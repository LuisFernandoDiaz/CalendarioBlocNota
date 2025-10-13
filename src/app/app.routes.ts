import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { CalendarComponent } from './pages/calendar/calendar.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';

export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            { path: '', redirectTo: 'calendar', pathMatch: 'full' },
            { path: 'calendar', component: CalendarComponent }
        ]
    },

    { path: 'login', component: LoginComponent },
    { path: 'registro', component: RegisterComponent },
    { path: 'calendar', component: CalendarComponent },

];
