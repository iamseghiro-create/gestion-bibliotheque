package ma.suptechnology.bibliotheque.service;

import lombok.RequiredArgsConstructor;
import ma.suptechnology.bibliotheque.entity.Book;
import ma.suptechnology.bibliotheque.entity.Category;
import ma.suptechnology.bibliotheque.exception.ResourceNotFoundException;
import ma.suptechnology.bibliotheque.repository.BookRepository;
import ma.suptechnology.bibliotheque.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class BookService {

    private final BookRepository bookRepository;
    private final CategoryRepository categoryRepository;

    @Transactional(readOnly = true)
    public List<Book> findAll() {
        return bookRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Book> findAvailable() {
        return bookRepository.findByAvailable(true);
    }

    @Transactional(readOnly = true)
    public Book findById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Livre introuvable avec l'id : " + id));
    }

    public Book create(Book book) {
        book.setId(null);
        resolveCategory(book);
        return bookRepository.save(book);
    }

    public Book update(Long id, Book details) {
        Book existing = findById(id);
        existing.setTitle(details.getTitle());
        existing.setAuthor(details.getAuthor());
        existing.setIsbn(details.getIsbn());
        existing.setPublicationYear(details.getPublicationYear());
        existing.setAvailable(details.isAvailable());
        existing.setCategory(details.getCategory());
        resolveCategory(existing);
        return bookRepository.save(existing);
    }

    public void delete(Long id) {
        Book book = findById(id);
        bookRepository.delete(book);
    }

    @Transactional(readOnly = true)
    public List<Book> searchByAuthor(String author) {
        return bookRepository.findByAuthorContainingIgnoreCase(author);
    }

    /** Si la catégorie est envoyée avec un id, on la rattache depuis la BDD. */
    private void resolveCategory(Book book) {
        if (book.getCategory() != null && book.getCategory().getId() != null) {
            Category category = categoryRepository.findById(book.getCategory().getId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Catégorie introuvable avec l'id : " + book.getCategory().getId()));
            book.setCategory(category);
        }
    }
}
