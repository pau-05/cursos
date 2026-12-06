import { Routes } from '@angular/router';
import { CursosPageComponent } from './features/cursos/components/cursos-page/cursos-page.component';

export const routes: Routes = [
        {
        path: 'cursos',
        component: CursosPageComponent
    },
    {
        path: '',
        redirectTo: 'cursos',
        pathMatch: 'full'
    }
];
