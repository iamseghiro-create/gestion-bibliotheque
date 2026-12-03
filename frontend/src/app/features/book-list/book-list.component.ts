import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { BookService } from '../../core/services/book.service';
import { Book } from '../../core/models/book.model';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressBarModule,
    MatSnackBarModule,
    MatSelectModule
  ],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss',
  animations: [
    trigger('listAnim', [
      transition(':enter', [
        query('.book-row', [
          style({ opacity: 0, transform: 'translateY(12px)' }),
          stagger(45, [
            animate('380ms cubic-bezier(.2,.8,.2,1)', style({ opacity: 1, transform: 'none' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(8px)' }),
        animate('420ms ease', style({ opacity: 1, transform: 'none' }))
      ])
    ])
  ]
})
export class BookListComponent implements OnInit {
  books: Book[] = [];
  filtered: Book[] = [];
  paged: Book[] = [];
  displayedColumns = ['title', 'author', 'year', 'category', 'status', 'actions'];

  loading = false;
  errorMessage = '';
  searchAuthor = '';
  filterMode: 'all' | 'available' = 'all';

  pageIndex = 0;
  pageSize = 5;

  constructor(
    private bookService: BookService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading = true;
    this.errorMessage = '';

    const request$ = this.filterMode === 'available'
      ? this.bookService.getAvailableBooks()
      : this.bookService.getAllBooks();

    request$.subscribe({
      next: (data) => {
        this.books = data;
        this.applyLocalFilter();
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Impossible de contacter le serveur Spring Boot.';
      }
    });
  }

  search(): void {
    const author = this.searchAuthor.trim();
    if (!author) {
      this.loadBooks();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.bookService.searchByAuthor(author).subscribe({
      next: (data) => {
        this.books = data;
        this.filtered = data;
        this.pageIndex = 0;
        this.updatePage();
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Erreur lors de la recherche.';
      }
    });
  }

  onFilterChange(): void {
    this.searchAuthor = '';
    this.loadBooks();
  }

  applyLocalFilter(): void {
    this.filtered = [...this.books];
    this.pageIndex = 0;
    this.updatePage();
  }

  updatePage(): void {
    const start = this.pageIndex * this.pageSize;
    this.paged = this.filtered.slice(start, start + this.pageSize);
  }

  onPage(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updatePage();
  }

  deleteBook(book: Book): void {
    if (!book.id || !confirm(`Supprimer « ${book.title} » ?`)) {
      return;
    }

    this.bookService.deleteBook(book.id).subscribe({
      next: () => {
        this.snackBar.open('Livre supprimé', 'OK', { duration: 2500 });
        this.loadBooks();
      },
      error: (err) => {
        this.snackBar.open(err?.error?.message || 'Suppression impossible', 'Fermer', { duration: 3500 });
      }
    });
  }
}
