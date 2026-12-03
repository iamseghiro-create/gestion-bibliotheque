import { Routes } from '@angular/router';
import { BookListComponent } from './features/book-list/book-list.component';
import { BookFormComponent } from './features/book-form/book-form.component';
import { BookDetailComponent } from './features/book-detail/book-detail.component';
import { LoanListComponent } from './features/loan-list/loan-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },
  { path: 'books', component: BookListComponent, data: { animation: 'list' } },
  { path: 'books/new', component: BookFormComponent, data: { animation: 'form' } },
  { path: 'books/:id', component: BookDetailComponent, data: { animation: 'detail' } },
  { path: 'books/:id/edit', component: BookFormComponent, data: { animation: 'form' } },
  { path: 'loans', component: LoanListComponent, data: { animation: 'loans' } },
  { path: '**', redirectTo: 'books' }
];
