package com.rainbowforest.productcatalogservice.seeder;

import com.rainbowforest.productcatalogservice.entity.News;
import com.rainbowforest.productcatalogservice.entity.NewsCategory;
import com.rainbowforest.productcatalogservice.repository.NewsCategoryRepository;
import com.rainbowforest.productcatalogservice.repository.NewsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Date;

@Component
public class NewsDataSeeder implements CommandLineRunner {

    @Autowired
    private NewsRepository newsRepository;

    @Autowired
    private NewsCategoryRepository categoryRepository;

    @Override
    public void run(String... args) throws Exception {
        if (categoryRepository.count() == 0) {
            categoryRepository.save(new NewsCategory("Tin tức", "fa-solid fa-globe", "text-tech-primary"));
            categoryRepository.save(new NewsCategory("Đánh giá", "fa-solid fa-star", "text-tech-success"));
            categoryRepository.save(new NewsCategory("Thủ thuật", "fa-solid fa-lightbulb", "text-tech-warning"));
        }

        if (newsRepository.count() == 0) {
            News news1 = new News(
                    "MacBook Pro M3 ra mắt với nhiều cải tiến đáng giá",
                    "Apple chính thức ra mắt MacBook Pro M3 với hiệu năng vượt trội, thời lượng pin được cải thiện đáng kể, cùng với tuỳ chọn màu Space Black cực kì ấn tượng.",
                    "Tin tức",
                    "Chi tiết bài viết đánh giá về MacBook Pro M3 mới ra mắt của Apple...\n\nThiết kế vẫn giữ nguyên nhưng màu Space Black thực sự cuốn hút. Hiệu năng của chip M3 giúp xử lý các tác vụ đồ hoạ mượt mà hơn 30% so với thế hệ trước. Đây là một nâng cấp đáng giá cho những người làm sáng tạo nội dung chuyên nghiệp.",
                    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000&auto=format&fit=crop",
                    "Admin Hưng",
                    "published",
                    new Date()
            );
            news1.setViews(1250);

            News news2 = new News(
                    "Đánh giá chi tiết iPhone 16 Pro Max sau 1 tháng sử dụng",
                    "Sản phẩm mới của Apple có thực sự xứng đáng với mức giá? Cùng xem những điểm mạnh và điểm yếu của iPhone 16 Pro Max.",
                    "Đánh giá",
                    "Sau 1 tháng sử dụng iPhone 16 Pro Max, điều khiến tôi ấn tượng nhất không phải là hiệu năng, mà là thời lượng pin cực khủng. Máy có thể trụ được đến 2 ngày với nhu cầu sử dụng thông thường.\n\nCamera cũng là một điểm cộng lớn với khả năng zoom quang học 5x sắc nét.",
                    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000&auto=format&fit=crop",
                    "Mai Trần",
                    "published",
                    new Date(System.currentTimeMillis() - 86400000L) // 1 day ago
            );
            news2.setViews(3420);

            News news3 = new News(
                    "5 Mẹo tăng tốc máy tính Windows 11 hiệu quả nhất",
                    "Máy tính của bạn đang chạy chậm? Hãy thử ngay 5 mẹo đơn giản sau đây để tăng tốc hệ điều hành Windows 11.",
                    "Thủ thuật",
                    "1. Xóa các tập tin tạm thời: Sử dụng công cụ Disk Cleanup có sẵn trong Windows.\n2. Tắt các ứng dụng khởi động cùng hệ thống: Vào Task Manager > Startup và vô hiệu hóa những phần mềm không cần thiết.\n3. Cập nhật driver hệ thống.\n4. Gỡ cài đặt bloatware.\n5. Bật tính năng Storage Sense.",
                    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop",
                    "Admin Hưng",
                    "published",
                    new Date(System.currentTimeMillis() - 172800000L) // 2 days ago
            );
            news3.setViews(850);

            newsRepository.save(news1);
            newsRepository.save(news2);
            newsRepository.save(news3);
            
            System.out.println("Seeded 3 sample news articles.");
        }
    }
}
