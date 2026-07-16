package com.rainbowforest.orderservice.controller;

import com.rainbowforest.orderservice.domain.Order;
import com.rainbowforest.orderservice.http.header.HeaderGenerator;
import com.rainbowforest.orderservice.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@RequestMapping("/admin")
public class AdminOrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private HeaderGenerator headerGenerator;

    @GetMapping(value = "/orders")
    public ResponseEntity<List<Order>> getAllOrders() {
        List<Order> orders = orderService.getAllOrders();
        return new ResponseEntity<List<Order>>(
                orders,
                headerGenerator.getHeadersForSuccessGetMethod(),
                HttpStatus.OK);
    }

    @PutMapping(value = "/orders/{id}")
    public ResponseEntity<Order> updateOrder(@PathVariable("id") Long id, @RequestBody Order orderUpdate) {
        Order existingOrder = orderService.getOrderById(id);
        if (existingOrder != null && orderUpdate != null) {
            try {
                if (orderUpdate.getStatus() != null) {
                    existingOrder.setStatus(orderUpdate.getStatus());
                }
                if (orderUpdate.getShippingName() != null) {
                    existingOrder.setShippingName(orderUpdate.getShippingName());
                }
                if (orderUpdate.getShippingPhone() != null) {
                    existingOrder.setShippingPhone(orderUpdate.getShippingPhone());
                }
                if (orderUpdate.getShippingAddress() != null) {
                    existingOrder.setShippingAddress(orderUpdate.getShippingAddress());
                }
                if (orderUpdate.getShippingNote() != null) {
                    existingOrder.setShippingNote(orderUpdate.getShippingNote());
                }
                if (orderUpdate.getItems() != null) {
                    // Update items. Clear and add all to sync with the new list
                    existingOrder.getItems().clear();
                    existingOrder.getItems().addAll(orderUpdate.getItems());
                }
                if (orderUpdate.getTotal() != null) {
                    existingOrder.setTotal(orderUpdate.getTotal());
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

    @DeleteMapping(value = "/orders/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable("id") Long id) {
        Order order = orderService.getOrderById(id);
        if (order != null) {
            try {
                orderService.deleteOrder(id);
                return new ResponseEntity<Void>(
                        headerGenerator.getHeadersForSuccessGetMethod(),
                        HttpStatus.OK);
            } catch (Exception e) {
                e.printStackTrace();
                return new ResponseEntity<Void>(
                        headerGenerator.getHeadersForError(),
                        HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
        return new ResponseEntity<Void>(headerGenerator.getHeadersForError(), HttpStatus.NOT_FOUND);
    }
}
