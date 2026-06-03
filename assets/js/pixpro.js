// ========== انیمیشن شمارنده آمار ==========
function animateStats() {
    const statNumbers = document.querySelectorAll('.hero-stat-number');

    statNumbers.forEach(el => {
        const target = parseInt(el.getAttribute('data-count'));
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current);
            }
        }, 30);
    });
}

// اجرا وقتی صفحه لود شد
setTimeout(animateStats, 300);

// اسلایدر پلن قیمت
// توابع مستقیم جهانی
function scrollPlansRight() {
    const slider = document.getElementById('plansSliderPro');
    if (slider) {
        slider.scrollBy({ left: 280, behavior: 'smooth' });
    }
}

function scrollPlansLeft() {
    const slider = document.getElementById('plansSliderPro');
    if (slider) {
        slider.scrollBy({ left: -280, behavior: 'smooth' });
    }
}

// سواپ لمسی
let touchStart = 0;
const sliderEl = document.getElementById('plansSliderPro');

if (sliderEl) {
    sliderEl.addEventListener('touchstart', function (e) {
        touchStart = e.changedTouches[0].screenX;
    });

    sliderEl.addEventListener('touchend', function (e) {
        const touchEnd = e.changedTouches[0].screenX;
        const diff = touchStart - touchEnd;
        if (Math.abs(diff) > 40) {
            if (diff > 0) {
                scrollPlansRight();
            } else {
                scrollPlansLeft();
            }
        }
    });
}


// ========== اسلایدر نظرات پیکس پرو - نسخه اصلاح شده برای RTL ==========
(function () {
    const slider = document.getElementById('testimonialsSliderPro');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');

    if (!slider) return;

    const scrollAmount = 300;

    // توابع اسکرول
    function scrollRight() {
        slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }

    function scrollLeft() {
        slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }

    // دکمه‌ها در RTL
    if (nextBtn) {
        nextBtn.onclick = function () {
            scrollRight();
        };
    }

    if (prevBtn) {
        prevBtn.onclick = function () {
            scrollLeft();
        };
    }

    // سواپ لمسی برای RTL
    let touchStartX = 0;

    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    slider.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 40) {
            if (diff > 0) {
                // حرکت انگشت به چپ ← اسکرول به راست
                scrollRight();
            } else {
                // حرکت انگشت به راست ← اسکرول به چپ
                scrollLeft();
            }
        }
    });
})();