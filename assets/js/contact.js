// ========== صفحه تماس با ما ==========
(function () {
    // سوالات متداول
    const faqItems = document.querySelectorAll('.faq-question');
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });

    // ارسال فرم
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('✨ پیام شما با موفقیت ارسال شد!\nبه زودی با شما تماس می‌گیریم.');
            contactForm.reset();
        });
    }

    // نقشه (در صورت وجود نشان)
    function initContactMap() {
        const mapContainer = document.getElementById('contactMap');
        if (!mapContainer) return;
        if (typeof nmp_mapboxgl === 'undefined') {
            mapContainer.innerHTML = '<div style="display:flex; align-items:center; justify-content:center; height:100%; background:#e0f2fe; border-radius:20px;"><p style="color:#0052D4;">📍 دفتر مرکزی: ساری، میدان ساعت</p></div>';
            return;
        }

        const map = new nmp_mapboxgl.Map({
            container: "contactMap",
            mapKey: "web.32ccd3e869fe46a191a167728e9fd2e0",
            mapType: nmp_mapboxgl.Map.mapTypes.neshanVector,
            center: [53.0601, 36.5633],
            zoom: 13,
            poi: true,
            traffic: false
        });

        const markerEl = document.createElement('div');
        markerEl.innerHTML = '<div style="background: linear-gradient(135deg, #ef4444, #dc2626); width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 3px rgba(239,68,68,0.3);"><div style="background: white; width: 8px; height: 8px; border-radius: 50%;"></div></div>';
        new nmp_mapboxgl.Marker(markerEl).setLngLat([53.0601, 36.5633]).addTo(map);
    }

    setTimeout(initContactMap, 500);
})();