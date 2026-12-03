package ma.suptechnology.bibliotheque.repository;

import ma.suptechnology.bibliotheque.entity.Loan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LoanRepository extends JpaRepository<Loan, Long> {
    List<Loan> findByActiveTrue();
    List<Loan> findByBookId(Long bookId);
}
