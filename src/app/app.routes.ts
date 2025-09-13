
import { Routes } from '@angular/router';
import { LoginComponent } from './authentication/components/login/login.component';
import { PrincipalComponent } from './pages/principal/principal.component';
import { AuthGuard } from './shared/guards/guards/auth';
export const routes: Routes = [
    {
        path: '',
        component: LoginComponent
        //component: PrincipalComponent
    },
    {
        path: 'main',
        component: PrincipalComponent
    },
    {
        path: 'client',
        loadComponent: () => import('./pages/client/client.component').then(m => m.ClientComponent),
        canActivate: [AuthGuard],
        data: { roles: ['fullcontrol'] }

    },
    {

        path: 'client/:id',
        loadComponent: () => import('./pages/client/client.component').then(m => m.ClientComponent)
    }
];
