package com.rainbowforest.productcatalogservice.service;

import com.rainbowforest.productcatalogservice.entity.Product;
import com.rainbowforest.productcatalogservice.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Override
    public List<Product> getAllProduct() {
        return productRepository.findAll();
    }

    @Override
    public List<Product> getAllProductByCategory(String category) {
        return productRepository.findAllByCategory(category);
    }

    @Override
    public Product getProductById(Long id) {
        return productRepository.findById(id).orElse(null);
    }

    @Override
    public List<Product> getAllProductsByName(String name) {
        return productRepository.findAllByProductName(name);
    }

    @Autowired
    private com.rainbowforest.productcatalogservice.repository.CategoryRepository categoryRepository;

    private List<String> expandCategories(List<String> categories) {
        if (categories == null || categories.isEmpty()) return null;
        
        List<com.rainbowforest.productcatalogservice.entity.Category> allCats = categoryRepository.findAll();
        java.util.Set<String> expanded = new java.util.HashSet<>(categories);
        
        java.util.Set<Long> parentIds = new java.util.HashSet<>();
        for (com.rainbowforest.productcatalogservice.entity.Category c : allCats) {
            if (categories.contains(c.getName())) {
                parentIds.add(c.getId());
            }
        }
        
        for (com.rainbowforest.productcatalogservice.entity.Category c : allCats) {
            if (c.getParentId() != null && parentIds.contains(c.getParentId())) {
                expanded.add(c.getName());
            }
        }
        
        return new java.util.ArrayList<>(expanded);
    }

    @Override
    public List<Product> getProductsByFilter(String name, java.util.List<String> categories, java.math.BigDecimal minPrice, java.math.BigDecimal maxPrice) {
        categories = expandCategories(categories);
        return productRepository.findAll(createSpecification(name, categories, minPrice, maxPrice));
    }

    @Override
    public org.springframework.data.domain.Page<Product> getProductsByFilterPaged(String name, java.util.List<String> categories, java.math.BigDecimal minPrice, java.math.BigDecimal maxPrice, org.springframework.data.domain.Pageable pageable) {
        categories = expandCategories(categories);
        return productRepository.findAll(createSpecification(name, categories, minPrice, maxPrice), pageable);
    }

    private org.springframework.data.jpa.domain.Specification<Product> createSpecification(String name, java.util.List<String> categories, java.math.BigDecimal minPrice, java.math.BigDecimal maxPrice) {
        return (root, query, criteriaBuilder) -> {
            java.util.List<javax.persistence.criteria.Predicate> predicates = new java.util.ArrayList<>();
            if (name != null && !name.trim().isEmpty()) {
                predicates.add(criteriaBuilder.like(criteriaBuilder.lower(root.get("productName")), "%" + name.toLowerCase() + "%"));
            }
            if (categories != null && !categories.isEmpty()) {
                javax.persistence.criteria.CriteriaBuilder.In<String> inClause = criteriaBuilder.in(root.get("category"));
                for (String cat : categories) {
                    inClause.value(cat);
                }
                predicates.add(inClause);
            }
            if (minPrice != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("price"), minPrice));
            }
            if (maxPrice != null) {
                predicates.add(criteriaBuilder.lessThanOrEqualTo(root.get("price"), maxPrice));
            }
            return criteriaBuilder.and(predicates.toArray(new javax.persistence.criteria.Predicate[0]));
        };
    }

    @Override
    public Product addProduct(Product product) {
        return productRepository.save(product);
    }

    @Override
    public void deleteProduct(Long productId) {
        productRepository.deleteById(productId);
    }
}
