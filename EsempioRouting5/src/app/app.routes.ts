import { Routes,RouterModule } from '@angular/router';
import { Home } from './component/home/home';
import { Fornitori } from './component/fornitori/fornitori';
import { Fornitore } from './component/fornitore/fornitore';
import { Fornitorestero } from './component/fornitorestero/fornitorestero';
import { Notfound } from './component/notfound/notfound';
import { authGuard } from './auth-guard';
import { authchildGuard } from './authchild-guard';
import { Registra } from './component/registra/registra';

export const routes: Routes = [
    {path: '',component: Home},
    {path: 'fornitori',component: Fornitori, canActivate: [authGuard], canActivateChild: [authchildGuard], children: [
        //{path: ':id',component: Fornitore, outlet: 'esteri'},
        {path: 'fornitori/:id',component: Fornitore, outlet: 'italiani'},
        {path: 'fornitori/:id',component: Fornitorestero, outlet: 'esteri'}
    ]},
    {path: 'registra', component: Registra},
    {path: 'notfound', component: Notfound},
    {path: '**', redirectTo: 'notfound' }
];
