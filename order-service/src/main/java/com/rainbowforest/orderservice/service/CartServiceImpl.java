package com.rainbowforest.orderservice.service;

import com.rainbowforest.orderservice.domain.Item;
import com.rainbowforest.orderservice.domain.Product;
import com.rainbowforest.orderservice.feignclient.ProductClient;
import com.rainbowforest.orderservice.redis.CartRedisRepository;
import com.rainbowforest.orderservice.utilities.CartUtilities;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private ProductClient productClient;

    @Autowired
    private CartRedisRepository cartRedisRepository;

    @Override
    public void addItemToCart(String cartId, Long productId, Integer quantity) {
        Product product = productClient.getProductById(productId);
        int stock = product.getStockQuantity() != null ? product.getStockQuantity() : 0;
        
        if (checkIfItemIsExist(cartId, productId)) {
            List<Item> cart = (List)cartRedisRepository.getCart(cartId, Item.class);
            for (Item existingItem : cart) {
                if (existingItem.getProduct().getId().equals(productId)) {
                    cartRedisRepository.deleteItemFromCart(cartId, existingItem);
                    int newQty = existingItem.getQuantity() + quantity;
                    if (newQty > stock) {
                        newQty = stock;
                    }
                    existingItem.setQuantity(newQty);
                    existingItem.setSubTotal(CartUtilities.getSubTotalForItem(product, existingItem.getQuantity()));
                    cartRedisRepository.addItemToCart(cartId, existingItem);
                    return;
                }
            }
        }
        
        int newQty = quantity > stock ? stock : quantity;
        Item item = new Item(newQty, product, CartUtilities.getSubTotalForItem(product, newQty));
        cartRedisRepository.addItemToCart(cartId, item);
    }

    @Override
    public List<Object> getCart(String cartId) {
        return (List<Object>)cartRedisRepository.getCart(cartId, Item.class);
    }

    @Override
    public void changeItemQuantity(String cartId, Long productId, Integer quantity) {
        Product product = productClient.getProductById(productId);
        int stock = product.getStockQuantity() != null ? product.getStockQuantity() : 0;
        int newQty = quantity > stock ? stock : quantity;

        List<Item> cart = (List)cartRedisRepository.getCart(cartId, Item.class);
        for(Item item : cart){
            if((item.getProduct().getId()).equals(productId)){
                cartRedisRepository.deleteItemFromCart(cartId, item);
                item.setQuantity(newQty);
                item.setProduct(product);
                item.setSubTotal(CartUtilities.getSubTotalForItem(item.getProduct(), newQty));
                cartRedisRepository.addItemToCart(cartId, item);
            }
        }
    }

    @Override
    public void deleteItemFromCart(String cartId, Long productId) {
        List<Item> cart = (List) cartRedisRepository.getCart(cartId, Item.class);
        for(Item item : cart){
            if((item.getProduct().getId()).equals(productId)){
                cartRedisRepository.deleteItemFromCart(cartId, item);
            }
        }
    }

    @Override
    public boolean checkIfItemIsExist(String cartId, Long productId) {
        List<Item> cart = (List) cartRedisRepository.getCart(cartId, Item.class);
        for(Item item : cart){
            if((item.getProduct().getId()).equals(productId)){
                return true;
            }
        }
        return false;
    }

    @Override
    public List<Item> getAllItemsFromCart(String cartId) {
        List<Item> items = (List)cartRedisRepository.getCart(cartId, Item.class);
        return items;
    }

    @Override
    public void deleteCart(String cartId) {
        cartRedisRepository.deleteCart(cartId);
    }
}
