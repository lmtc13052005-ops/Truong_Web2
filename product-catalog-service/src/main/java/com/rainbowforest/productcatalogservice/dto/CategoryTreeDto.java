package com.rainbowforest.productcatalogservice.dto;

import java.util.ArrayList;
import java.util.List;

public class CategoryTreeDto {
    private Long id;
    private String name;
    private String description;
    private Integer status;
    private String icon;
    private Long parentId;
    private List<CategoryTreeDto> subCategories = new ArrayList<>();

    public CategoryTreeDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getStatus() {
        return status;
    }

    public void setStatus(Integer status) {
        this.status = status;
    }

    public String getIcon() {
        return icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }

    public Long getParentId() {
        return parentId;
    }

    public void setParentId(Long parentId) {
        this.parentId = parentId;
    }

    public List<CategoryTreeDto> getSubCategories() {
        return subCategories;
    }

    public void setSubCategories(List<CategoryTreeDto> subCategories) {
        this.subCategories = subCategories;
    }
}
