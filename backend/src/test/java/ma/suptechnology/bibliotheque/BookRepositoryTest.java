package ma.suptechnology.bibliotheque;

import ma.suptechnology.bibliotheque.entity.Book;
import ma.suptechnology.bibliotheque.repository.BookRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Bonus — tests unitaires du repository Book.
 */
@DataJpaTest
class BookRepositoryTest {

    @Autowired
    private BookRepository bookRepository;

    @Test
    void shouldFindAvailableBooks() {
        bookRepository.save(new Book(null, "Livre A", "Auteur A", "111", 2020, true, null));
        bookRepository.save(new Book(null, "Livre B", "Auteur B", "222", 2021, false, null));

        List<Book> available = bookRepository.findByAvailable(true);

        assertThat(available).hasSize(1);
        assertThat(available.get(0).getTitle()).isEqualTo("Livre A");
    }

    @Test
    void shouldSearchByAuthorIgnoreCase() {
        bookRepository.save(new Book(null, "1984", "George Orwell", "333", 1949, true, null));

        List<Book> result = bookRepository.findByAuthorContainingIgnoreCase("orwell");

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getAuthor()).isEqualTo("George Orwell");
    }
}
