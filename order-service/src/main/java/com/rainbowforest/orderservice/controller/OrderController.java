package com.rainbowforest.orderservice.controller;

import com.rainbowforest.orderservice.domain.Item;
import com.rainbowforest.orderservice.domain.Order;
import com.rainbowforest.orderservice.domain.User;
import com.rainbowforest.orderservice.feignclient.UserClient;
import com.rainbowforest.orderservice.http.header.HeaderGenerator;
import com.rainbowforest.orderservice.service.CartService;
import com.rainbowforest.orderservice.service.OrderService;
import com.rainbowforest.orderservice.utilities.OrderUtilities;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

import javax.servlet.http.HttpServletRequest;

@RestController
public class OrderController {

    @Autowired
    private UserClient userClient;

    @Autowired
    private com.rainbowforest.orderservice.feignclient.ProductClient productClient;

    @Autowired
    private OrderService orderService;

    @Autowired
    private CartService cartService;

    @Autowired
    private HeaderGenerator headerGenerator;
    
    @PostMapping(value = "/order/{userId}")
    public ResponseEntity<Order> saveOrder(
    		@PathVariable("userId") Long userId,
    		@RequestHeader(value = "Cart-Id") String cartId,
            @RequestBody(required = false) Order shippingInfo,
    		HttpServletRequest request){
    	
        List<Item> cart = cartService.getAllItemsFromCart(cartId);
        User user = userClient.getUserById(userId);   
        if(cart != null && user != null) {
        	Order order = this.createOrder(cart, user);
            if (shippingInfo != null) {
                order.setShippingName(shippingInfo.getShippingName());
                order.setShippingPhone(shippingInfo.getShippingPhone());
                order.setShippingAddress(shippingInfo.getShippingAddress());
                order.setShippingNote(shippingInfo.getShippingNote());
            }
        	try{
                // Pre-check stock for all items to avoid partial reduction (stock leak)
                for (Item item : cart) {
                    com.rainbowforest.orderservice.domain.Product p = productClient.getProductById(item.getProduct().getId());
                    if (p.getStockQuantity() == null || p.getStockQuantity() < item.getQuantity()) {
                        return new ResponseEntity<Order>(
                            headerGenerator.getHeadersForError(),
                            HttpStatus.BAD_REQUEST);
                    }
                }

                // Reduce stock for each item
                for (Item item : cart) {
                    try {
                        productClient.reduceStock(item.getProduct().getId(), item.getQuantity());
                    } catch (feign.FeignException e) {
                        if (e.status() == 400) {
                            // Insufficient stock
                            return new ResponseEntity<Order>(
                                headerGenerator.getHeadersForError(),
                                HttpStatus.BAD_REQUEST);
                        }
                        throw e;
                    }
                }

                orderService.saveOrder(order);
                cartService.deleteCart(cartId);
                return new ResponseEntity<Order>(
                		order, 
                		headerGenerator.getHeadersForSuccessPostMethod(request, order.getId()),
                		HttpStatus.CREATED);
            }catch (Exception ex){
                ex.printStackTrace();
                return new ResponseEntity<Order>(
                		headerGenerator.getHeadersForError(),
                		HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
  
        return new ResponseEntity<Order>(
        		headerGenerator.getHeadersForError(),
        		HttpStatus.NOT_FOUND);
    }
    
    @GetMapping(value = "/order/user/{userId}")
    public ResponseEntity<List<Order>> getOrdersByUserId(@PathVariable("userId") Long userId) {
        List<Order> orders = orderService.getOrdersByUserId(userId);
        if (orders != null && !orders.isEmpty()) {
            return new ResponseEntity<List<Order>>(
                    orders,
                    headerGenerator.getHeadersForSuccessGetMethod(),
                    HttpStatus.OK);
        }
        return new ResponseEntity<List<Order>>(
                headerGenerator.getHeadersForError(),
                HttpStatus.NOT_FOUND);
    }

    @PutMapping(value = "/order/{id}")
    public ResponseEntity<Order> updateOrder(@PathVariable("id") Long id, @RequestBody Order orderUpdate) {
        Order existingOrder = orderService.getOrderById(id);
        if (existingOrder != null && orderUpdate != null) {
            try {
                if (orderUpdate.getStatus() != null) {
                    existingOrder.setStatus(orderUpdate.getStatus());
                }
                Order updatedOrder = orderService.saveOrder(existingOrder);
                return new ResponseEntity<Order>(
                        updatedOrder,
                        headerGenerator.getHeadersForSuccessGetMethod(),
                        HttpStatus.OK);
            } catch (Exception e) {
                e.printStackTrace();
                return new ResponseEntity<Order>(
                        headerGenerator.getHeadersForError(),
                        HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
        return new ResponseEntity<Order>(headerGenerator.getHeadersForError(), HttpStatus.NOT_FOUND);
    }
    
    private Order createOrder(List<Item> cart, User user) {
        Order order = new Order();
        order.setItems(cart);
        order.setUser(user);
        order.setTotal(OrderUtilities.countTotalPrice(cart));
        order.setOrderedDate(LocalDate.now());
        order.setStatus("PAYMENT_EXPECTED");
        return order;
    }
}
