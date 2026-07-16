package com.rainbowforest.productcatalogservice.entity;

import lombok.Data;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "banners")
@Data
public class Banner {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    
    private String imageUrl;
    
    private String linkUrl;
    
    private String position;
    
    private String status;
    
    private Integer displayOrder;
}
