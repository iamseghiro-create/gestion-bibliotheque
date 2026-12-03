package ma.suptechnology.bibliotheque.service;

import lombok.RequiredArgsConstructor;
import ma.suptechnology.bibliotheque.entity.Book;
import ma.suptechnology.bibliotheque.entity.Loan;
import ma.suptechnology.bibliotheque.exception.ResourceNotFoundException;
import ma.suptechnology.bibliotheque.repository.BookRepository;
import ma.suptechnology.bibliotheque.repository.LoanRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class LoanService {

    private final LoanRepository loanRepository;
    private final BookRepository bookRepository;

    @Transactional(readOnly = true)
    public List<Loan> findAll() {
        return loanRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Loan> findActive() {
        return loanRepository.findByActiveTrue();
    }

    public Loan borrow(Long bookId, String borrowerName) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Livre introuvable avec l'id : " + bookId));

        if (!book.isAvailable()) {
            throw new IllegalStateException("Ce livre n'est pas disponible pour l'emprunt.");
        }

        book.setAvailable(false);
        bookRepository.save(book);

        Loan loan = new Loan();
        loan.setBook(book);
        loan.setBorrowerName(borrowerName);
        loan.setLoanDate(LocalDate.now());
        loan.setActive(true);
        return loanRepository.save(loan);
    }

    public Loan returnBook(Long loanId) {
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new ResourceNotFoundException("Emprunt introuvable avec l'id : " + loanId));

        if (!loan.isActive()) {
            throw new IllegalStateException("Cet emprunt est déjà clôturé.");
        }

        loan.setActive(false);
        loan.setReturnDate(LocalDate.now());

        Book book = loan.getBook();
        book.setAvailable(true);
        bookRepository.save(book);

        return loanRepository.save(loan);
    }
}
