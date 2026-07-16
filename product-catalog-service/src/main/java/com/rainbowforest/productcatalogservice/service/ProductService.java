package com.rainbowforest.productcatalogservice.service;

import java.util.List;

import com.rainbowforest.productcatalogservice.entity.Product;

public interface ProductService {
    public List<Product> getAllProduct();
    public List<Product> getAllProductByCategory(String category);
    public Product getProductById(Long id);
    public List<Product> getAllProductsByName(String name);
    public List<Product> getProductsByFilter(String name, java.util.List<String> categories, java.math.BigDecimal minPrice, java.math.BigDecimal maxPrice);
    public org.springframework.data.domain.Page<Product> getProductsByFilterPaged(String name, java.util.List<String> categories, java.math.BigDecimal minPrice, java.math.BigDecimal maxPrice, org.springframework.data.domain.Pageable pageable);
    public Product addProduct(Product product);
    public void deleteProduct(Long productId);
}
