import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { LoanService } from '../../core/services/loan.service';
import { Loan } from '../../core/models/book.model';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-loan-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatSnackBarModule
  ],
  templateUrl: './loan-list.component.html',
  styleUrl: './loan-list.component.scss',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('420ms ease', style({ opacity: 1, transform: 'none' }))
      ])
    ])
  ]
})
export class LoanListComponent implements OnInit {
  loans: Loan[] = [];
  loading = false;
  errorMessage = '';
  displayedColumns = ['book', 'borrower', 'loanDate', 'returnDate', 'status', 'actions'];

  constructor(
    private loanService: LoanService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.errorMessage = '';
    this.loanService.getAll().subscribe({
      next: (data) => {
        this.loans = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Impossible de charger les emprunts.';
      }
    });
  }

  returnBook(loan: Loan): void {
    if (!loan.id) {
      return;
    }
    this.loanService.returnBook(loan.id).subscribe({
      next: () => {
        this.snackBar.open('Livre rendu', 'OK', { duration: 2500 });
        this.load();
      },
      error: (err) => {
        this.snackBar.open(err?.error?.message || 'Retour impossible', 'Fermer', { duration: 3500 });
      }
    });
  }
}
