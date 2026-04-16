// Đảm bảo toàn bộ HTML đã tải xong trước khi thực thi JS
document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    // 1. Xử lý khi click vào nút Burger
    if (burger && navLinks) {
        burger.addEventListener('click', (e) => {
            // Ngăn sự kiện click bị lan ra ngoài (tránh xung đột với sự kiện đóng menu khi click ra ngoài)
            e.stopPropagation();
            
            // Thêm hoặc xóa class 'active' để hiện/ẩn menu
            navLinks.classList.toggle('active');
            
            // Thay đổi icon từ 3 gạch (fa-bars) sang dấu X (fa-times)
            const icon = burger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // 2. Tự động đóng menu khi người dùng nhấn vào một Link (Home, About, Projects...)
    // Điều này cực kỳ quan trọng trên Mobile để người dùng thấy ngay nội dung họ vừa chọn
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = burger.querySelector('i');
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    });

    // 3. Đóng menu khi người dùng click vào bất kỳ đâu bên ngoài Menu
    document.addEventListener('click', (e) => {
        const isClickInsideMenu = navLinks.contains(e.target);
        const isClickOnBurger = burger.contains(e.target);

        if (!isClickInsideMenu && !isClickOnBurger && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = burger.querySelector('i');
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });
});