// ساده ترین روش: مستقیم دکمه را پیدا کن و کلیک را هندل کن
document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('guestLoginBtn');
    if (btn) {
        btn.onclick = function (e) {
            e.preventDefault();
            // تلاش برای باز کردن پاپ‌آپ از چند طریق
            if (typeof openAuthPopup === 'function') {
                openAuthPopup();
            } else if (typeof window.openAuthPopup === 'function') {
                window.openAuthPopup();
            } else {
                var overlay = document.getElementById('authOverlay');
                if (overlay) overlay.classList.add('active');
                else alert('سیستم ورود در حال بارگذاری است');
            }
        };
        console.log('دکمه متصل شد');
    }
});