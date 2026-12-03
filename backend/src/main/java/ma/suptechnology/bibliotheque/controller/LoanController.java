package ma.suptechnology.bibliotheque.controller;

import lombok.RequiredArgsConstructor;
import ma.suptechnology.bibliotheque.entity.Loan;
import ma.suptechnology.bibliotheque.service.LoanService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/** Bonus — API d'emprunt / retour de livres */
@RestController
@RequestMapping("/api/loans")
@RequiredArgsConstructor
public class LoanController {

    private final LoanService loanService;

    @GetMapping
    public List<Loan> getAll() {
        return loanService.findAll();
    }

    @GetMapping("/active")
    public List<Loan> getActive() {
        return loanService.findActive();
    }

    @PostMapping("/borrow")
    public ResponseEntity<Loan> borrow(@RequestBody Map<String, Object> body) {
        Long bookId = Long.valueOf(body.get("bookId").toString());
        String borrowerName = body.get("borrowerName").toString();
        Loan loan = loanService.borrow(bookId, borrowerName);
        return ResponseEntity.status(HttpStatus.CREATED).body(loan);
    }

    @PutMapping("/{id}/return")
    public Loan returnBook(@PathVariable Long id) {
        return loanService.returnBook(id);
    }
}
