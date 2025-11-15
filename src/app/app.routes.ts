import { Routes } from '@angular/router';
import { DetailsComponent } from './components/details/details-view';
import { TableComponent } from './components/table/table-view';

export const routes: Routes = [
    {path: '', component: TableComponent},
    { path: 'details/:id', component: DetailsComponent },
    {path: '**', redirectTo:''}
];
