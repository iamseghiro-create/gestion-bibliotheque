import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { BookService } from '../../core/services/book.service';
import { CategoryService } from '../../core/services/category.service';
import { Book, Category } from '../../core/models/book.model';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatSnackBarModule
  ],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.scss',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('420ms ease', style({ opacity: 1, transform: 'none' }))
      ])
    ])
  ]
})
export class BookFormComponent implements OnInit {
  categories: Category[] = [];
  loading = false;
  saving = false;
  errorMessage = '';
  editId: number | null = null;
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      author: ['', [Validators.required, Validators.minLength(2)]],
      isbn: [''],
      publicationYear: [new Date().getFullYear(), [Validators.required, Validators.min(1000), Validators.max(2100)]],
      available: [true],
      categoryId: [null as number | null]
    });
  }

  get isEdit(): boolean {
    return this.editId !== null;
  }

  ngOnInit(): void {
    this.categoryService.getAll().subscribe({
      next: (cats) => (this.categories = cats),
      error: () => (this.categories = [])
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam && this.router.url.includes('/edit')) {
      this.editId = Number(idParam);
      this.loadBook(this.editId);
    }
  }

  loadBook(id: number): void {
    this.loading = true;
    this.bookService.getBook(id).subscribe({
      next: (book) => {
        this.form.patchValue({
          title: book.title,
          author: book.author,
          isbn: book.isbn || '',
          publicationYear: book.publicationYear,
          available: book.available,
          categoryId: book.category?.id ?? null
        });
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Livre introuvable.';
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    const book: Book = {
      title: raw.title!.trim(),
      author: raw.author!.trim(),
      isbn: raw.isbn?.trim() || undefined,
      publicationYear: Number(raw.publicationYear),
      available: !!raw.available,
      category: raw.categoryId ? { id: raw.categoryId, name: '' } : null
    };

    this.saving = true;
    this.errorMessage = '';

    const request$ = this.isEdit
      ? this.bookService.updateBook(this.editId!, book)
      : this.bookService.createBook(book);

    request$.subscribe({
      next: (saved) => {
        this.saving = false;
        this.snackBar.open(this.isEdit ? 'Livre mis à jour' : 'Livre ajouté', 'OK', { duration: 2500 });
        this.router.navigate(['/books', saved.id]);
      },
      error: (err) => {
        this.saving = false;
        this.errorMessage = err?.error?.message || 'Enregistrement impossible.';
      }
    });
  }
}
