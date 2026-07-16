package com.rainbowforest.productcatalogservice.service;

import com.rainbowforest.productcatalogservice.entity.Category;
import com.rainbowforest.productcatalogservice.dto.CategoryTreeDto;

import java.util.List;

public interface CategoryService {
    List<Category> getAllCategories();
    List<CategoryTreeDto> getCategoryTree();
    Category getCategoryById(Long id);
    Category saveCategory(Category category);
    void deleteCategory(Long id);
}
