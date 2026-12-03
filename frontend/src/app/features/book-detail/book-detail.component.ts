import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BookService } from '../../core/services/book.service';
import { LoanService } from '../../core/services/loan.service';
import { Book } from '../../core/models/book.model';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule
  ],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.scss',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(12px)' }),
        animate('450ms ease', style({ opacity: 1, transform: 'none' }))
      ])
    ])
  ]
})
export class BookDetailComponent implements OnInit {
  book: Book | null = null;
  loading = true;
  errorMessage = '';
  borrowerName = '';
  borrowing = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService,
    private loanService: LoanService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.errorMessage = 'Identifiant invalide.';
      this.loading = false;
      return;
    }
    this.load(id);
  }

  load(id: number): void {
    this.loading = true;
    this.bookService.getBook(id).subscribe({
      next: (book) => {
        this.book = book;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Livre introuvable.';
      }
    });
  }

  deleteBook(): void {
    if (!this.book?.id || !confirm(`Supprimer « ${this.book.title} » ?`)) {
      return;
    }
    this.bookService.deleteBook(this.book.id).subscribe({
      next: () => {
        this.snackBar.open('Livre supprimé', 'OK', { duration: 2500 });
        this.router.navigate(['/books']);
      },
      error: (err) => {
        this.snackBar.open(err?.error?.message || 'Suppression impossible', 'Fermer', { duration: 3500 });
      }
    });
  }

  borrow(): void {
    if (!this.book?.id || !this.borrowerName.trim()) {
      return;
    }
    this.borrowing = true;
    this.loanService.borrow(this.book.id, this.borrowerName.trim()).subscribe({
      next: () => {
        this.borrowing = false;
        this.snackBar.open('Emprunt enregistré', 'OK', { duration: 2500 });
        this.load(this.book!.id!);
        this.borrowerName = '';
      },
      error: (err) => {
        this.borrowing = false;
        this.snackBar.open(err?.error?.message || 'Emprunt impossible', 'Fermer', { duration: 3500 });
      }
    });
  }
}
