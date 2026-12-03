package ma.suptechnology.bibliotheque.config;

import lombok.RequiredArgsConstructor;
import ma.suptechnology.bibliotheque.entity.Book;
import ma.suptechnology.bibliotheque.entity.Category;
import ma.suptechnology.bibliotheque.repository.BookRepository;
import ma.suptechnology.bibliotheque.repository.CategoryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/**
 * Initialise quelques données de démo au démarrage (si la base est vide).
 */
@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final BookRepository bookRepository;

    @Override
    public void run(String... args) {
        if (bookRepository.count() > 0) {
            return;
        }

        Category roman = categoryRepository.save(new Category(null, "Roman", "Œuvres de fiction narrative"));
        Category science = categoryRepository.save(new Category(null, "Science", "Sciences et vulgarisation"));
        Category histoire = categoryRepository.save(new Category(null, "Histoire", "Récits et essais historiques"));
        Category info = categoryRepository.save(new Category(null, "Informatique", "Programmation et technologies"));

        bookRepository.save(new Book(null, "Le Petit Prince", "Antoine de Saint-Exupéry",
                "978-0156013987", 1943, true, roman));
        bookRepository.save(new Book(null, "1984", "George Orwell",
                "978-0451524935", 1949, true, roman));
        bookRepository.save(new Book(null, "Une brève histoire du temps", "Stephen Hawking",
                "978-0553380163", 1988, true, science));
        bookRepository.save(new Book(null, "Sapiens", "Yuval Noah Harari",
                "978-0062316097", 2011, false, histoire));
        bookRepository.save(new Book(null, "Clean Code", "Robert C. Martin",
                "978-0132350884", 2008, true, info));
        bookRepository.save(new Book(null, "Effective Java", "Joshua Bloch",
                "978-0134685991", 2018, true, info));
        bookRepository.save(new Book(null, "L'Étranger", "Albert Camus",
                "978-0679720201", 1942, true, roman));
        bookRepository.save(new Book(null, "Cosmos", "Carl Sagan",
                "978-0345539434", 1980, true, science));
    }
}
