package ma.suptechnology.bibliotheque.controller;

import lombok.RequiredArgsConstructor;
import ma.suptechnology.bibliotheque.entity.Category;
import ma.suptechnology.bibliotheque.exception.ResourceNotFoundException;
import ma.suptechnology.bibliotheque.repository.CategoryRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Bonus — API des catégories */
@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryRepository categoryRepository;

    @GetMapping
    public List<Category> getAll() {
        return categoryRepository.findAll();
    }

    @GetMapping("/{id}")
    public Category getOne(@PathVariable Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Catégorie introuvable avec l'id : " + id));
    }

    @PostMapping
    public ResponseEntity<Category> create(@RequestBody Category category) {
        category.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(categoryRepository.save(category));
    }

    @PutMapping("/{id}")
    public Category update(@PathVariable Long id, @RequestBody Category details) {
        Category existing = getOne(id);
        existing.setName(details.getName());
        existing.setDescription(details.getDescription());
        return categoryRepository.save(existing);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        Category existing = getOne(id);
        categoryRepository.delete(existing);
        return ResponseEntity.noContent().build();
    }
}
