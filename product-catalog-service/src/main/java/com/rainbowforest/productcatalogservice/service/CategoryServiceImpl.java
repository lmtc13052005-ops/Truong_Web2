package com.rainbowforest.productcatalogservice.service;

import com.rainbowforest.productcatalogservice.entity.Category;
import com.rainbowforest.productcatalogservice.dto.CategoryTreeDto;
import com.rainbowforest.productcatalogservice.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional
public class CategoryServiceImpl implements CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    @Override
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    @Override
    public List<CategoryTreeDto> getCategoryTree() {
        List<Category> allCategories = categoryRepository.findAll();
        List<CategoryTreeDto> dtoList = allCategories.stream().map(this::convertToDto).collect(Collectors.toList());

        Map<Long, CategoryTreeDto> dtoMap = dtoList.stream()
                .collect(Collectors.toMap(CategoryTreeDto::getId, dto -> dto));

        List<CategoryTreeDto> rootCategories = new ArrayList<>();

        for (CategoryTreeDto dto : dtoList) {
            if (dto.getParentId() == null || dto.getParentId() == 0) {
                rootCategories.add(dto);
            } else {
                CategoryTreeDto parent = dtoMap.get(dto.getParentId());
                if (parent != null) {
                    parent.getSubCategories().add(dto);
                } else {
                    // Fallback: if parent not found, treat as root
                    rootCategories.add(dto);
                }
            }
        }
        return rootCategories;
    }

    private CategoryTreeDto convertToDto(Category category) {
        CategoryTreeDto dto = new CategoryTreeDto();
        dto.setId(category.getId());
        dto.setName(category.getName());
        dto.setDescription(category.getDescription());
        dto.setStatus(category.getStatus());
        dto.setIcon(category.getIcon());
        dto.setParentId(category.getParentId());
        return dto;
    }

    @Override
    public Category getCategoryById(Long id) {
        return categoryRepository.findById(id).orElse(null);
    }

    @Override
    public Category saveCategory(Category category) {
        return categoryRepository.save(category);
    }

    @Override
    public void deleteCategory(Long id) {
        categoryRepository.deleteById(id);
    }
}
