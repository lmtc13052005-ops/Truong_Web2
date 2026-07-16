package com.rainbowforest.productcatalogservice.controller;

import com.rainbowforest.productcatalogservice.entity.NewsCategory;
import com.rainbowforest.productcatalogservice.service.NewsCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/news/categories")
public class NewsCategoryController {

    @Autowired
    private NewsCategoryService categoryService;

    @GetMapping
    public ResponseEntity<List<NewsCategory>> getAllCategories() {
        return ResponseEntity.ok(categoryService.getAllCategories());
    }

    @PostMapping
    public ResponseEntity<NewsCategory> createCategory(@RequestBody NewsCategory category) {
        return ResponseEntity.ok(categoryService.saveCategory(category));
    }

    @PutMapping("/{id}")
    public ResponseEntity<NewsCategory> updateCategory(@PathVariable Long id, @RequestBody NewsCategory category) {
        category.setId(id);
        return ResponseEntity.ok(categoryService.saveCategory(category));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
        return ResponseEntity.ok().build();
    }
}
