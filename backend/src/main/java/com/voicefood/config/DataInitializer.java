package com.voicefood.config;

import com.voicefood.model.MenuItem;
import com.voicefood.repository.MenuItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final MenuItemRepository menuItemRepository;
    
    @Override
    public void run(String... args) {
        if (menuItemRepository.count() == 0) {
            menuItemRepository.saveAll(Arrays.asList(
                new MenuItem(null, "Margherita Pizza", "Pizza", "Classic pizza with tomato and mozzarella", 12.99, true),
                new MenuItem(null, "Pepperoni Pizza", "Pizza", "Pizza with pepperoni slices", 14.99, true),
                new MenuItem(null, "Burger", "Main", "Beef burger with lettuce and tomato", 9.99, true),
                new MenuItem(null, "Chicken Sandwich", "Main", "Grilled chicken sandwich", 8.99, true),
                new MenuItem(null, "Pasta", "Main", "Italian pasta with tomato sauce", 11.99, true),
                new MenuItem(null, "Fries", "Side", "Crispy french fries", 3.99, true),
                new MenuItem(null, "Salad", "Side", "Fresh garden salad", 5.99, true),
                new MenuItem(null, "Coke", "Beverage", "Coca-Cola", 2.49, true),
                new MenuItem(null, "Lemonade", "Beverage", "Fresh lemonade", 2.99, true),
                new MenuItem(null, "Iced Tea", "Beverage", "Cold iced tea", 2.49, true)
            ));
        }
    }
}
