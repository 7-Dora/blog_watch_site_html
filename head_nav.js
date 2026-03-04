document.addEventListener('DOMContentLoaded', function() {
    const blogToggle = document.getElementById('blog-toggle');
    const subMenu = blogToggle.nextElementSibling;
    const menuItem = blogToggle.parentElement; // 获取父级 <li>
    const menuItems = document.querySelectorAll('.has-mobmenu');// 移动端导航

    // 点击 "BLOG" 切换子菜单
    blogToggle.addEventListener('click', function(e) {
        e.preventDefault(); // 阻止链接跳转
        subMenu.classList.toggle('active');
        menuItem.classList.toggle('active'); // 切换箭头方向
    });
    menuItems.forEach(item => {
        const toggle = item.querySelector('.menu-toggle');
        const subMenu = item.querySelector('.mob-menu');

        // 触摸设备支持（同时保留点击）
        toggle.addEventListener('click', function(e) {
            e.preventDefault();

            // 关闭其他已展开的菜单
            menuItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // 切换当前菜单状态
            item.classList.toggle('active');
        });
    });

    // 点击页面其他区域关闭子菜单
    document.addEventListener('click', function(e) {
        if (!menuItem.contains(e.target)) {
            subMenu.classList.remove('active');
            menuItem.classList.remove('active');
        }
        menuItems.forEach(item => {
            if (!item.contains(e.target)) {
                item.classList.remove('active');
            }
        });
    });
});