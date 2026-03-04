$(document).ready(function() {
    // 轮播配置
    const $slideUl = $("#bigSlideUl");
    const $items = $slideUl.children("li");
    const $prevBtn = $(".nav-btn.prev");
    const $nextBtn = $(".nav-btn.next");
    let currentPage = 0;
    let autoPlayInterval;
    const itemsPerPage = { mobile: 1, desktop: 4 }; // 每页显示数量
    let isMobile = $(window).width() < 768;

    // 初始化轮播
    function initCarousel() {
        isMobile = $(window).width() < 768;
        const perPage = isMobile ? itemsPerPage.mobile : itemsPerPage.desktop;
        const totalPages = Math.ceil($items.length / perPage);

        // 重置位置（防止窗口大小变化时位置错乱）
        currentPage = Math.min(currentPage, totalPages - 1);
        goToPage(currentPage);
    }

    // 跳转到指定页
    function goToPage(page, isStep = false) {
        const perPage = isMobile ? itemsPerPage.mobile : itemsPerPage.desktop;
        const totalPages = Math.ceil($items.length / perPage);

        // 循环轮播逻辑
        if (page >= totalPages) {
            page = 0;
        } else if (page < 0) {
            page = totalPages - 1;
        }
        currentPage = page;

        // 计算偏移量
        const offset = isMobile ? (page * 100) : (page * 100 / $items.length * perPage * 100);
        // 更精确的计算方式：
        // const offset = (page * perPage * 100) / $items.length * 100;
        // 简化计算（因为每项在PC端是25%宽度）：
        const pcOffset = isMobile ? page * 100 : page * 25 * perPage;

        $slideUl.css("transform", `translateX(-${pcOffset}%)`);
    }

    // 自动轮播（仅移动端）
    function startAutoPlay() {
        if (isMobile) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = setInterval(() => {
                goToPage(currentPage + 1);
            }, 3000);
        }
    }

    // 左右按钮事件（PC端整页切换）
    $prevBtn.on("click", function() {
        const perPage = isMobile ? itemsPerPage.mobile : itemsPerPage.desktop;
        goToPage(currentPage - 1);
        if (isMobile) startAutoPlay(); // 移动端重置自动轮播
    });

    $nextBtn.on("click", function() {
        const perPage = isMobile ? itemsPerPage.mobile : itemsPerPage.desktop;
        goToPage(currentPage + 1);
        if (isMobile) startAutoPlay(); // 移动端重置自动轮播
    });

    // 鼠标悬停暂停轮播（仅移动端）
    $(".slide-container").hover(
        () => { if (isMobile) clearInterval(autoPlayInterval); },
        () => { if (isMobile) startAutoPlay(); }
    );

    // 窗口大小变化时重新初始化
    $(window).resize(function() {
        initCarousel();
    });

    // 初始化
    initCarousel();
    startAutoPlay();
});