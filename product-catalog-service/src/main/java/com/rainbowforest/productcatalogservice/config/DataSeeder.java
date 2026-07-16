package com.rainbowforest.productcatalogservice.config;

import com.rainbowforest.productcatalogservice.entity.Category;
import com.rainbowforest.productcatalogservice.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private CategoryRepository categoryRepository;

    @Override
    public void run(String... args) throws Exception {
        if (categoryRepository.count() == 0) {
            // Parent Categories
            Category phone = new Category();
            phone.setName("\u0110i\u1ec7n tho\u1ea1i");
            phone.setDescription("Danh m\u1ee5c \u0111i\u1ec7n tho\u1ea1i");
            phone.setStatus(1);
            phone.setIcon("fa-mobile-screen");
            phone.setParentId(null);
            phone = categoryRepository.save(phone);

            Category laptop = new Category();
            laptop.setName("Laptop & Mac");
            laptop.setDescription("Danh m\u1ee5c Laptop");
            laptop.setStatus(1);
            laptop.setIcon("fa-laptop");
            laptop.setParentId(null);
            laptop = categoryRepository.save(laptop);

            Category audio = new Category();
            audio.setName("\u00c2m thanh");
            audio.setDescription("Danh m\u1ee5c \u00c2m thanh");
            audio.setStatus(1);
            audio.setIcon("fa-headphones");
            audio.setParentId(null);
            audio = categoryRepository.save(audio);

            // Subcategories for Điện thoại
            String[] phoneSubs = {"Apple (iPhone)", "Samsung Galaxy", "Xiaomi / Redmi", "Oppo / Vivo"};
            for (String subName : phoneSubs) {
                Category sub = new Category();
                sub.setName(subName);
                sub.setDescription("\u0110i\u1ec7n tho\u1ea1i " + subName);
                sub.setStatus(1);
                sub.setParentId(phone.getId());
                categoryRepository.save(sub);
            }

            // Subcategories for Laptop & Mac
            String[] laptopSubs = {"MacBook", "Laptop Gaming", "Laptop V\u0103n ph\u00f2ng"};
            for (String subName : laptopSubs) {
                Category sub = new Category();
                sub.setName(subName);
                sub.setDescription(subName);
                sub.setStatus(1);
                sub.setParentId(laptop.getId());
                categoryRepository.save(sub);
            }

            // Subcategories for Âm thanh
            String[] audioSubs = {"Tai nghe Bluetooth", "Loa di \u0111\u1ed9ng", "Tai nghe c\u00f3 d\u00e2y", "C\u00e1p \u00e2m thanh"};
            for (String subName : audioSubs) {
                Category sub = new Category();
                sub.setName(subName);
                sub.setDescription(subName);
                sub.setStatus(1);
                sub.setParentId(audio.getId());
                categoryRepository.save(sub);
            }
        }
    }
}
