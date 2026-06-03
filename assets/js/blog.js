// اسکرول اسلایدر با کشیدن انگشت
const slider = document.getElementById('articlesSlider');
if (slider) {
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });
    slider.addEventListener('mouseleave', () => { isDown = false; });
    slider.addEventListener('mouseup', () => { isDown = false; });
    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
    });

    // سواپ لمسی برای موبایل
    let touchStart = 0;
    slider.addEventListener('touchstart', (e) => {
        touchStart = e.changedTouches[0].screenX;
    });
    slider.addEventListener('touchend', (e) => {
        const touchEnd = e.changedTouches[0].screenX;
        const diff = touchStart - touchEnd;
        if (Math.abs(diff) > 50) {
            slider.scrollBy({ left: diff > 0 ? 280 : -280, behavior: 'smooth' });
        }
    });
}

// دکمه بارگذاری بیشتر
const loadMoreBtn = document.getElementById('loadMoreBtn');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        alert('📝 مقالات بیشتر به زودی اضافه می‌شوند!');
    });
}

// هماهنگی با تم دارک/لایت
const savedTheme = localStorage.getItem('pixshow-theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark');
}