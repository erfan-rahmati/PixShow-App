// ========== دیتای دسته‌بندی‌ها ==========
// ========== دیتای دسته‌بندی‌ها (10 دسته) ==========
const mainCategories = [
    { name: 'غذا و خوراکی', icon: 'fa-utensils', count: 248, color: '#FF6B35' },
    { name: 'خدمات زیبایی', icon: 'fa-spa', count: 156, color: '#EC4899' },
    { name: 'پزشکی و سلامت', icon: 'fa-stethoscope', count: 189, color: '#10B981' },
    { name: 'اقامت و سفر', icon: 'fa-hotel', count: 98, color: '#0052D4' },
    { name: 'بیمه، املاک و حقوقی', icon: 'fa-landmark', count: 67, color: '#8B5CF6' },
    { name: 'خدمات و تعمیرات', icon: 'fa-tools', count: 112, color: '#F59E0B' },
    { name: 'آموزش', icon: 'fa-graduation-cap', count: 124, color: '#14B8A6' },
    { name: 'فروشگاه', icon: 'fa-store', count: 312, color: '#EF4444' },
    { name: 'خدمات خودرو', icon: 'fa-car', count: 87, color: '#6B7280' },
    { name: 'ورزش و سرگرمی', icon: 'fa-futbol', count: 76, color: '#EC4899' }
];
const foodSubCategories = [
    'رستوران', 'کافه', 'فست فود', 'کافی شاپ', 'نانوایی', 'آبمیوه و بستنی', 'غذای دریایی', 'فست فود سنتی'
];

const servicesSubCategories = [
    'تعمیرات موبایل', 'تعمیرات لوازم خانگی', 'آرایشگاه', 'سالن زیبایی', 'خدمات نظافتی', 'تعمیرات خودرو', 'تاسیسات', 'لوله‌کشی'
];

const legalSubCategories = [
    'خرید و فروش ملک', 'رهن و اجاره', 'مشاوره حقوقی', 'وثیقه‌گذاری',
    'ثبت شرکت', 'داوری و حل اختلاف'
];

const featuredCategories = [
    { name: 'کافی شاپ', icon: 'fa-mug-hot' },
    { name: 'رستوران', icon: 'fa-utensils' },
    { name: 'آرایشگاه', icon: 'fa-cut' },
    { name: 'داروخانه', icon: 'fa-pills' },
    { name: 'باشگاه ورزشی', icon: 'fa-dumbbell' },
    { name: 'اقامتگاه', icon: 'fa-hotel' },
    { name: 'کارواش', icon: 'fa-car' },
    { name: 'کلینیک زیبایی', icon: 'fa-spa' },
];

// ========== رندر دسته‌بندی اصلی ==========
function renderMainCategories() {
    const container = document.getElementById('mainCategoriesGrid');
    if (!container) return;

    container.innerHTML = mainCategories.map(cat => `
                <a href="#" class="main-category-card" data-category="${cat.name}">
                    <div class="main-category-icon" style="background: linear-gradient(135deg, ${cat.color}, ${cat.color}dd);">
                        <i class="fas ${cat.icon}"></i>
                    </div>
                    <div class="main-category-name">${cat.name}</div>
                    <div class="main-category-count">
                        <i class="fas fa-store"></i> ${cat.count} کسب‌وکار
                    </div>
                </a>
            `).join('');

    document.querySelectorAll('.main-category-card').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const catName = card.getAttribute('data-category');
            alert(`✨ نمایش دسته‌بندی "${catName}"\nدر حال توسعه...`);
        });
    });
}

// ========== رندر دسته‌بندی فرعی غذا ==========
function renderFoodSubCategories() {
    const container = document.getElementById('foodSubCategories');
    if (!container) return;

    container.innerHTML = foodSubCategories.map(cat => `
                <a href="#" class="sub-category-item" data-sub="${cat}">
                    <i class="fas fa-tag"></i>
                    <span>${cat}</span>
                </a>
            `).join('');

    document.querySelectorAll('#foodSubCategories .sub-category-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const subName = item.getAttribute('data-sub');
            alert(`✨ نمایش "خوردنی‌ها و ${subName}"\nدر حال توسعه...`);
        });
    });
}

// ========== رندر دسته‌بندی فرعی خدمات ==========
function renderServicesSubCategories() {
    const container = document.getElementById('servicesSubCategories');
    if (!container) return;

    container.innerHTML = servicesSubCategories.map(cat => `
                <a href="#" class="sub-category-item" data-sub="${cat}">
                    <i class="fas fa-tag"></i>
                    <span>${cat}</span>
                </a>
            `).join('');

    document.querySelectorAll('#servicesSubCategories .sub-category-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const subName = item.getAttribute('data-sub');
            alert(`✨ نمایش "خدمات ${subName}"\nدر حال توسعه...`);
        });
    });
}

// ========== اسلایدر دسته‌بندی ویژه ==========
(function () {
    const slider = document.getElementById('featuredSlider');
    const prevBtn = document.getElementById('featuredPrevBtn');
    const nextBtn = document.getElementById('featuredNextBtn');

    if (!slider) return;

    const scrollAmount = 160; // مقدار اسکرول بر اساس عرض کارت

    // دکمه بعدی
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }

    // دکمه قبلی
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }

    // سواپ لمسی برای موبایل
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const swipeDistance = touchStartX - touchEndX;

        if (Math.abs(swipeDistance) > 50) {
            if (swipeDistance > 0) {
                // حرکت به چپ → اسکرول به راست
                slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            } else {
                // حرکت به راست → اسکرول به چپ
                slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            }
        }
    });

    // مخفی کردن دکمه‌ها در ابتدا و انتهای اسکرول
    function updateButtonsVisibility() {
        if (!prevBtn || !nextBtn) return;

        const maxScroll = slider.scrollWidth - slider.clientWidth;

        if (slider.scrollLeft <= 10) {
            prevBtn.style.opacity = '0.4';
            prevBtn.style.cursor = 'not-allowed';
        } else {
            prevBtn.style.opacity = '1';
            prevBtn.style.cursor = 'pointer';
        }

        if (slider.scrollLeft >= maxScroll - 10) {
            nextBtn.style.opacity = '0.4';
            nextBtn.style.cursor = 'not-allowed';
        } else {
            nextBtn.style.opacity = '1';
            nextBtn.style.cursor = 'pointer';
        }
    }

    slider.addEventListener('scroll', updateButtonsVisibility);
    window.addEventListener('resize', updateButtonsVisibility);
    setTimeout(updateButtonsVisibility, 100);
})();

// ========== جستجوی دسته‌بندی ==========
const categorySearch = document.getElementById('categorySearch');
const categorySearchBtn = document.getElementById('categorySearchBtn');

if (categorySearchBtn && categorySearch) {
    categorySearchBtn.addEventListener('click', () => {
        const query = categorySearch.value;
        if (query && query.trim()) {
            alert(`🔍 جستجوی دسته‌بندی "${query}"\nدر حال توسعه...`);
        } else {
            alert('🔍 لطفاً نام دسته‌بندی را وارد کنید');
        }
    });

    categorySearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            categorySearchBtn.click();
        }
    });
}

// ========== دکمه نمایش همه ==========
const viewAllBtn = document.getElementById('viewAllCategoriesBtn');
if (viewAllBtn) {
    viewAllBtn.addEventListener('click', () => {
        alert('✨ همه دسته‌بندی‌ها\nدر حال توسعه...');
    });
}

// ========== اجرای رندرها ==========
renderMainCategories();
renderFoodSubCategories();
renderServicesSubCategories();
renderFeaturedCategories();