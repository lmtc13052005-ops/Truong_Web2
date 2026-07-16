package com.rainbowforest.orderservice.redis;

import com.fasterxml.jackson.core.JsonParseException;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonMappingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Repository;
import redis.clients.jedis.Jedis;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Collection;

@Repository
public class CartRedisRepositoryImpl implements CartRedisRepository{

    private ObjectMapper objectMapper = new ObjectMapper();
    private redis.clients.jedis.JedisPool jedisPool;
    
    @org.springframework.beans.factory.annotation.Value("${spring.redis.host:localhost}")
    private String redisHost;

    @javax.annotation.PostConstruct
    public void init() {
        jedisPool = new redis.clients.jedis.JedisPool(redisHost, 6379);
    }

    @Override
    public void addItemToCart(String key, Object item) {
        try (redis.clients.jedis.Jedis jedis = jedisPool.getResource()) {
            String jsonObject = objectMapper.writeValueAsString(item);
            jedis.sadd(key, jsonObject);
        } catch (JsonProcessingException e) {
            e.printStackTrace();
        }
    }

    @Override
    public Collection<Object> getCart(String key, Class type) {
        Collection<Object> cart = new ArrayList<>();
        try (redis.clients.jedis.Jedis jedis = jedisPool.getResource()) {
            for (String smember : jedis.smembers(key)) {
                try {
                    cart.add(objectMapper.readValue(smember, type));
                } catch (JsonParseException e) {
                    e.printStackTrace();
                } catch (JsonMappingException e) {
                    e.printStackTrace();
                } catch (IOException e) {
                    e.printStackTrace();
                }
            }
        }
        return cart;
    }

    @Override
    public void deleteItemFromCart(String key, Object item) {
        try (redis.clients.jedis.Jedis jedis = jedisPool.getResource()) {
            if (item instanceof com.rainbowforest.orderservice.domain.Item) {
                Long targetProductId = ((com.rainbowforest.orderservice.domain.Item) item).getProduct().getId();
                for (String smember : jedis.smembers(key)) {
                    try {
                        com.rainbowforest.orderservice.domain.Item parsedItem = objectMapper.readValue(smember, com.rainbowforest.orderservice.domain.Item.class);
                        if (parsedItem.getProduct().getId().equals(targetProductId)) {
                            jedis.srem(key, smember);
                            break;
                        }
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                }
            } else {
                String itemCart = objectMapper.writeValueAsString(item);
                jedis.srem(key, itemCart);
            }
        } catch (JsonProcessingException e) {
            e.printStackTrace();
        }
    }

    @Override
    public void deleteCart(String key) {
        try (redis.clients.jedis.Jedis jedis = jedisPool.getResource()) {
            jedis.del(key);
        }
    }
}
