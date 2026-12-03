package ma.suptechnology.bibliotheque.controller;

import lombok.RequiredArgsConstructor;
import ma.suptechnology.bibliotheque.entity.Book;
import ma.suptechnology.bibliotheque.service.BookService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Contrôleur REST des livres — endpoints demandés dans le TP.
 */
@RestController
@RequestMapping("/api/books")
@RequiredArgsConstructor
public class BookController {

    private final BookService bookService;

    /** GET /api/books — liste de tous les livres */
    @GetMapping
    public List<Book> getAllBooks() {
        return bookService.findAll();
    }

    /** GET /api/books/available — livres disponibles uniquement */
    @GetMapping("/available")
    public List<Book> getAvailableBooks() {
        return bookService.findAvailable();
    }

    /** GET /api/books/search?author=X — recherche par auteur (avant /{id}) */
    @GetMapping("/search")
    public List<Book> searchByAuthor(@RequestParam String author) {
        return bookService.searchByAuthor(author);
    }

    /** GET /api/books/{id} — détail d'un livre */
    @GetMapping("/{id}")
    public Book getBook(@PathVariable Long id) {
        return bookService.findById(id);
    }

    /** POST /api/books — ajout d'un livre */
    @PostMapping
    public ResponseEntity<Book> createBook(@RequestBody Book book) {
        Book created = bookService.create(book);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    /** PUT /api/books/{id} — modification d'un livre */
    @PutMapping("/{id}")
    public Book updateBook(@PathVariable Long id, @RequestBody Book book) {
        return bookService.update(id, book);
    }

    /** DELETE /api/books/{id} — suppression d'un livre */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id) {
        bookService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
