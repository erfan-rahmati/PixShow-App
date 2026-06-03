// ========== صفحه درباره ما ==========
(function () {
    // انیمیشن شمارنده آمار
    function animateAboutStats() {
        const statNumbers = document.querySelectorAll('.stat-number-about');
        statNumbers.forEach(el => {
            const target = parseInt(el.getAttribute('data-count'));
            let current = 0;
            const increment = target / 50;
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

    // اسکرول به پایین
    const scrollBtn = document.querySelector('.about-hero-scroll');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', () => {
            document.querySelector('.about-story')?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // دکمه‌ها
    const contactBtn = document.getElementById('contactUsBtn');
    const exploreBtn = document.getElementById('exploreBusinessBtn');
    const startBtn = document.getElementById('startNowBtn');

    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            window.location.href = 'contact.html';
        });
    }

    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            window.location.href = 'category.html';
        });
    }

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            window.location.href = 'category.html';
        });
    }

    // شبکه‌های اجتماعی تیم
    document.querySelectorAll('.team-social-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            alert('🔗 صفحه شبکه اجتماعی به زودی اضافه می‌شود');
        });
    });

    setTimeout(() => {
        animateAboutStats();
    }, 300);
})();

// دکمه CTA صفحه درباره ما
const startNowButton = document.getElementById('startNowBtn');
if (startNowButton) {
    startNowButton.addEventListener('click', () => {
        window.location.href = 'category.html';
    });
}