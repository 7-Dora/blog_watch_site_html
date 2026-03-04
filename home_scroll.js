// 获取导航栏元素
const navbar = document.getElementById('gnav');

// 获取导航栏初始位置（距离页面顶部的距离）
// offsetTop：元素顶部相对于其offsetParent的距离
const navbarOffsetTop = navbar.offsetTop;

// 监听页面滚动事件
window.addEventListener('scroll', function () {
    // 获取当前滚动距离（页面顶部卷去的高度）
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // 当滚动距离超过导航栏初始位置时，添加fixed类；否则移除
    if (scrollTop > navbarOffsetTop) {
        navbar.classList.add('fixed');
    } else {
        navbar.classList.remove('fixed');
    }
});