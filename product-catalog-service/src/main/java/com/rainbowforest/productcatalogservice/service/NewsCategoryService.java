package com.rainbowforest.productcatalogservice.service;

import com.rainbowforest.productcatalogservice.entity.NewsCategory;
import com.rainbowforest.productcatalogservice.repository.NewsCategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NewsCategoryService {

    @Autowired
    private NewsCategoryRepository categoryRepository;

    public List<NewsCategory> getAllCategories() {
        return categoryRepository.findAll();
    }

    public NewsCategory saveCategory(NewsCategory category) {
        return categoryRepository.save(category);
    }

    public void deleteCategory(Long id) {
        categoryRepository.deleteById(id);
    }
}
