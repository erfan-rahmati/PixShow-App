// ========== صفحه لیست کسب و کارها ==========
(function () {
    // اسلایدر فیلترها
    const filtersSlider = document.getElementById('filtersSlider');
    const filterPrev = document.getElementById('filterPrev');
    const filterNext = document.getElementById('filterNext');

    if (filtersSlider && filterPrev && filterNext) {
        const scrollAmount = 200;

        filterNext.addEventListener('click', () => {
            filtersSlider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        filterPrev.addEventListener('click', () => {
            filtersSlider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        // سواپ لمسی
        let touchStart = 0;
        filtersSlider.addEventListener('touchstart', (e) => {
            touchStart = e.changedTouches[0].screenX;
        });

        filtersSlider.addEventListener('touchend', (e) => {
            const touchEnd = e.changedTouches[0].screenX;
            const diff = touchStart - touchEnd;
            if (Math.abs(diff) > 50) {
                if (diff > 0) filterNext.click();
                else filterPrev.click();
            }
        });
    }

    // فیلتر کردن کسب و کارها
    const filterChips = document.querySelectorAll('.filter-chip');
    const businessCards = document.querySelectorAll('.business-card-modern');
    const sortSelect = document.getElementById('sortSelect');

    function filterBusinesses() {
        const activeFilter = document.querySelector('.filter-chip.active');
        const filterValue = activeFilter?.getAttribute('data-filter');

        businessCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            filterBusinesses();
        });
    });

    // مرتب‌سازی
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            const sortValue = sortSelect.value;
            const cardsArray = Array.from(businessCards);
            const container = document.querySelector('.business-list-grid');

            cardsArray.sort((a, b) => {
                if (sortValue === 'rating') {
                    const ratingA = parseFloat(a.getAttribute('data-rating'));
                    const ratingB = parseFloat(b.getAttribute('data-rating'));
                    return ratingB - ratingA;
                } else if (sortValue === 'popular') {
                    const viewsA = parseInt(a.getAttribute('data-views'));
                    const viewsB = parseInt(b.getAttribute('data-views'));
                    return viewsB - viewsA;
                }
                return 0;
            });

            cardsArray.forEach(card => container.appendChild(card));
        });
    }

    // دکمه علاقه‌مندی
    document.querySelectorAll('.business-card-fav').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const icon = btn.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                icon.style.color = '#ef4444';
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                icon.style.color = '';
            }
        });
    });

    // دکمه بارگذاری بیشتر
    const loadMoreBtn = document.getElementById('loadMoreBusinessBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            alert('📝 کسب و کارهای بیشتر به زودی اضافه می‌شوند!');
        });
    }
})();

// ========== هدایت به صفحه جزئیات کسب و کار ==========
document.addEventListener('click', function (e) {
    // پیدا کردن دکمه‌ای که کلاس business-card-btn دارد یا داخل آن است
    const btn = e.target.closest('.business-card-btn');

    if (btn && btn.classList.contains('business-card-btn')) {
        e.preventDefault();

        // گرفتن id کسب و کار از دکمه یا از کارت والد
        let businessId = btn.getAttribute('data-id');

        if (!businessId) {
            const card = btn.closest('.business-card-modern, .offer-card, .nearby-card');
            if (card) {
                businessId = card.getAttribute('data-id');
            }
        }

        // اگر id وجود داشت به صفحه جزییات برو
        if (businessId) {
            window.location.href = `business-detail.html?id=${businessId}`;
        } else {
            window.location.href = 'business-detail.html';
        }
    }
});