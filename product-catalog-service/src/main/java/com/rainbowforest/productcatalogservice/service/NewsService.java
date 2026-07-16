package com.rainbowforest.productcatalogservice.service;

import com.rainbowforest.productcatalogservice.entity.News;
import com.rainbowforest.productcatalogservice.repository.NewsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NewsService {

    @Autowired
    private NewsRepository newsRepository;

    public List<News> getAllNews(String category) {
        if (category != null && !category.isEmpty()) {
            return newsRepository.findByCategoryOrderByPublishedDateDesc(category);
        }
        return newsRepository.findAllByOrderByPublishedDateDesc();
    }

    public News getNewsById(Long id) {
        return newsRepository.findById(id).orElse(null);
    }

    public News saveNews(News news) {
        if (news.getViews() == null) {
            news.setViews(0);
        }
        return newsRepository.save(news);
    }

    public void deleteNews(Long id) {
        newsRepository.deleteById(id);
    }
}
