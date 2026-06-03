// ========== المان‌ها ==========
const bodyEl = document.body;
const menuToggle = document.getElementById('menuToggleBtn');
const closeMain = document.getElementById('closeMainSidebar');
const categoriesMoreBtn = document.getElementById('categoriesMoreBtn');
const backToMainBtn = document.getElementById('backToMainBtn');
const themeBtn = document.getElementById('sidebarThemeBtn');
const loginSidebarBtn = document.getElementById('loginSidebarBtn');
const searchToggle = document.getElementById('searchToggleBtn');
const searchExpandable = document.getElementById('searchExpandable');

// ========== تم دارک/لایت ==========
function setTheme(theme) {
    if (theme === 'dark') {
        bodyEl.classList.add('dark');
        bodyEl.classList.remove('light');
        localStorage.setItem('pixshow-theme', 'dark');
        if (themeBtn) themeBtn.innerHTML = '<i class="fas fa-sun"></i> تغییر تم';
    } else {
        bodyEl.classList.add('light');
        bodyEl.classList.remove('dark');
        localStorage.setItem('pixshow-theme', 'light');
        if (themeBtn) themeBtn.innerHTML = '<i class="fas fa-moon"></i> تغییر تم';
    }
}
function toggleTheme() {
    if (bodyEl.classList.contains('light')) setTheme('dark');
    else setTheme('light');
}
const savedTheme = localStorage.getItem('pixshow-theme');
savedTheme ? setTheme(savedTheme) : setTheme('light');
if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

// ========== مدیریت سایدبارها ==========
const mainSidebar = document.getElementById('mainSidebar');
const secondSidebar = document.getElementById('secondSidebar');
const thirdSidebar = document.getElementById('thirdSidebar');
const menuToggleBtn = document.getElementById('menuToggleBtn');
const closeMainSidebar = document.getElementById('closeMainSidebar');
const categoriesMoreBtnSidebar = document.getElementById('categoriesMoreBtn');
const backToMainBtnSidebar = document.getElementById('backToMainBtn');
const backToSecondBtnSidebar = document.getElementById('backToSecondBtn');

function openMainSidebar() { if (mainSidebar) mainSidebar.classList.add('open'); }
function closeMainSidebarFunc() { if (mainSidebar) mainSidebar.classList.remove('open'); }
function openSecondSidebar() {
    if (secondSidebar) secondSidebar.classList.add('open');
    closeMainSidebarFunc();
}
function closeSecondSidebarFunc() { if (secondSidebar) secondSidebar.classList.remove('open'); }
function openThirdSidebar() {
    if (thirdSidebar) thirdSidebar.classList.add('open');
    closeSecondSidebarFunc();
}
function closeThirdSidebarFunc() { if (thirdSidebar) thirdSidebar.classList.remove('open'); }
function backToMain() {
    closeSecondSidebarFunc();
    openMainSidebar();
}
function backToSecond() {
    closeThirdSidebarFunc();
    openSecondSidebar();
}

if (menuToggleBtn) menuToggleBtn.addEventListener('click', openMainSidebar);
if (closeMainSidebar) closeMainSidebar.addEventListener('click', closeMainSidebarFunc);
if (categoriesMoreBtnSidebar) categoriesMoreBtnSidebar.addEventListener('click', openSecondSidebar);
if (backToMainBtnSidebar) backToMainBtnSidebar.addEventListener('click', backToMain);

// ========== لینک "غذا و خوراکی" ==========
const foodCategoryLink = document.querySelector('#secondSidebar .category-list a:first-child');
if (foodCategoryLink) {
    const newFoodLink = foodCategoryLink.cloneNode(true);
    foodCategoryLink.parentNode.replaceChild(newFoodLink, foodCategoryLink);
    newFoodLink.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openThirdSidebar();
    });
}

// ========== لینک‌های دیگر سایدبار دوم ==========
document.querySelectorAll('#secondSidebar .category-list a').forEach(link => {
    const linkText = link.innerText.trim();
    if (linkText !== 'غذا و خوراکی') {
        const newLink = link.cloneNode(true);
        link.parentNode.replaceChild(newLink, link);
        newLink.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (secondSidebar) secondSidebar.classList.remove('open');
            if (mainSidebar) mainSidebar.classList.remove('open');
            window.location.href = `business-list.html?category=${encodeURIComponent(linkText)}`;
        });
    }
});

// ========== دکمه برگشت ==========
if (backToSecondBtnSidebar) {
    backToSecondBtnSidebar.addEventListener('click', backToSecond);
}

// ========== لینک‌های سایدبار سوم ==========
document.querySelectorAll('#thirdSidebar .category-list a').forEach(link => {
    const newLink = link.cloneNode(true);
    link.parentNode.replaceChild(newLink, link);
    newLink.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const subcategory = newLink.getAttribute('data-subcategory') || newLink.innerText.trim();
        if (thirdSidebar) thirdSidebar.classList.remove('open');
        if (secondSidebar) secondSidebar.classList.remove('open');
        if (mainSidebar) mainSidebar.classList.remove('open');
        window.location.href = `business-list.html?category=غذا و خوراکی&subcategory=${encodeURIComponent(subcategory)}`;
    });
});

// ========== لینک‌های سایدبار اصلی ==========
document.querySelectorAll('.sidebar-menu-item a').forEach(link => {
    const newLink = link.cloneNode(true);
    link.parentNode.replaceChild(newLink, link);
    const text = newLink.innerText.trim();
    if (text.includes('تماس با ما')) {
        newLink.addEventListener('click', (e) => { e.preventDefault(); window.location.href = 'contact.html'; });
    }
    else if (text.includes('درباره ما')) {
        newLink.addEventListener('click', (e) => { e.preventDefault(); window.location.href = 'about.html'; });
    }
    else if (text.includes('وبلاگ')) {
        newLink.addEventListener('click', (e) => { e.preventDefault(); window.location.href = 'blog.html'; });
    }
});

// ========== جستجو ==========
(function () {
    const searchBtn = document.getElementById('searchToggleBtn');
    const searchContainer = document.getElementById('searchExpandable');
    const searchInput = document.getElementById('searchInput');
    const searchExec = document.getElementById('searchExecBtn');
    if (!searchBtn || !searchContainer) return;
    function closeSearchBox() {
        if (searchContainer.classList.contains('open')) {
            searchContainer.classList.remove('open');
            document.body.classList.remove('no-scroll');
            if (window.innerWidth <= 500) {
                document.body.style.position = '';
                document.body.style.top = '';
                document.body.style.width = '';
                document.body.style.height = '';
            }
        }
    }
    function openSearchBox() {
        if (!searchContainer.classList.contains('open')) {
            searchContainer.classList.add('open');
            document.body.classList.add('no-scroll');
            if (window.innerWidth <= 500) {
                const scrollY = window.scrollY;
                document.body.style.position = 'fixed';
                document.body.style.top = `-${scrollY}px`;
                document.body.style.width = '100%';
                document.body.style.height = '100%';
            }
            setTimeout(() => { if (searchInput) searchInput.focus(); }, 50);
        }
    }
    const newSearchBtn = searchBtn.cloneNode(true);
    searchBtn.parentNode.replaceChild(newSearchBtn, searchBtn);
    newSearchBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (searchContainer.classList.contains('open')) closeSearchBox();
        else openSearchBox();
    });
    if (searchExec) {
        const newSearchExec = searchExec.cloneNode(true);
        searchExec.parentNode.replaceChild(newSearchExec, searchExec);
        newSearchExec.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            const query = searchInput ? searchInput.value : '';
            if (query && query.trim()) {
                alert(`🔍 جستجوی "${query}" در کسب و کارهای مازندران`);
                closeSearchBox();
                if (searchInput) searchInput.value = '';
            } else {
                alert('🔍 لطفاً عبارت جستجو را وارد کنید');
            }
        });
    }
    if (searchInput) {
        const newSearchInput = searchInput.cloneNode(true);
        searchInput.parentNode.replaceChild(newSearchInput, searchInput);
        newSearchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const execBtn = document.getElementById('searchExecBtn');
                if (execBtn) execBtn.click();
            }
        });
        const updatedSearchInput = document.getElementById('searchInput');
        if (updatedSearchInput) {
            updatedSearchInput.addEventListener('blur', function () {
                setTimeout(() => {
                    if (!searchContainer.classList.contains('open')) return;
                    if (document.activeElement !== updatedSearchInput && document.activeElement !== document.getElementById('searchExecBtn')) {
                        closeSearchBox();
                    }
                }, 200);
            });
        }
    }
    document.addEventListener('click', function (e) {
        if (!searchContainer.classList.contains('open')) return;
        const isClickOnSearchBtn = newSearchBtn.contains(e.target);
        const isClickOnSearchContainer = searchContainer.contains(e.target);
        if (!isClickOnSearchBtn && !isClickOnSearchContainer) closeSearchBox();
    });
    searchContainer.addEventListener('click', function (e) { e.stopPropagation(); });
    window.addEventListener('orientationchange', function () { closeSearchBox(); });
    window.addEventListener('resize', function () { closeSearchBox(); });
})();

// ========== دکمه ثبت نام ==========
(function () {
    // ایجاد استایل‌های پاپ‌آپ
    const popupStyles = document.createElement('style');
    popupStyles.textContent = `
        /* ========== پاپ‌آپ ورود/ثبت نام ========== */
        .auth-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.75);
            backdrop-filter: blur(12px);
            z-index: 2000;
            display: none;
            justify-content: center;
            align-items: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        .auth-overlay.active {
            display: flex;
            opacity: 1;
        }
        .auth-popup {
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            border-radius: 32px;
            width: 90%;
            max-width: 340px;
            padding: 0;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(0, 82, 212, 0.2);
            animation: authFadeInUp 0.35s ease;
            direction: rtl;
            overflow: hidden;
        }
        body.dark .auth-popup {
            background: rgba(20, 25, 45, 0.98);
            border-color: rgba(0, 82, 212, 0.3);
        }
        @keyframes authFadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .auth-popup-header {
            padding: 20px 20px 0 20px;
            text-align: center;
            position: relative;
            border-bottom: 1px solid rgba(0, 82, 212, 0.1);
        }
        .auth-back-btn {
            position: absolute;
            right: 16px;
            top: 20px;
            background: rgba(0, 82, 212, 0.1);
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            cursor: pointer;
            color: #0052D4;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
            font-size: 16px;
        }
        .auth-back-btn:hover {
            background: rgba(0, 82, 212, 0.2);
            transform: scale(1.05);
        }
        body.dark .auth-back-btn {
            color: #6FB1FC;
            background: rgba(0, 82, 212, 0.2);
        }
        .auth-close-btn {
            position: absolute;
            left: 16px;
            top: 20px;
            background: rgba(0, 82, 212, 0.1);
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            cursor: pointer;
            color: #0052D4;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
            font-size: 18px;
        }
        .auth-close-btn:hover {
            background: rgba(0, 82, 212, 0.2);
            transform: rotate(90deg) scale(1.05);
        }
        body.dark .auth-close-btn {
            color: #6FB1FC;
            background: rgba(0, 82, 212, 0.2);
        }
        .auth-logo {
            display: flex;
            justify-content: center;
            margin-bottom: 12px;
            margin-top: 8px;
        }
        .auth-logo img {
            height: 36px;
            width: auto;
        }
        .auth-popup-header h3 {
            font-size: 20px;
            font-weight: 800;
            background: linear-gradient(135deg, #0052D4, #4364F7);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            margin-bottom: 6px;
        }
        .auth-popup-header p {
            font-size: 11px;
            color: #64748b;
            margin-bottom: 16px;
        }
        body.dark .auth-popup-header p {
            color: #94a3b8;
        }
        .auth-popup-body {
            padding: 24px 20px;
        }
        .auth-input-group {
            margin-bottom: 16px;
        }
        .auth-input-group label {
            display: block;
            font-size: 12px;
            font-weight: 600;
            margin-bottom: 6px;
            color: #1e293b;
        }
        body.dark .auth-input-group label {
            color: #e2e8f0;
        }
        .auth-input-group input {
            width: 100%;
            padding: 12px 16px;
            background: rgba(0, 82, 212, 0.05);
            border: 1.5px solid rgba(0, 82, 212, 0.15);
            border-radius: 14px;
            font-size: 14px;
            outline: none;
            color: inherit;
            transition: all 0.3s;
            text-align: right;
        }
        body.dark .auth-input-group input {
            background: rgba(0, 82, 212, 0.1);
            border-color: rgba(0, 82, 212, 0.25);
            color: #f1f5f9;
        }
        .auth-input-group input:focus {
            border-color: #0052D4;
            box-shadow: 0 0 0 3px rgba(0, 82, 212, 0.15);
        }
        .auth-btn {
            width: 100%;
            background: linear-gradient(135deg, #0052D4, #4364F7);
            border: none;
            padding: 12px;
            border-radius: 14px;
            color: white;
            font-weight: 700;
            font-size: 14px;
            cursor: pointer;
            transition: all 0.3s;
            margin-top: 8px;
        }
        .auth-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(0, 82, 212, 0.3);
        }
        .auth-btn-outline {
            background: transparent;
            border: 1.5px solid #0052D4;
            color: #0052D4;
        }
        body.dark .auth-btn-outline {
            border-color: #6FB1FC;
            color: #6FB1FC;
        }
        .auth-btn-outline:hover {
            background: rgba(0, 82, 212, 0.1);
            box-shadow: none;
        }
        .auth-link-btn {
            background: none;
            border: none;
            color: #0052D4;
            font-weight: 600;
            font-size: 13px;
            cursor: pointer;
            width: 100%;
            text-align: center;
            padding: 12px;
            margin-top: 8px;
            transition: all 0.3s;
        }
        body.dark .auth-link-btn {
            color: #6FB1FC;
        }
        .auth-link-btn:hover {
            text-decoration: underline;
        }
        .auth-timer {
            text-align: center;
            font-size: 12px;
            color: #0052D4;
            font-weight: 600;
            margin: 12px 0;
        }
        .auth-resend-btn {
            background: none;
            border: none;
            color: #0052D4;
            font-weight: 600;
            font-size: 12px;
            cursor: pointer;
            opacity: 0.5;
            transition: all 0.3s;
            width: 100%;
            text-align: center;
            padding: 8px;
        }
        body.dark .auth-resend-btn {
            color: #6FB1FC;
        }
        .auth-resend-btn.active {
            opacity: 1;
        }
        .auth-error {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            border-radius: 12px;
            padding: 10px;
            margin-bottom: 16px;
            font-size: 11px;
            color: #ef4444;
            text-align: center;
            display: none;
        }
        .auth-success {
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(34, 197, 94, 0.3);
            border-radius: 12px;
            padding: 10px;
            margin-bottom: 16px;
            font-size: 11px;
            color: #22c55e;
            text-align: center;
            display: none;
        }
        .auth-options {
            display: flex;
            flex-direction: column;
            gap: 10px;
            margin-top: 16px;
        }
    `;
    document.head.appendChild(popupStyles);

    // ساختار HTML پاپ‌آپ
    const authHTML = `
        <div class="auth-overlay" id="authOverlay">
            <div class="auth-popup" id="authPopup">
                <div class="auth-popup-header">
                    <button class="auth-back-btn" id="authBackBtn" style="display: none;">
                        <i class="fas fa-arrow-right"></i>
                    </button>
                    <button class="auth-close-btn" id="authCloseBtn">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="auth-logo">
                        <img src="assets/image/Logo-Type.png" alt="PixShow">
                    </div>
                    <h3 id="authTitle">ثبت نام در PixShow</h3>
                    <p id="authSubtitle">برای ثبت نام اطلاعات خود را وارد کنید</p>
                </div>
                <div class="auth-popup-body">
                    <div class="auth-error" id="authErrorMsg"></div>
                    <div class="auth-success" id="authSuccessMsg"></div>
                    
                    <!-- صفحه ثبت نام (پیش‌فرض) -->
                    <div id="authRegisterPage">
                        <div class="auth-input-group">
                            <label>نام و نام خانوادگی</label>
                            <input type="text" id="authFullnameInput" placeholder="مثال: علیرضا حسینی">
                        </div>
                        <div class="auth-input-group">
                            <label>شماره موبایل</label>
                            <input type="tel" id="authPhoneInput" placeholder="مثال: 09123456789" maxlength="11">
                        </div>
                        <button class="auth-btn" id="authRegisterBtn">ثبت نام</button>
                        <button class="auth-link-btn" id="authGoToLoginBtn">حساب کاربری دارید؟ وارد شوید</button>
                    </div>
                    
                    <!-- صفحه ورود (شماره موبایل) -->
                    <div id="authLoginPage" style="display: none;">
                        <div class="auth-input-group">
                            <label>شماره موبایل</label>
                            <input type="tel" id="authLoginPhoneInput" placeholder="مثال: 09123456789" maxlength="11">
                        </div>
                        <button class="auth-btn" id="authCheckLoginBtn">ورود</button>
                        <button class="auth-link-btn" id="authGoToRegisterBtn">ثبت نام نکرده‌اید؟ ثبت نام کنید</button>
                    </div>
                    
                    <!-- صفحه انتخاب روش ورود (بعد از وارد کردن شماره) -->
                    <div id="authMethodPage" style="display: none;">
                        <div class="auth-input-group">
                            <label>شماره موبایل</label>
                            <input type="tel" id="authMethodPhoneInput" readonly style="background: rgba(0,0,0,0.05);">
                        </div>
                        <div class="auth-options">
                            <button class="auth-btn auth-btn-outline" id="authPasswordMethodBtn">ورود با رمز عبور</button>
                            <button class="auth-btn auth-btn-outline" id="authOtpMethodBtn">ورود با کد یکبارمصرف</button>
                        </div>
                        <button class="auth-link-btn" id="authBackToLoginBtn">بازگشت</button>
                    </div>
                    
                    <!-- صفحه ورود با رمز عبور -->
                    <div id="authPasswordPage" style="display: none;">
                        <div class="auth-input-group">
                            <label>رمز عبور</label>
                            <input type="password" id="authPasswordInput" placeholder="رمز عبور خود را وارد کنید">
                        </div>
                        <button class="auth-btn" id="authLoginWithPasswordBtn">ورود</button>
                        <button class="auth-link-btn" id="authBackToMethodBtn">بازگشت</button>
                    </div>
                    
                    <!-- صفحه کد یکبارمصرف (برای ثبت نام و ورود با کد) -->
                    <div id="authOtpPage" style="display: none;">
                        <div class="auth-input-group">
                            <label>کد یکبارمصرف</label>
                            <input type="text" id="authOtpInput" placeholder="کد ۴ رقمی" maxlength="4">
                        </div>
                        <div class="auth-timer" id="authTimer">زمان باقیمانده: 02:00</div>
                        <button class="auth-resend-btn" id="authResendBtn" disabled>ارسال مجدد کد</button>
                        <button class="auth-btn" id="authVerifyBtn">تایید و ورود</button>
                        <button class="auth-link-btn" id="authBackFromOtpBtn">بازگشت</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', authHTML);

    // المان‌ها
    const overlay = document.getElementById('authOverlay');
    const backBtn = document.getElementById('authBackBtn');
    const closeBtn = document.getElementById('authCloseBtn');

    // صفحات
    const registerPage = document.getElementById('authRegisterPage');
    const loginPage = document.getElementById('authLoginPage');
    const methodPage = document.getElementById('authMethodPage');
    const passwordPage = document.getElementById('authPasswordPage');
    const otpPage = document.getElementById('authOtpPage');

    const title = document.getElementById('authTitle');
    const subtitle = document.getElementById('authSubtitle');

    // فیلدهای ثبت نام
    const fullnameInput = document.getElementById('authFullnameInput');
    const phoneInput = document.getElementById('authPhoneInput');

    // فیلدهای ورود
    const loginPhoneInput = document.getElementById('authLoginPhoneInput');
    const methodPhoneInput = document.getElementById('authMethodPhoneInput');
    const passwordInput = document.getElementById('authPasswordInput');
    const otpInput = document.getElementById('authOtpInput');

    // دکمه‌ها
    const registerBtn = document.getElementById('authRegisterBtn');
    const goToLoginBtn = document.getElementById('authGoToLoginBtn');
    const goToRegisterBtn = document.getElementById('authGoToRegisterBtn');
    const checkLoginBtn = document.getElementById('authCheckLoginBtn');
    const passwordMethodBtn = document.getElementById('authPasswordMethodBtn');
    const otpMethodBtn = document.getElementById('authOtpMethodBtn');
    const loginWithPasswordBtn = document.getElementById('authLoginWithPasswordBtn');
    const verifyBtn = document.getElementById('authVerifyBtn');
    const resendBtn = document.getElementById('authResendBtn');
    const backToLoginBtn = document.getElementById('authBackToLoginBtn');
    const backToMethodBtn = document.getElementById('authBackToMethodBtn');
    const backFromOtpBtn = document.getElementById('authBackFromOtpBtn');

    const timerText = document.getElementById('authTimer');
    const errorMsg = document.getElementById('authErrorMsg');
    const successMsg = document.getElementById('authSuccessMsg');

    // متغیرهای وضعیت
    let currentPage = 'register';
    let userPhone = '';
    let userFullname = '';
    let timerInterval = null;
    let timeLeft = 120;
    let otpMode = 'register'; // 'register' یا 'login'

    // دیتای شبیه‌سازی شده کاربران
    const mockUsers = {
        '09123456789': { password: '123456', name: 'علی رضایی', fullname: 'علی رضایی' },
        '09987654321': { password: '654321', name: 'سارا محمدی', fullname: 'سارا محمدی' }
    };

    function showError(msg) {
        errorMsg.textContent = msg;
        errorMsg.style.display = 'block';
        setTimeout(() => {
            errorMsg.style.display = 'none';
        }, 3000);
    }

    function showSuccess(msg) {
        successMsg.textContent = msg;
        successMsg.style.display = 'block';
        setTimeout(() => {
            successMsg.style.display = 'none';
        }, 3000);
    }

    function stopTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function startTimer() {
        stopTimer();
        timeLeft = 120;
        updateTimerDisplay();
        timerInterval = setInterval(() => {
            if (timeLeft <= 1) {
                stopTimer();
                timerText.innerText = 'زمان به پایان رسید';
                resendBtn.disabled = false;
                resendBtn.classList.add('active');
            } else {
                timeLeft--;
                updateTimerDisplay();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerText.innerText = `زمان باقیمانده: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    function resetToRegister() {
        currentPage = 'register';
        registerPage.style.display = 'block';
        loginPage.style.display = 'none';
        methodPage.style.display = 'none';
        passwordPage.style.display = 'none';
        otpPage.style.display = 'none';
        backBtn.style.display = 'none';
        title.innerHTML = 'ثبت نام در PixShow';
        subtitle.innerHTML = 'برای ثبت نام اطلاعات خود را وارد کنید';
        fullnameInput.value = '';
        phoneInput.value = '';
        loginPhoneInput.value = '';
        passwordInput.value = '';
        otpInput.value = '';
        userPhone = '';
        userFullname = '';
        stopTimer();
    }

    function goToLogin() {
        currentPage = 'login';
        registerPage.style.display = 'none';
        loginPage.style.display = 'block';
        methodPage.style.display = 'none';
        passwordPage.style.display = 'none';
        otpPage.style.display = 'none';
        backBtn.style.display = 'flex';
        title.innerHTML = 'ورود به PixShow';
        subtitle.innerHTML = 'برای ورود شماره موبایل خود را وارد کنید';
        loginPhoneInput.value = '';
    }

    function goToRegister() {
        resetToRegister();
    }

    // ثبت نام کاربر جدید
    function registerUser() {
        const fullname = fullnameInput.value.trim();
        const phone = phoneInput.value.trim();

        if (!fullname) {
            showError('لطفاً نام و نام خانوادگی را وارد کنید');
            return;
        }
        if (!phone) {
            showError('لطفاً شماره موبایل را وارد کنید');
            return;
        }
        if (!phone.match(/^09[0-9]{9}$/)) {
            showError('شماره موبایل باید با 09 شروع شود و 11 رقم باشد');
            return;
        }

        userPhone = phone;
        userFullname = fullname;
        otpMode = 'register';

        // رفتن به صفحه کد یکبارمصرف
        currentPage = 'otp';
        registerPage.style.display = 'none';
        loginPage.style.display = 'none';
        methodPage.style.display = 'none';
        passwordPage.style.display = 'none';
        otpPage.style.display = 'block';
        backBtn.style.display = 'flex';
        title.innerHTML = 'تایید کد یکبارمصرف';
        subtitle.innerHTML = `${userFullname} عزیز، کد تایید به شماره ${userPhone} ارسال شد`;
        startTimer();
        showSuccess('کد تایید برای شما ارسال شد');
        console.log('کد یکبارمصرف:', '1234');
    }

    // بررسی شماره برای ورود
    function checkLogin() {
        const phone = loginPhoneInput.value.trim();
        if (!phone) {
            showError('لطفاً شماره موبایل را وارد کنید');
            return;
        }
        if (!phone.match(/^09[0-9]{9}$/)) {
            showError('شماره موبایل باید با 09 شروع شود و 11 رقم باشد');
            return;
        }

        userPhone = phone;
        const existingUser = mockUsers[phone];

        if (existingUser) {
            userFullname = existingUser.fullname;
        } else {
            userFullname = '';
        }

        // رفتن به صفحه انتخاب روش ورود
        currentPage = 'method';
        registerPage.style.display = 'none';
        loginPage.style.display = 'none';
        methodPage.style.display = 'block';
        passwordPage.style.display = 'none';
        otpPage.style.display = 'none';
        backBtn.style.display = 'flex';
        methodPhoneInput.value = phone;
        title.innerHTML = 'انتخاب روش ورود';
        subtitle.innerHTML = existingUser ? `${existingUser.name} عزیز، روش ورود را انتخاب کنید` : 'روش ورود خود را انتخاب کنید';
    }

    // ورود با رمز عبور
    function showPasswordLogin() {
        currentPage = 'password';
        registerPage.style.display = 'none';
        loginPage.style.display = 'none';
        methodPage.style.display = 'none';
        passwordPage.style.display = 'block';
        otpPage.style.display = 'none';
        backBtn.style.display = 'flex';
        title.innerHTML = 'ورود با رمز عبور';
        subtitle.innerHTML = `خوش آمدید ${userFullname || 'کاربر عزیز'}`;
        passwordInput.value = '';
    }

    // ورود با کد یکبارمصرف
    function showOtpLogin() {
        otpMode = 'login';
        currentPage = 'otp';
        registerPage.style.display = 'none';
        loginPage.style.display = 'none';
        methodPage.style.display = 'none';
        passwordPage.style.display = 'none';
        otpPage.style.display = 'block';
        backBtn.style.display = 'flex';
        title.innerHTML = 'تایید کد یکبارمصرف';
        subtitle.innerHTML = `کد تایید به شماره ${userPhone} ارسال شد`;
        startTimer();
        showSuccess('کد تایید برای شما ارسال شد');
        console.log('کد یکبارمصرف:', '1234');
    }

    // تایید کد یکبارمصرف
    function verifyOtp() {
        const otp = otpInput.value.trim();
        if (!otp) {
            showError('لطفاً کد تایید را وارد کنید');
            return;
        }
        if (otp !== '1234') {
            showError('کد وارد شده صحیح نیست');
            return;
        }

        if (otpMode === 'register') {
            // ثبت نام جدید
            showSuccess(`ثبت نام شما با موفقیت انجام شد`);
            setTimeout(() => {
                closeAuthPopup();
                notify.success(`خوش آمدید ${userFullname}`, 'ثبت نام موفق');
            }, 1000);
        } else {
            // ورود با کد
            showSuccess(`ورود شما با موفقیت انجام شد`);
            setTimeout(() => {
                closeAuthPopup();
                notify.success(`خوش آمدید ${userFullname || userPhone}`, 'ورود موفق');
            }, 1000);
        }
    }

    // ورود با رمز عبور (اجرای واقعی)
    function loginWithPassword() {
        const password = passwordInput.value.trim();
        if (!password) {
            showError('لطفاً رمز عبور را وارد کنید');
            return;
        }
        const user = mockUsers[userPhone];
        if (user && user.password === password) {
            showSuccess(`ورود شما با موفقیت انجام شد`);
            setTimeout(() => {
                closeAuthPopup();
                notify.success(`خوش آمدید ${user.name}`, 'ورود موفق');
            }, 1000);
        } else {
            showError('رمز عبور اشتباه است');
        }
    }

    // ارسال مجدد کد
    function resendCode() {
        if (resendBtn.disabled) return;
        stopTimer();
        startTimer();
        resendBtn.disabled = true;
        resendBtn.classList.remove('active');
        showSuccess('کد جدید برای شما ارسال شد');
        console.log('کد جدید ارسال شد: 1234');
    }

    // بازگشت به صفحه قبل
    function goBack() {
        switch (currentPage) {
            case 'login':
                resetToRegister();
                break;
            case 'method':
                goToLogin();
                break;
            case 'password':
                checkLogin();
                break;
            case 'otp':
                if (otpMode === 'register') {
                    resetToRegister();
                } else {
                    checkLogin();
                }
                break;
            default:
                resetToRegister();
        }
    }

    function openAuthPopup() {
        resetToRegister();
        overlay.classList.add('active');
    }

    function closeAuthPopup() {
        overlay.classList.remove('active');
        resetToRegister();
    }

    // اتصال به دکمه سایدبار
    const loginSidebarBtnOriginal = document.getElementById('loginSidebarBtn');
    if (loginSidebarBtnOriginal) {
        const newLoginBtn = loginSidebarBtnOriginal.cloneNode(true);
        loginSidebarBtnOriginal.parentNode.replaceChild(newLoginBtn, loginSidebarBtnOriginal);
        newLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openAuthPopup();
        });
    }

    // رویدادها
    if (registerBtn) registerBtn.addEventListener('click', registerUser);
    if (goToLoginBtn) goToLoginBtn.addEventListener('click', goToLogin);
    if (goToRegisterBtn) goToRegisterBtn.addEventListener('click', goToRegister);
    if (checkLoginBtn) checkLoginBtn.addEventListener('click', checkLogin);
    if (passwordMethodBtn) passwordMethodBtn.addEventListener('click', showPasswordLogin);
    if (otpMethodBtn) otpMethodBtn.addEventListener('click', showOtpLogin);
    if (loginWithPasswordBtn) loginWithPasswordBtn.addEventListener('click', loginWithPassword);
    if (verifyBtn) verifyBtn.addEventListener('click', verifyOtp);
    if (resendBtn) resendBtn.addEventListener('click', resendCode);
    if (backToLoginBtn) backToLoginBtn.addEventListener('click', goToLogin);
    if (backToMethodBtn) backToMethodBtn.addEventListener('click', checkLogin);
    if (backFromOtpBtn) backFromOtpBtn.addEventListener('click', goBack);
    if (backBtn) backBtn.addEventListener('click', goBack);
    if (closeBtn) closeBtn.addEventListener('click', closeAuthPopup);

    // بستن با کلیک روی overlay
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeAuthPopup();
        });
    }

    // Enter key support
    if (fullnameInput) {
        fullnameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') registerUser();
        });
    }
    if (phoneInput) {
        phoneInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') registerUser();
        });
    }
    if (loginPhoneInput) {
        loginPhoneInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') checkLogin();
        });
    }
    if (passwordInput) {
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') loginWithPassword();
        });
    }
    if (otpInput) {
        otpInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') verifyOtp();
        });
    }

    console.log('سیستم ورود/ثبت نام با روند جدید بارگذاری شد');
})();

// ========== سیستم ثبت کسب و کار ==========
(function () {
    // ایجاد استایل‌های پاپ‌آپ
    const businessStyles = document.createElement('style');
    businessStyles.textContent = `
        /* ========== پاپ‌آپ ثبت کسب و کار ========== */
        .business-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.85);
            backdrop-filter: blur(12px);
            z-index: 2000;
            display: none;
            justify-content: center;
            align-items: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        .business-overlay.active {
            display: flex;
            opacity: 1;
        }
        .business-popup {
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            border-radius: 32px;
            width: 90%;
            max-width: 380px;
            max-height: 85vh;
            padding: 0;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(0, 82, 212, 0.2);
            animation: businessFadeInUp 0.35s ease;
            direction: rtl;
            overflow: hidden;
            display: flex;
            flex-direction: column;
        }
        body.dark .business-popup {
            background: rgba(20, 25, 45, 0.98);
            border-color: rgba(0, 82, 212, 0.3);
        }
        @keyframes businessFadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .business-popup-header {
            padding: 20px 20px 0 20px;
            text-align: center;
            position: relative;
            border-bottom: 1px solid rgba(0, 82, 212, 0.1);
        }
        .business-back-btn {
            position: absolute;
            right: 16px;
            top: 20px;
            background: rgba(0, 82, 212, 0.1);
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            cursor: pointer;
            color: #0052D4;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
            font-size: 16px;
        }
        .business-back-btn:hover {
            background: rgba(0, 82, 212, 0.2);
            transform: scale(1.05);
        }
        .business-close-btn {
            position: absolute;
            left: 16px;
            top: 20px;
            background: rgba(0, 82, 212, 0.1);
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            cursor: pointer;
            color: #0052D4;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
            font-size: 18px;
        }
        .business-close-btn:hover {
            background: rgba(0, 82, 212, 0.2);
            transform: rotate(90deg) scale(1.05);
        }
        .business-logo {
            display: flex;
            justify-content: center;
            margin-bottom: 12px;
            margin-top: 8px;
        }
        .business-logo img {
            height: 36px;
            width: auto;
        }
        .business-popup-header h3 {
            font-size: 20px;
            font-weight: 800;
            background: linear-gradient(135deg, #0052D4, #4364F7);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            margin-bottom: 6px;
        }
        .business-popup-header p {
            font-size: 11px;
            color: #64748b;
            margin-bottom: 16px;
        }
        .business-popup-body {
            padding: 24px 20px;
            overflow-y: auto;
            flex: 1;
        }
        .business-input-group {
            margin-bottom: 16px;
        }
        .business-input-group label {
            display: block;
            font-size: 12px;
            font-weight: 600;
            margin-bottom: 6px;
            color: #1e293b;
        }
        body.dark .business-input-group label {
            color: #e2e8f0;
        }
        .business-input-group input,
        .business-input-group select {
            width: 100%;
            padding: 12px 16px;
            background: rgba(0, 82, 212, 0.05);
            border: 1.5px solid rgba(0, 82, 212, 0.15);
            border-radius: 14px;
            font-size: 14px;
            outline: none;
            color: inherit;
            transition: all 0.3s;
            text-align: right;
        }
        body.dark .business-input-group input,
        body.dark .business-input-group select {
            background: rgba(0, 82, 212, 0.1);
            border-color: rgba(0, 82, 212, 0.25);
            color: #f1f5f9;
        }
        .business-input-group input:focus,
        .business-input-group select:focus {
            border-color: #0052D4;
            box-shadow: 0 0 0 3px rgba(0, 82, 212, 0.15);
        }
        .business-btn {
            width: 100%;
            background: linear-gradient(135deg, #0052D4, #4364F7);
            border: none;
            padding: 12px;
            border-radius: 14px;
            color: white;
            font-weight: 700;
            font-size: 14px;
            cursor: pointer;
            transition: all 0.3s;
            margin-top: 8px;
        }
        .business-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(0, 82, 212, 0.3);
        }
        .business-timer {
            text-align: center;
            font-size: 12px;
            color: #0052D4;
            font-weight: 600;
            margin: 12px 0;
        }
        .business-resend-btn {
            background: none;
            border: none;
            color: #0052D4;
            font-weight: 600;
            font-size: 12px;
            cursor: pointer;
            opacity: 0.5;
            transition: all 0.3s;
            width: 100%;
            text-align: center;
            padding: 8px;
        }
        .business-resend-btn.active {
            opacity: 1;
        }
        .business-error {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            border-radius: 12px;
            padding: 10px;
            margin-bottom: 16px;
            font-size: 11px;
            color: #ef4444;
            text-align: center;
            display: none;
        }
        .business-success {
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(34, 197, 94, 0.3);
            border-radius: 12px;
            padding: 10px;
            margin-bottom: 16px;
            font-size: 11px;
            color: #22c55e;
            text-align: center;
            display: none;
        }
        /* نقشه کوچک */
        .map-preview {
            width: 100%;
            height: 180px;
            background: #e2e8f0;
            border-radius: 14px;
            margin-bottom: 12px;
            position: relative;
            overflow: hidden;
            cursor: pointer;
        }
        body.dark .map-preview {
            background: #1e293b;
        }
        .map-placeholder {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: #64748b;
        }
        .map-placeholder i {
            font-size: 32px;
            margin-bottom: 8px;
        }
        .location-input-group {
            display: flex;
            gap: 8px;
        }
        .location-input-group input {
            flex: 1;
        }
        .location-input-group button {
            width: auto;
            padding: 0 16px;
            margin: 0;
        }
        /* استپ ایندیکاتور */
        .step-indicator {
            display: flex;
            justify-content: center;
            gap: 8px;
            margin-bottom: 24px;
        }
        .step-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: rgba(0, 82, 212, 0.3);
            transition: all 0.3s;
        }
        .step-dot.active {
            width: 24px;
            border-radius: 4px;
            background: linear-gradient(135deg, #0052D4, #4364F7);
        }
        .step-dot.completed {
            background: #22c55e;
        }
    `;
    document.head.appendChild(businessStyles);

    // دیتای دسته‌بندی‌ها و زیرگروه‌ها
    const categoriesData = {
        'غذا و خوراکی': ['رستوران', 'فست فود', 'کافه و کافی شاپ', 'بستنی فروشی', 'نانوایی', 'تهیه غذا و کترینگ', 'قنادی', 'کله پزی', 'میوه فروشی', 'آش و حلیم فروشی'],
        'خدمات زیبایی': ['آرایشگاه زنانه', 'آرایشگاه مردانه', 'سالن زیبایی', 'کلینیک پوست و مو', 'میکاپ حرفه‌ای', 'کاشت ناخن', 'تاتو و تتو'],
        'پزشکی و سلامت': ['پزشک عمومی', 'متخصص', 'دندانپزشکی', 'داروخانه', 'فیزیوتراپی', 'ماساژ درمانی', 'آزمایشگاه'],
        'اقامت و سفر': ['هتل', 'ویلا', 'بومگردی', 'اقامتگاه سنتی', 'کمپینگ', 'آژانس مسافرتی', 'تور گردشگری'],
        'بیمه، املاک و حقوقی': ['بیمه', 'مشاور املاک', 'وکیل', 'دفتر اسناد رسمی', 'مشاور حقوقی'],
        'خدمات و تعمیرات': ['تعمیرات موبایل', 'تعمیرات لوازم خانگی', 'سرمایش و گرمایش', 'لوله کشی', 'برق کاری', 'نقاشی ساختمان'],
        'آموزش': ['آموزش زبان', 'آموزش موسیقی', 'آموزش کامپیوتر', 'کلاس کنکور', 'مهدکودک', 'پیش دبستانی'],
        'فروشگاه': ['پوشاک', 'مواد غذایی', 'لوازم آرایشی', 'لوازم خانگی', 'کتابفروشی', 'گل فروشی'],
        'خدمات خودرو': ['تعمیرگاه', 'کارواش', 'صافکاری', 'برق خودرو', 'فروش لوازم یدکی', 'تایر فروشی'],
        'ورزش و سرگرمی': ['باشگاه ورزشی', 'زمین فوتبال', 'بولینگ', 'بیلیارد', 'مجموعه تفریحی']
    };

    // ساختار HTML پاپ‌آپ
    const businessHTML = `
        <div class="business-overlay" id="businessOverlay">
            <div class="business-popup" id="businessPopup">
                <div class="business-popup-header">
                    <button class="business-back-btn" id="businessBackBtn" style="display: none;">
                        <i class="fas fa-arrow-right"></i>
                    </button>
                    <button class="business-close-btn" id="businessCloseBtn">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="business-logo">
                        <img src="assets/image/Logo-Type.png" alt="PixShow">
                    </div>
                    <h3 id="businessTitle">ثبت کسب و کار</h3>
                    <p id="businessSubtitle">اطلاعات خود را وارد کنید</p>
                    <div class="step-indicator" id="stepIndicator">
                        <div class="step-dot active" data-step="1"></div>
                        <div class="step-dot" data-step="2"></div>
                        <div class="step-dot" data-step="3"></div>
                        <div class="step-dot" data-step="4"></div>
                    </div>
                </div>
                <div class="business-popup-body" id="businessPopupBody">
                    <!-- مرحله 1: اطلاعات اولیه -->
                    <div id="businessStep1">
                        <div class="business-input-group">
                            <label>نام و نام خانوادگی (مالک کسب و کار)</label>
                            <input type="text" id="ownerNameInput" placeholder="مثال: علیرضا حسینی">
                        </div>
                        <div class="business-input-group">
                            <label>نام کسب و کار</label>
                            <input type="text" id="businessNameInput" placeholder="مثال: رستوران دریایی آرزو">
                        </div>
                        <div class="business-input-group">
                            <label>حوزه کاری (دسته بندی اصلی)</label>
                            <select id="categorySelect">
                                <option value="">انتخاب کنید...</option>
                                ${Object.keys(categoriesData).map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                            </select>
                        </div>
                        <div class="business-input-group">
                            <label>زیرگروه کاری</label>
                            <select id="subcategorySelect" disabled>
                                <option value="">ابتدا دسته بندی را انتخاب کنید</option>
                            </select>
                        </div>
                        <div class="business-input-group">
                            <label>شماره تماس</label>
                            <input type="tel" id="businessPhoneInput" placeholder="مثال: 09123456789" maxlength="11">
                        </div>
                        <button class="business-btn" id="nextToStep2">ادامه <i class="fas fa-arrow-left"></i></button>
                    </div>

                    <!-- مرحله 2: آدرس و موقعیت مکانی -->
                    <div id="businessStep2" style="display: none;">
                        <div class="business-input-group">
                            <label>آدرس کسب و کار</label>
                            <input type="text" id="addressInput" placeholder="آدرس کامل را وارد کنید">
                        </div>
                        <div class="business-input-group">
                            <label>موقعیت مکانی روی نقشه</label>
                            <div class="map-preview" id="mapPreview">
                                <div class="map-placeholder">
                                    <i class="fas fa-map-marker-alt"></i>
                                    <span>برای انتخاب موقعیت کلیک کنید</span>
                                </div>
                            </div>
                            <div class="location-input-group">
                                <input type="text" id="locationDetail" placeholder="موقعیت دقیق (اختیاری)">
                                <button class="business-btn" id="getLocationBtn" style="margin:0; width:auto; padding:0 16px;">
                                    <i class="fas fa-location-dot"></i>
                                </button>
                            </div>
                        </div>
                        <button class="business-btn" id="nextToStep3">ادامه <i class="fas fa-arrow-left"></i></button>
                    </div>

                    <!-- مرحله 3: تایید کد یکبارمصرف -->
                    <div id="businessStep3" style="display: none;">
                        <div class="business-input-group">
                            <label>کد یکبارمصرف</label>
                            <input type="text" id="businessOtpInput" placeholder="کد ۴ رقمی" maxlength="4">
                        </div>
                        <div class="business-timer" id="businessTimer">زمان باقیمانده: 02:00</div>
                        <button class="business-resend-btn" id="businessResendBtn" disabled>ارسال مجدد کد</button>
                        <button class="business-btn" id="nextToStep4">تایید کد <i class="fas fa-check"></i></button>
                    </div>

                    <!-- مرحله 4: تنظیم رمز عبور -->
                    <div id="businessStep4" style="display: none;">
                        <div class="business-input-group">
                            <label>رمز عبور برای پنل کسب و کار</label>
                            <input type="password" id="businessPasswordInput" placeholder="حداقل ۶ کاراکتر">
                        </div>
                        <div class="business-input-group">
                            <label>تکرار رمز عبور</label>
                            <input type="password" id="businessConfirmPasswordInput" placeholder="رمز عبور را دوباره وارد کنید">
                        </div>
                        <button class="business-btn" id="submitBusinessBtn">ایجاد کسب و کار <i class="fas fa-store"></i></button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', businessHTML);

    // المان‌ها
    const overlay = document.getElementById('businessOverlay');
    const closeBtn = document.getElementById('businessCloseBtn');
    const backBtn = document.getElementById('businessBackBtn');
    const step1 = document.getElementById('businessStep1');
    const step2 = document.getElementById('businessStep2');
    const step3 = document.getElementById('businessStep3');
    const step4 = document.getElementById('businessStep4');
    const title = document.getElementById('businessTitle');
    const subtitle = document.getElementById('businessSubtitle');
    const stepDots = document.querySelectorAll('.step-dot');

    // فیلدها
    const ownerNameInput = document.getElementById('ownerNameInput');
    const businessNameInput = document.getElementById('businessNameInput');
    const categorySelect = document.getElementById('categorySelect');
    const subcategorySelect = document.getElementById('subcategorySelect');
    const businessPhoneInput = document.getElementById('businessPhoneInput');
    const addressInput = document.getElementById('addressInput');
    const locationDetail = document.getElementById('locationDetail');
    const businessOtpInput = document.getElementById('businessOtpInput');
    const businessPasswordInput = document.getElementById('businessPasswordInput');
    const businessConfirmPasswordInput = document.getElementById('businessConfirmPasswordInput');

    // دکمه‌ها
    const nextToStep2Btn = document.getElementById('nextToStep2');
    const nextToStep3Btn = document.getElementById('nextToStep3');
    const nextToStep4Btn = document.getElementById('nextToStep4');
    const submitBusinessBtn = document.getElementById('submitBusinessBtn');
    const resendBtn = document.getElementById('businessResendBtn');
    const getLocationBtn = document.getElementById('getLocationBtn');
    const mapPreview = document.getElementById('mapPreview');

    const timerText = document.getElementById('businessTimer');
    const errorMsg = document.querySelector('.business-error');
    const successMsg = document.querySelector('.business-success');

    // متغیرها
    let currentStep = 1;
    let timerInterval = null;
    let timeLeft = 120;
    let selectedLocation = { lat: null, lng: null, address: '' };

    function showError(msg) {
        const errorDiv = document.getElementById('businessErrorMsg') || (() => {
            const div = document.createElement('div');
            div.className = 'business-error';
            div.id = 'businessErrorMsg';
            document.querySelector('.business-popup-body').insertBefore(div, document.querySelector('.business-popup-body').firstChild);
            return div;
        })();
        errorDiv.textContent = msg;
        errorDiv.style.display = 'block';
        setTimeout(() => {
            errorDiv.style.display = 'none';
        }, 3000);
    }

    function showSuccess(msg) {
        const successDiv = document.getElementById('businessSuccessMsg') || (() => {
            const div = document.createElement('div');
            div.className = 'business-success';
            div.id = 'businessSuccessMsg';
            document.querySelector('.business-popup-body').insertBefore(div, document.querySelector('.business-popup-body').firstChild);
            return div;
        })();
        successDiv.textContent = msg;
        successDiv.style.display = 'block';
        setTimeout(() => {
            successDiv.style.display = 'none';
        }, 3000);
    }

    function updateStepIndicator() {
        stepDots.forEach((dot, index) => {
            const stepNum = index + 1;
            if (stepNum < currentStep) {
                dot.classList.add('completed');
                dot.classList.remove('active');
            } else if (stepNum === currentStep) {
                dot.classList.add('active');
                dot.classList.remove('completed');
            } else {
                dot.classList.remove('active', 'completed');
            }
        });
    }

    function goToStep(step) {
        currentStep = step;
        step1.style.display = step === 1 ? 'block' : 'none';
        step2.style.display = step === 2 ? 'block' : 'none';
        step3.style.display = step === 3 ? 'block' : 'none';
        step4.style.display = step === 4 ? 'block' : 'none';
        backBtn.style.display = step === 1 ? 'none' : 'flex';
        updateStepIndicator();

        switch (step) {
            case 1:
                title.innerHTML = 'ثبت کسب و کار';
                subtitle.innerHTML = 'اطلاعات اولیه را وارد کنید';
                break;
            case 2:
                title.innerHTML = 'آدرس کسب و کار';
                subtitle.innerHTML = 'موقعیت مکانی را مشخص کنید';
                break;
            case 3:
                title.innerHTML = 'تایید شماره تماس';
                subtitle.innerHTML = `کد تایید به شماره ${businessPhoneInput.value} ارسال شد`;
                startTimer();
                break;
            case 4:
                title.innerHTML = 'تنظیم رمز عبور';
                subtitle.innerHTML = 'برای پنل کسب و کار رمز عبور انتخاب کنید';
                stopTimer();
                break;
        }
    }

    function stopTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function startTimer() {
        stopTimer();
        timeLeft = 120;
        updateTimerDisplay();
        timerInterval = setInterval(() => {
            if (timeLeft <= 1) {
                stopTimer();
                timerText.innerText = 'زمان به پایان رسید';
                resendBtn.disabled = false;
                resendBtn.classList.add('active');
            } else {
                timeLeft--;
                updateTimerDisplay();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerText.innerText = `زمان باقیمانده: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    // تغییر دسته بندی و بارگذاری زیرگروه‌ها
    categorySelect.addEventListener('change', function () {
        const selectedCategory = this.value;
        if (selectedCategory && categoriesData[selectedCategory]) {
            subcategorySelect.disabled = false;
            subcategorySelect.innerHTML = '<option value="">انتخاب کنید...</option>' +
                categoriesData[selectedCategory].map(sub => `<option value="${sub}">${sub}</option>`).join('');
        } else {
            subcategorySelect.disabled = true;
            subcategorySelect.innerHTML = '<option value="">ابتدا دسته بندی را انتخاب کنید</option>';
        }
    });

    // مرحله 1 به 2
    nextToStep2Btn.addEventListener('click', () => {
        const ownerName = ownerNameInput.value.trim();
        const businessName = businessNameInput.value.trim();
        const category = categorySelect.value;
        const subcategory = subcategorySelect.value;
        const phone = businessPhoneInput.value.trim();

        if (!ownerName) { showError('لطفاً نام و نام خانوادگی را وارد کنید'); return; }
        if (!businessName) { showError('لطفاً نام کسب و کار را وارد کنید'); return; }
        if (!category) { showError('لطفاً حوزه کاری را انتخاب کنید'); return; }
        if (!subcategory) { showError('لطفاً زیرگروه کاری را انتخاب کنید'); return; }
        if (!phone || !phone.match(/^09[0-9]{9}$/)) { showError('شماره تماس معتبر وارد کنید'); return; }

        goToStep(2);
    });

    // مرحله 2 به 3
    nextToStep3Btn.addEventListener('click', () => {
        const address = addressInput.value.trim();
        if (!address) { showError('لطفاً آدرس کسب و کار را وارد کنید'); return; }

        // شبیه‌سازی ارسال کد
        showSuccess('کد تایید برای شما ارسال شد');
        console.log('کد تایید:', '1234');
        goToStep(3);
    });

    // مرحله 3 به 4 (تایید کد)
    nextToStep4Btn.addEventListener('click', () => {
        const otp = businessOtpInput.value.trim();
        if (!otp) { showError('لطفاً کد تایید را وارد کنید'); return; }
        if (otp !== '1234') { showError('کد وارد شده صحیح نیست'); return; }

        showSuccess('کد با موفقیت تایید شد');
        goToStep(4);
    });

    // ثبت نهایی کسب و کار
    submitBusinessBtn.addEventListener('click', () => {
        const password = businessPasswordInput.value;
        const confirmPassword = businessConfirmPasswordInput.value;

        if (!password || password.length < 6) { showError('رمز عبور باید حداقل ۶ کاراکتر باشد'); return; }
        if (password !== confirmPassword) { showError('رمز عبور و تکرار آن مطابقت ندارند'); return; }

        // جمع‌آوری اطلاعات نهایی
        const businessData = {
            ownerName: ownerNameInput.value.trim(),
            businessName: businessNameInput.value.trim(),
            category: categorySelect.value,
            subcategory: subcategorySelect.value,
            phone: businessPhoneInput.value.trim(),
            address: addressInput.value.trim(),
            location: selectedLocation,
            password: password
        };

        console.log('اطلاعات کسب و کار:', businessData);
        showSuccess('کسب و کار شما با موفقیت ثبت شد!');

        setTimeout(() => {
            closeBusinessPopup();
            if (window.notify) {
                notify.success(`${businessData.businessName} با موفقیت ثبت شد`, 'تبریک!');
            }
        }, 2000);
    });

    function resendCode() {
        if (resendBtn.disabled) return;
        stopTimer();
        startTimer();
        resendBtn.disabled = true;
        resendBtn.classList.remove('active');
        showSuccess('کد جدید برای شما ارسال شد');
        console.log('کد جدید:', '1234');
    }
    resendBtn.addEventListener('click', resendCode);

    // دریافت موقعیت مکانی
    getLocationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                selectedLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                    address: locationDetail.value || 'موقعیت فعلی'
                };
                showSuccess('موقعیت مکانی دریافت شد');
                if (mapPreview) {
                    mapPreview.innerHTML = `
                        <div class="map-placeholder" style="background: #0052D4; color: white;">
                            <i class="fas fa-check-circle"></i>
                            <span>موقعیت ثبت شد: ${selectedLocation.lat.toFixed(4)}, ${selectedLocation.lng.toFixed(4)}</span>
                        </div>
                    `;
                }
            }, () => {
                showError('خطا در دریافت موقعیت');
            });
        } else {
            showError('مرورگر از موقعیت مکانی پشتیبانی نمی‌کند');
        }
    });

    function goBack() {
        if (currentStep > 1) {
            goToStep(currentStep - 1);
        }
    }
    backBtn.addEventListener('click', goBack);

    function openBusinessPopup() {
        currentStep = 1;
        goToStep(1);
        overlay.classList.add('active');
    }

    function closeBusinessPopup() {
        overlay.classList.remove('active');
        // ریست فرم
        ownerNameInput.value = '';
        businessNameInput.value = '';
        categorySelect.value = '';
        subcategorySelect.innerHTML = '<option value="">ابتدا دسته بندی را انتخاب کنید</option>';
        subcategorySelect.disabled = true;
        businessPhoneInput.value = '';
        addressInput.value = '';
        businessOtpInput.value = '';
        businessPasswordInput.value = '';
        businessConfirmPasswordInput.value = '';
        stopTimer();
    }

    closeBtn.addEventListener('click', closeBusinessPopup);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeBusinessPopup();
    });

    // اتصال به دکمه سایدبار
    const registerBusinessBtn = document.getElementById('registerBusinessBtn');
    if (registerBusinessBtn) {
        const newBtn = registerBusinessBtn.cloneNode(true);
        registerBusinessBtn.parentNode.replaceChild(newBtn, registerBusinessBtn);
        newBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const mainSidebar = document.getElementById('mainSidebar');
            if (mainSidebar) mainSidebar.classList.remove('open');
            openBusinessPopup();
        });
    }

    window.openBusinessPopup = openBusinessPopup;
    console.log('سیستم ثبت کسب و کار بارگذاری شد');
})();

// ========== سیستم ورود به پنل کسب و کار ==========
(function () {
    // ایجاد استایل‌های پاپ‌آپ
    const panelStyles = document.createElement('style');
    panelStyles.textContent = `
        /* ========== پاپ‌آپ ورود به پنل کسب و کار ========== */
        .panel-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.85);
            backdrop-filter: blur(12px);
            z-index: 2100;
            display: none;
            justify-content: center;
            align-items: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        .panel-overlay.active {
            display: flex;
            opacity: 1;
        }
        .panel-popup {
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            border-radius: 32px;
            width: 90%;
            max-width: 360px;
            padding: 0;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(0, 82, 212, 0.2);
            animation: panelFadeInUp 0.35s ease;
            direction: rtl;
            overflow: hidden;
        }
        body.dark .panel-popup {
            background: rgba(20, 25, 45, 0.98);
            border-color: rgba(0, 82, 212, 0.3);
        }
        @keyframes panelFadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .panel-popup-header {
            padding: 20px 20px 0 20px;
            text-align: center;
            position: relative;
            border-bottom: 1px solid rgba(0, 82, 212, 0.1);
        }
        .panel-back-btn {
            position: absolute;
            right: 16px;
            top: 20px;
            background: rgba(0, 82, 212, 0.1);
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            cursor: pointer;
            color: #0052D4;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
            font-size: 16px;
        }
        .panel-back-btn:hover {
            background: rgba(0, 82, 212, 0.2);
            transform: scale(1.05);
        }
        .panel-close-btn {
            position: absolute;
            left: 16px;
            top: 20px;
            background: rgba(0, 82, 212, 0.1);
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            cursor: pointer;
            color: #0052D4;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
            font-size: 18px;
        }
        .panel-close-btn:hover {
            background: rgba(0, 82, 212, 0.2);
            transform: rotate(90deg) scale(1.05);
        }
        .panel-logo {
            display: flex;
            justify-content: center;
            margin-bottom: 12px;
            margin-top: 8px;
        }
        .panel-logo img {
            height: 36px;
            width: auto;
        }
        .panel-popup-header h3 {
            font-size: 20px;
            font-weight: 800;
            background: linear-gradient(135deg, #0052D4, #4364F7);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            margin-bottom: 6px;
        }
        .panel-popup-header p {
            font-size: 11px;
            color: #64748b;
            margin-bottom: 16px;
        }
        .panel-popup-body {
            padding: 24px 20px;
        }
        .panel-input-group {
            margin-bottom: 16px;
        }
        .panel-input-group label {
            display: block;
            font-size: 12px;
            font-weight: 600;
            margin-bottom: 6px;
            color: #1e293b;
        }
        body.dark .panel-input-group label {
            color: #e2e8f0;
        }
        .panel-input-group input {
            width: 100%;
            padding: 12px 16px;
            background: rgba(0, 82, 212, 0.05);
            border: 1.5px solid rgba(0, 82, 212, 0.15);
            border-radius: 14px;
            font-size: 14px;
            outline: none;
            color: inherit;
            transition: all 0.3s;
            text-align: right;
        }
        body.dark .panel-input-group input {
            background: rgba(0, 82, 212, 0.1);
            border-color: rgba(0, 82, 212, 0.25);
            color: #f1f5f9;
        }
        .panel-input-group input:focus {
            border-color: #0052D4;
            box-shadow: 0 0 0 3px rgba(0, 82, 212, 0.15);
        }
        .panel-btn {
            width: 100%;
            background: linear-gradient(135deg, #0052D4, #4364F7);
            border: none;
            padding: 12px;
            border-radius: 14px;
            color: white;
            font-weight: 700;
            font-size: 14px;
            cursor: pointer;
            transition: all 0.3s;
            margin-top: 8px;
        }
        .panel-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(0, 82, 212, 0.3);
        }
        .panel-link-btn {
            background: none;
            border: none;
            color: #0052D4;
            font-weight: 600;
            font-size: 12px;
            cursor: pointer;
            width: 100%;
            text-align: center;
            padding: 12px;
            margin-top: 8px;
            transition: all 0.3s;
        }
        body.dark .panel-link-btn {
            color: #6FB1FC;
        }
        .panel-link-btn:hover {
            text-decoration: underline;
        }
        .panel-timer {
            text-align: center;
            font-size: 12px;
            color: #0052D4;
            font-weight: 600;
            margin: 12px 0;
        }
        .panel-resend-btn {
            background: none;
            border: none;
            color: #0052D4;
            font-weight: 600;
            font-size: 12px;
            cursor: pointer;
            opacity: 0.5;
            transition: all 0.3s;
            width: 100%;
            text-align: center;
            padding: 8px;
        }
        .panel-resend-btn.active {
            opacity: 1;
        }
        .panel-error {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            border-radius: 12px;
            padding: 10px;
            margin-bottom: 16px;
            font-size: 11px;
            color: #ef4444;
            text-align: center;
            display: none;
        }
        .panel-success {
            background: rgba(34, 197, 94, 0.1);
            border: 1px solid rgba(34, 197, 94, 0.3);
            border-radius: 12px;
            padding: 10px;
            margin-bottom: 16px;
            font-size: 11px;
            color: #22c55e;
            text-align: center;
            display: none;
        }
    `;
    document.head.appendChild(panelStyles);

    // ساختار HTML پاپ‌آپ
    const panelHTML = `
        <div class="panel-overlay" id="panelOverlay">
            <div class="panel-popup" id="panelPopup">
                <div class="panel-popup-header">
                    <button class="panel-back-btn" id="panelBackBtn" style="display: none;">
                        <i class="fas fa-arrow-right"></i>
                    </button>
                    <button class="panel-close-btn" id="panelCloseBtn">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="panel-logo">
                        <img src="assets/image/Logo-Type.png" alt="PixShow">
                    </div>
                    <h3 id="panelTitle">ورود به پنل کسب و کار</h3>
                    <p id="panelSubtitle">شماره تماس خود را وارد کنید</p>
                </div>
                <div class="panel-popup-body" id="panelPopupBody">
                    <!-- صفحه 1: ورود شماره موبایل -->
                    <div id="panelPhonePage">
                        <div class="panel-input-group">
                            <label>شماره تماس</label>
                            <input type="tel" id="panelPhoneInput" placeholder="مثال: 09123456789" maxlength="11">
                        </div>
                        <button class="panel-btn" id="panelCheckPhoneBtn">ادامه <i class="fas fa-arrow-left"></i></button>
                    </div>
                    
                    <!-- صفحه 2: ورود رمز عبور -->
                    <div id="panelPasswordPage" style="display: none;">
                        <div class="panel-input-group">
                            <label>رمز عبور</label>
                            <input type="password" id="panelPasswordInput" placeholder="رمز عبور خود را وارد کنید">
                        </div>
                        <button class="panel-btn" id="panelLoginBtn">ورود به پنل</button>
                        <button class="panel-link-btn" id="panelForgotBtn">فراموشی رمز عبور؟</button>
                    </div>
                    
                    <!-- صفحه 3: فراموشی رمز - دریافت کد -->
                    <div id="panelForgotPage" style="display: none;">
                        <div class="panel-input-group">
                            <label>کد یکبارمصرف</label>
                            <input type="text" id="panelOtpInput" placeholder="کد ۴ رقمی" maxlength="4">
                        </div>
                        <div class="panel-timer" id="panelTimerText">زمان باقیمانده: 02:00</div>
                        <button class="panel-resend-btn" id="panelResendBtn" disabled>ارسال مجدد کد</button>
                        <button class="panel-btn" id="panelVerifyOtpBtn">تایید کد</button>
                        <button class="panel-link-btn" id="panelBackToLoginBtn">بازگشت به ورود</button>
                    </div>
                    
                    <!-- صفحه 4: تعریف رمز عبور جدید -->
                    <div id="panelResetPasswordPage" style="display: none;">
                        <div class="panel-input-group">
                            <label>رمز عبور جدید</label>
                            <input type="password" id="panelNewPasswordInput" placeholder="حداقل ۶ کاراکتر">
                        </div>
                        <div class="panel-input-group">
                            <label>تکرار رمز عبور جدید</label>
                            <input type="password" id="panelConfirmPasswordInput" placeholder="رمز عبور را دوباره وارد کنید">
                        </div>
                        <button class="panel-btn" id="panelResetPasswordBtn">تغییر رمز و ورود</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', panelHTML);

    // المان‌ها
    const overlay = document.getElementById('panelOverlay');
    const closeBtn = document.getElementById('panelCloseBtn');
    const backBtn = document.getElementById('panelBackBtn');
    const title = document.getElementById('panelTitle');
    const subtitle = document.getElementById('panelSubtitle');

    // صفحات
    const phonePage = document.getElementById('panelPhonePage');
    const passwordPage = document.getElementById('panelPasswordPage');
    const forgotPage = document.getElementById('panelForgotPage');
    const resetPasswordPage = document.getElementById('panelResetPasswordPage');

    // فیلدها
    const phoneInput = document.getElementById('panelPhoneInput');
    const passwordInput = document.getElementById('panelPasswordInput');
    const otpInput = document.getElementById('panelOtpInput');
    const newPasswordInput = document.getElementById('panelNewPasswordInput');
    const confirmPasswordInput = document.getElementById('panelConfirmPasswordInput');

    // دکمه‌ها
    const checkPhoneBtn = document.getElementById('panelCheckPhoneBtn');
    const loginBtn = document.getElementById('panelLoginBtn');
    const forgotBtn = document.getElementById('panelForgotBtn');
    const verifyOtpBtn = document.getElementById('panelVerifyOtpBtn');
    const resendBtn = document.getElementById('panelResendBtn');
    const resetPasswordBtn = document.getElementById('panelResetPasswordBtn');
    const backToLoginBtn = document.getElementById('panelBackToLoginBtn');

    const timerText = document.getElementById('panelTimerText');
    const errorMsg = document.querySelector('.panel-error');
    const successMsg = document.querySelector('.panel-success');

    // متغیرها
    let currentPage = 'phone';
    let userPhone = '';
    let timerInterval = null;
    let timeLeft = 120;

    // دیتای شبیه‌سازی شده صاحبان کسب و کار
    const mockBusinessOwners = {
        '09123456789': { password: '123456', businessName: 'رستوران دریایی آرزو', ownerName: 'علی رضایی' },
        '09987654321': { password: '654321', businessName: 'کافه کارینی', ownerName: 'سارا محمدی' }
    };

    function showError(msg) {
        const errorDiv = document.getElementById('panelErrorMsg') || (() => {
            const div = document.createElement('div');
            div.className = 'panel-error';
            div.id = 'panelErrorMsg';
            document.getElementById('panelPopupBody').insertBefore(div, document.getElementById('panelPopupBody').firstChild);
            return div;
        })();
        errorDiv.textContent = msg;
        errorDiv.style.display = 'block';
        setTimeout(() => {
            errorDiv.style.display = 'none';
        }, 3000);
    }

    function showSuccess(msg) {
        const successDiv = document.getElementById('panelSuccessMsg') || (() => {
            const div = document.createElement('div');
            div.className = 'panel-success';
            div.id = 'panelSuccessMsg';
            document.getElementById('panelPopupBody').insertBefore(div, document.getElementById('panelPopupBody').firstChild);
            return div;
        })();
        successDiv.textContent = msg;
        successDiv.style.display = 'block';
        setTimeout(() => {
            successDiv.style.display = 'none';
        }, 3000);
    }

    function stopTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function startTimer() {
        stopTimer();
        timeLeft = 120;
        updateTimerDisplay();
        timerInterval = setInterval(() => {
            if (timeLeft <= 1) {
                stopTimer();
                timerText.innerText = 'زمان به پایان رسید';
                resendBtn.disabled = false;
                resendBtn.classList.add('active');
            } else {
                timeLeft--;
                updateTimerDisplay();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerText.innerText = `زمان باقیمانده: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    function goToPage(page) {
        currentPage = page;
        phonePage.style.display = page === 'phone' ? 'block' : 'none';
        passwordPage.style.display = page === 'password' ? 'block' : 'none';
        forgotPage.style.display = page === 'forgot' ? 'block' : 'none';
        resetPasswordPage.style.display = page === 'reset' ? 'block' : 'none';

        backBtn.style.display = (page === 'phone') ? 'none' : 'flex';

        switch (page) {
            case 'phone':
                title.innerHTML = 'ورود به پنل کسب و کار';
                subtitle.innerHTML = 'شماره تماس خود را وارد کنید';
                break;
            case 'password':
                title.innerHTML = 'ورود به پنل';
                const owner = mockBusinessOwners[userPhone];
                subtitle.innerHTML = owner ? `${owner.businessName} - ${owner.ownerName}` : 'رمز عبور خود را وارد کنید';
                passwordInput.value = '';
                break;
            case 'forgot':
                title.innerHTML = 'فراموشی رمز عبور';
                subtitle.innerHTML = `کد تایید به شماره ${userPhone} ارسال شد`;
                otpInput.value = '';
                startTimer();
                break;
            case 'reset':
                title.innerHTML = 'تعریف رمز عبور جدید';
                subtitle.innerHTML = 'رمز عبور جدید را وارد کنید';
                newPasswordInput.value = '';
                confirmPasswordInput.value = '';
                stopTimer();
                break;
        }
    }

    // بررسی شماره و رفتن به صفحه رمز عبور
    function checkPhone() {
        const phone = phoneInput.value.trim();
        if (!phone) {
            showError('لطفاً شماره تماس را وارد کنید');
            return;
        }
        if (!phone.match(/^09[0-9]{9}$/)) {
            showError('شماره تماس معتبر وارد کنید (11 رقم با 09)');
            return;
        }

        userPhone = phone;
        const owner = mockBusinessOwners[phone];

        if (owner) {
            goToPage('password');
        } else {
            showError('این شماره در سامانه ثبت نشده است. لطفاً ابتدا کسب و کار خود را ثبت کنید');
            setTimeout(() => {
                closePanelPopup();
                if (window.openBusinessPopup) window.openBusinessPopup();
            }, 2000);
        }
    }

    // ورود با رمز عبور
    function loginWithPassword() {
        const password = passwordInput.value.trim();
        if (!password) {
            showError('لطفاً رمز عبور را وارد کنید');
            return;
        }

        const owner = mockBusinessOwners[userPhone];
        if (owner && owner.password === password) {
            showSuccess(`خوش آمدید ${owner.ownerName}`);
            setTimeout(() => {
                closePanelPopup();
                if (window.notify) {
                    notify.success(`به پنل ${owner.businessName} خوش آمدید`, 'ورود موفق');
                }
                // هدایت به صفحه پنل کسب و کار
                // window.location.href = 'business-panel.html';
            }, 1000);
        } else {
            showError('رمز عبور اشتباه است');
        }
    }

    // رفتن به صفحه فراموشی رمز
    function goToForgot() {
        goToPage('forgot');
        // شبیه‌سازی ارسال کد
        showSuccess('کد تایید برای شما ارسال شد');
        console.log('کد تایید:', '1234');
    }

    // تایید کد یکبارمصرف
    function verifyOtp() {
        const otp = otpInput.value.trim();
        if (!otp) {
            showError('لطفاً کد تایید را وارد کنید');
            return;
        }
        if (otp !== '1234') {
            showError('کد وارد شده صحیح نیست');
            return;
        }

        showSuccess('کد با موفقیت تایید شد');
        goToPage('reset');
    }

    // ارسال مجدد کد
    function resendCode() {
        if (resendBtn.disabled) return;
        stopTimer();
        startTimer();
        resendBtn.disabled = true;
        resendBtn.classList.remove('active');
        showSuccess('کد جدید برای شما ارسال شد');
        console.log('کد جدید:', '1234');
    }

    // تغییر رمز عبور
    function resetPassword() {
        const newPassword = newPasswordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();

        if (!newPassword || newPassword.length < 6) {
            showError('رمز عبور باید حداقل ۶ کاراکتر باشد');
            return;
        }
        if (newPassword !== confirmPassword) {
            showError('رمز عبور و تکرار آن مطابقت ندارند');
            return;
        }

        // به‌روزرسانی رمز (در حالت واقعی به سرور ارسال می‌شود)
        if (mockBusinessOwners[userPhone]) {
            mockBusinessOwners[userPhone].password = newPassword;
        }

        showSuccess('رمز عبور با موفقیت تغییر یافت');
        setTimeout(() => {
            goToPage('password');
            showSuccess('با رمز جدید وارد شوید');
        }, 1500);
    }

    function goBack() {
        switch (currentPage) {
            case 'password':
                goToPage('phone');
                break;
            case 'forgot':
                goToPage('password');
                break;
            case 'reset':
                goToPage('forgot');
                break;
            default:
                goToPage('phone');
        }
    }

    function openPanelPopup() {
        currentPage = 'phone';
        goToPage('phone');
        phoneInput.value = '';
        overlay.classList.add('active');
    }

    function closePanelPopup() {
        overlay.classList.remove('active');
        stopTimer();
    }

    // رویدادها
    checkPhoneBtn.addEventListener('click', checkPhone);
    loginBtn.addEventListener('click', loginWithPassword);
    forgotBtn.addEventListener('click', goToForgot);
    verifyOtpBtn.addEventListener('click', verifyOtp);
    resendBtn.addEventListener('click', resendCode);
    resetPasswordBtn.addEventListener('click', resetPassword);
    backToLoginBtn.addEventListener('click', () => goToPage('password'));
    backBtn.addEventListener('click', goBack);
    closeBtn.addEventListener('click', closePanelPopup);

    // Enter key support
    phoneInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') checkPhone(); });
    passwordInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') loginWithPassword(); });
    otpInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') verifyOtp(); });
    newPasswordInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') resetPassword(); });

    overlay.addEventListener('click', (e) => { if (e.target === overlay) closePanelPopup(); });

    // اتصال به دکمه سایدبار
    const businessPanelBtn = document.getElementById('businessPanelBtn');
    if (businessPanelBtn) {
        const newBtn = businessPanelBtn.cloneNode(true);
        businessPanelBtn.parentNode.replaceChild(newBtn, businessPanelBtn);
        newBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const mainSidebar = document.getElementById('mainSidebar');
            if (mainSidebar) mainSidebar.classList.remove('open');
            openPanelPopup();
        });
    }

    window.openPanelPopup = openPanelPopup;
    console.log('سیستم ورود به پنل کسب و کار بارگذاری شد');
})();

// ========== پاپ‌آپ ثبت کسب و کار ==========
function showBusinessRegistrationPopup() {
    // اینجا میتونید پاپ‌آپ ثبت کسب و کار رو نمایش بدید
    // فعلاً با notify موقت
    if (window.notify) {
        notify.info('در حال انتقال به صفحه ثبت کسب و کار...', 'صاحبان مشاغل');
    }
    setTimeout(() => {
        // window.location.href = 'register-business.html';
        alert('صفحه ثبت کسب و کار - در حال توسعه');
    }, 1000);
}

// ========== پاپ‌آپ ورود به پنل کسب و کار ==========
function showBusinessLoginPopup() {
    if (window.notify) {
        notify.info('در حال انتقال به صفحه ورود پنل...', 'ورود به پنل');
    }
    setTimeout(() => {
        // window.location.href = 'business-panel-login.html';
        alert('صفحه ورود به پنل کسب و کار - در حال توسعه');
    }, 1000);
}

// ========== سیستم نوتیفیکیشن مدرن جایگزین alert ==========
(function () {
    // ایجاد استایل‌های نوتیفیکیشن
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
        /* ========== نوتیفیکیشن مدرن ========== */
        .notification-container {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 10000;
            display: flex;
            flex-direction: column;
            gap: 12px;
            pointer-events: none;
            width: auto;
            max-width: 90%;
            direction: rtl;
        }
        
        .notification-toast {
            min-width: 280px;
            max-width: 360px;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            border-radius: 20px;
            padding: 14px 18px;
            display: flex;
            align-items: center;
            gap: 14px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
            border: 1px solid rgba(255, 255, 255, 0.3);
            animation: notificationSlideIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            pointer-events: auto;
            position: relative;
            overflow: hidden;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .notification-toast:hover {
            transform: translateY(-2px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
        }
        
        @keyframes notificationSlideIn {
            from {
                opacity: 0;
                transform: translateY(-30px) scale(0.9);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        @keyframes notificationSlideOut {
            from {
                opacity: 1;
                transform: translateX(0) scale(1);
            }
            to {
                opacity: 0;
                transform: translateX(100px) scale(0.8);
            }
        }
        
        .notification-toast.exit {
            animation: notificationSlideOut 0.3s ease forwards;
        }
        
        /* آیکون نوتیفیکیشن */
        .notification-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            font-size: 20px;
        }
        
        .notification-content {
            flex: 1;
        }
        
        .notification-title {
            font-size: 14px;
            font-weight: 700;
            margin-bottom: 4px;
        }
        
        .notification-message {
            font-size: 12px;
            opacity: 0.8;
            line-height: 1.4;
        }
        
        .notification-progress {
            position: absolute;
            bottom: 0;
            left: 0;
            height: 3px;
            width: 100%;
            background: rgba(0, 0, 0, 0.1);
        }
        
        .notification-progress-bar {
            height: 100%;
            width: 100%;
            animation: progressCountdown 3s linear forwards;
            border-radius: 0 0 0 20px;
        }
        
        @keyframes progressCountdown {
            from {
                width: 100%;
            }
            to {
                width: 0%;
            }
        }
        
        /* نوع موفقیت */
        .notification-toast.success {
            background: linear-gradient(135deg, rgba(34, 197, 94, 0.95), rgba(16, 185, 129, 0.95));
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: white;
        }
        
        .notification-toast.success .notification-icon {
            background: rgba(255, 255, 255, 0.25);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .notification-toast.success .notification-progress-bar {
            background: rgba(255, 255, 255, 0.6);
        }
        
        /* نوع خطا */
        .notification-toast.error {
            background: linear-gradient(135deg, rgba(239, 68, 68, 0.95), rgba(220, 38, 38, 0.95));
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: white;
        }
        
        .notification-toast.error .notification-icon {
            background: rgba(255, 255, 255, 0.25);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .notification-toast.error .notification-progress-bar {
            background: rgba(255, 255, 255, 0.6);
        }
        
        /* نوع اطلاعات */
        .notification-toast.info {
            background: linear-gradient(135deg, rgba(0, 82, 212, 0.95), rgba(67, 100, 247, 0.95));
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: white;
        }
        
        .notification-toast.info .notification-icon {
            background: rgba(255, 255, 255, 0.25);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .notification-toast.info .notification-progress-bar {
            background: rgba(255, 255, 255, 0.6);
        }
        
        /* تم دارک */
        body.dark .notification-toast.success,
        body.dark .notification-toast.error,
        body.dark .notification-toast.info {
            backdrop-filter: blur(20px);
        }
        
        /* دکمه بستن */
        .notification-close {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
            flex-shrink: 0;
            font-size: 12px;
        }
        
        .notification-close:hover {
            background: rgba(255, 255, 255, 0.35);
            transform: scale(1.1);
        }
        
        /* ریسپانسیو */
        @media (max-width: 500px) {
            .notification-container {
                top: 16px;
                width: calc(100% - 32px);
            }
            .notification-toast {
                min-width: auto;
                max-width: 100%;
                width: 100%;
            }
        }
    `;
    document.head.appendChild(notificationStyles);

    // ایجاد کانتینر نوتیفیکیشن‌ها
    const notificationContainer = document.createElement('div');
    notificationContainer.className = 'notification-container';
    document.body.appendChild(notificationContainer);

    // کلاس مدیریت نوتیفیکیشن
    class NotificationManager {
        constructor() {
            this.activeNotifications = [];
        }

        show(options) {
            const {
                type = 'info',
                title = '',
                message = '',
                duration = 3000,
                showProgress = true
            } = options;

            // ایجاد المان نوتیفیکیشن
            const toast = document.createElement('div');
            toast.className = `notification-toast ${type}`;

            // انتخاب آیکون مناسب
            let iconHtml = '';
            switch (type) {
                case 'success':
                    iconHtml = '<i class="fas fa-check-circle"></i>';
                    break;
                case 'error':
                    iconHtml = '<i class="fas fa-exclamation-circle"></i>';
                    break;
                case 'info':
                default:
                    iconHtml = '<i class="fas fa-info-circle"></i>';
                    break;
            }

            // عنوان پیش‌فرض بر اساس نوع
            let defaultTitle = '';
            switch (type) {
                case 'success':
                    defaultTitle = 'موفقیت';
                    break;
                case 'error':
                    defaultTitle = 'خطا';
                    break;
                case 'info':
                    defaultTitle = 'اطلاعات';
                    break;
            }

            toast.innerHTML = `
                <div class="notification-icon">
                    ${iconHtml}
                </div>
                <div class="notification-content">
                    <div class="notification-title">${title || defaultTitle}</div>
                    <div class="notification-message">${message}</div>
                </div>
                <div class="notification-close">
                    <i class="fas fa-times"></i>
                </div>
                ${showProgress ? '<div class="notification-progress"><div class="notification-progress-bar"></div></div>' : ''}
            `;

            // اضافه کردن به container
            notificationContainer.appendChild(toast);

            // ذخیره در لیست فعال
            this.activeNotifications.push(toast);

            // رویداد بستن با کلیک روی دکمه close
            const closeBtn = toast.querySelector('.notification-close');
            closeBtn.addEventListener('click', () => {
                this.dismiss(toast);
            });

            // رویداد بستن با کلیک روی کل نوتیفیکیشن
            toast.addEventListener('click', (e) => {
                if (e.target !== closeBtn && !closeBtn.contains(e.target)) {
                    this.dismiss(toast);
                }
            });

            // تنظیم تایمر برای حذف خودکار
            setTimeout(() => {
                this.dismiss(toast);
            }, duration);
        }

        dismiss(toast) {
            if (toast && toast.parentNode) {
                toast.classList.add('exit');
                setTimeout(() => {
                    if (toast && toast.parentNode) {
                        toast.remove();
                        // حذف از لیست فعال
                        const index = this.activeNotifications.indexOf(toast);
                        if (index > -1) {
                            this.activeNotifications.splice(index, 1);
                        }
                    }
                }, 300);
            }
        }

        success(message, title = 'موفقیت', duration = 3000) {
            this.show({ type: 'success', title, message, duration });
        }

        error(message, title = 'خطا', duration = 3000) {
            this.show({ type: 'error', title, message, duration });
        }

        info(message, title = 'اطلاعات', duration = 3000) {
            this.show({ type: 'info', title, message, duration });
        }
    }

    // نمونه جهانی
    window.notify = new NotificationManager();

    // جایگزینی alert های قدیمی (اختیاری)
    // این قسمت فقط alert های معمولی رو جایگزین میکنه
    const originalAlert = window.alert;
    window.alert = function (message) {
        window.notify.info(message, 'پیام', 3000);
        console.log('Alert:', message);
    };

    console.log('سیستم نوتیفیکیشن با موفقیت بارگذاری شد');
})();

// ========== نوبار ==========
document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
        const tab = this.getAttribute('data-tab');
        if (tab === 'explore') window.location.href = 'map.html';
        else if (tab === 'home') window.location.href = 'index.html';
        else console.log(`تب "${tab}" انتخاب شد`);
    });
});

// ========== تنظیم ارتفاع و عرض ==========
function setAppDimensions() {
    const app = document.querySelector('.mobile-app');
    if (!app) return;
    const width = window.innerWidth;
    const isMobile = width <= 500;
    if (isMobile) {
        app.style.maxWidth = '100%';
        app.style.width = '100%';
        app.style.borderRadius = '0';
        app.style.margin = '0';
        if (window.visualViewport) app.style.height = `${window.visualViewport.height}px`;
        else app.style.height = `${window.innerHeight}px`;
        app.style.maxHeight = 'none';
    } else {
        if (width <= 768) app.style.maxWidth = '420px';
        else if (width <= 1200) app.style.maxWidth = '430px';
        else app.style.maxWidth = '450px';
        app.style.width = '100%';
        app.style.borderRadius = '36px';
        app.style.margin = '20px auto';
        app.style.height = '90vh';
        app.style.maxHeight = '850px';
    }
}
function handleViewportChange() { setAppDimensions(); }
window.addEventListener('resize', setAppDimensions);
window.addEventListener('load', setAppDimensions);
window.addEventListener('orientationchange', setAppDimensions);
if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', handleViewportChange);
    window.visualViewport.addEventListener('scroll', handleViewportChange);
}
setAppDimensions();

// ========== اسلایدر RTL با transform صحیح ==========
(function () {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCustomSlider);
    } else {
        initCustomSlider();
    }

    function initCustomSlider() {
        const track = document.getElementById('customSliderTrack');
        const prevBtn = document.getElementById('customPrevBtn');
        const nextBtn = document.getElementById('customNextBtn');
        const dotsContainer = document.getElementById('customSliderDots');

        if (!track) {
            console.error('اسلایدر پیدا نشد!');
            return;
        }

        let currentIndex = 0;
        const slides = document.querySelectorAll('.custom-slide');
        let totalSlides = slides.length;
        let autoTimer = null;
        let countdownTimer = null;
        let currentCountdown = 7;
        let isSliding = false;

        console.log('تعداد اسلایدها:', totalSlides);

        if (totalSlides <= 1) {
            if (dotsContainer) dotsContainer.style.display = 'none';
            if (prevBtn) prevBtn.style.display = 'none';
            if (nextBtn) nextBtn.style.display = 'none';
            return;
        }

        function createDots() {
            if (!dotsContainer) return;
            dotsContainer.innerHTML = '';
            for (let i = 0; i < totalSlides; i++) {
                const wrapper = document.createElement('div');
                wrapper.className = 'custom-dot-wrapper';
                const dot = document.createElement('div');
                dot.className = 'custom-dot';
                if (i === currentIndex) {
                    dot.classList.add('active');
                    dot.textContent = '7';
                } else {
                    dot.textContent = '';
                }
                const progress = document.createElement('div');
                progress.className = 'custom-dot-progress';
                progress.innerHTML = `<svg viewBox="0 0 28 28"><circle class="bg-circle" cx="14" cy="14" r="12"></circle><circle class="progress-circle" cx="14" cy="14" r="12"></circle></svg>`;
                wrapper.appendChild(dot);
                wrapper.appendChild(progress);
                wrapper.addEventListener('click', (function (idx) {
                    return function () {
                        if (isSliding) return;
                        stopAllTimers();
                        goToSlide(idx);
                        startAutoSlide();
                    };
                })(i));
                dotsContainer.appendChild(wrapper);
            }
        }

        function updateDots() {
            const wrappers = document.querySelectorAll('.custom-dot-wrapper');
            wrappers.forEach((wrapper, i) => {
                const dot = wrapper.querySelector('.custom-dot');
                const progressCircle = wrapper.querySelector('.progress-circle');
                if (i === currentIndex) {
                    dot.classList.add('active');
                    dot.textContent = currentCountdown.toString();
                    if (progressCircle) {
                        progressCircle.style.animation = 'none';
                        progressCircle.offsetHeight;
                        progressCircle.style.animation = `countdownCircle ${currentCountdown}s linear forwards`;
                    }
                } else {
                    dot.classList.remove('active');
                    dot.textContent = '';
                    if (progressCircle) {
                        progressCircle.style.animation = 'none';
                    }
                }
            });
        }

        function goToSlide(index) {
            if (index < 0) {
                currentIndex = totalSlides - 1;
            } else if (index >= totalSlides) {
                currentIndex = 0;
            } else {
                currentIndex = index;
            }
            isSliding = true;
            const offset = currentIndex * 100;
            track.style.transform = `translateX(${offset}%)`;
            setTimeout(() => {
                isSliding = false;
            }, 500);
        }

        function nextSlide() {
            if (isSliding) return;
            stopAllTimers();
            let next = currentIndex + 1;
            if (next >= totalSlides) next = 0;
            goToSlide(next);
            startAutoSlide();
        }

        function prevSlide() {
            if (isSliding) return;
            stopAllTimers();
            let prev = currentIndex - 1;
            if (prev < 0) prev = totalSlides - 1;
            goToSlide(prev);
            startAutoSlide();
        }

        function startCountdown() {
            currentCountdown = 7;
            updateDots();
            countdownTimer = setInterval(() => {
                if (currentCountdown > 1) {
                    currentCountdown--;
                    const activeDot = document.querySelector('.custom-dot.active');
                    if (activeDot) {
                        activeDot.textContent = currentCountdown.toString();
                    }
                } else {
                    clearInterval(countdownTimer);
                    countdownTimer = null;
                    nextSlide();
                }
            }, 1000);
        }

        function startAutoSlide() {
            stopAllTimers();
            startCountdown();
            autoTimer = setInterval(() => {
                if (!countdownTimer) {
                    nextSlide();
                }
            }, 7100);
        }

        function stopAllTimers() {
            if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
            if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (isSliding) return;
                stopAllTimers();
                nextSlide();
            });
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (isSliding) return;
                stopAllTimers();
                prevSlide();
            });
        }

        const container = document.querySelector('.custom-slider-container');
        if (container) {
            container.addEventListener('mouseenter', () => stopAllTimers());
            container.addEventListener('mouseleave', () => startAutoSlide());
            let touchStartX = 0;
            container.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
                stopAllTimers();
            });
            container.addEventListener('touchend', (e) => {
                const touchEndX = e.changedTouches[0].screenX;
                const swipeDistance = touchEndX - touchStartX;
                if (Math.abs(swipeDistance) > 40) {
                    if (swipeDistance > 0) { nextSlide(); }
                    else { prevSlide(); }
                }
                startAutoSlide();
            });
        }

        createDots();
        track.style.transform = 'translateX(0%)';
        const style = document.createElement('style');
        style.textContent = `
            .progress-circle { stroke: #6FB1FC; stroke-dasharray: 75.4; stroke-dashoffset: 75.4; }
            .bg-circle { stroke: rgba(0, 82, 212, 0.2); stroke-dasharray: 75.4; stroke-dashoffset: 0; }
            body.dark .bg-circle { stroke: rgba(255, 255, 255, 0.2); }
            @keyframes countdownCircle { from { stroke-dashoffset: 75.4; } to { stroke-dashoffset: 0; } }
        `;
        document.head.appendChild(style);
        startAutoSlide();
        window.addEventListener('resize', () => {
            const offset = currentIndex * 100;
            track.style.transform = `translateX(${offset}%)`;
        });
    }
})();

// ========== اسلایدر پیشنهاد شگفت‌انگیز - نسخه RTL ==========
(function () {
    const track = document.getElementById('offersTrack');
    const prevBtn = document.getElementById('offersPrevBtn');
    const nextBtn = document.getElementById('offersNextBtn');
    const dotsContainer = document.getElementById('offersDots');

    if (!track) {
        console.error('اسلایدر پیشنهاد شگفت‌انگیز پیدا نشد');
        return;
    }

    let currentIndex = 0;
    const cards = document.querySelectorAll('.offer-card');
    const totalCards = cards.length;
    const cardWidth = 280;
    const gap = 16;
    const slideDistance = cardWidth + gap;

    console.log('تعداد کارت‌ها:', totalCards);
    if (totalCards === 0) return;

    function createDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalCards; i++) {
            const dot = document.createElement('div');
            dot.classList.add('offers-dot');
            if (i === currentIndex) dot.classList.add('active');
            dot.addEventListener('click', () => { goToSlide(i); });
            dotsContainer.appendChild(dot);
        }
    }

    function updateDots() {
        const dots = document.querySelectorAll('.offers-dot');
        dots.forEach((dot, i) => {
            if (i === currentIndex) dot.classList.add('active');
            else dot.classList.remove('active');
        });
    }

    function goToSlide(index) {
        if (index < 0) currentIndex = 0;
        else if (index >= totalCards) currentIndex = totalCards - 1;
        else currentIndex = index;
        const translateValue = currentIndex * slideDistance;
        track.style.transform = `translateX(${translateValue}px)`;
        updateDots();
        updateButtonsState();
    }

    function nextSlide() {
        if (currentIndex < totalCards - 1) goToSlide(currentIndex + 1);
    }
    function prevSlide() {
        if (currentIndex > 0) goToSlide(currentIndex - 1);
    }

    function updateButtonsState() {
        if (prevBtn) {
            if (currentIndex === 0) {
                prevBtn.style.opacity = '0.4';
                prevBtn.style.cursor = 'not-allowed';
            } else {
                prevBtn.style.opacity = '1';
                prevBtn.style.cursor = 'pointer';
            }
        }
        if (nextBtn) {
            if (currentIndex === totalCards - 1) {
                nextBtn.style.opacity = '0.4';
                nextBtn.style.cursor = 'not-allowed';
            } else {
                nextBtn.style.opacity = '1';
                nextBtn.style.cursor = 'pointer';
            }
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function (e) {
            e.preventDefault();
            nextSlide();
        });
    }
    if (prevBtn) {
        prevBtn.addEventListener('click', function (e) {
            e.preventDefault();
            prevSlide();
        });
    }

    const wrapper = document.querySelector('.offers-slider-wrapper');
    if (wrapper) {
        let touchStartX = 0;
        wrapper.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; });
        wrapper.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].screenX;
            if (touchStartX - touchEndX > -50) { prevSlide(); }
            else if (touchStartX - touchEndX < 50) { nextSlide(); }
        });
    }

    function setTrackWidth() {
        const totalWidth = totalCards * slideDistance;
        track.style.width = `${totalWidth}px`;
        goToSlide(0);
    }
    createDots();
    setTrackWidth();
    window.addEventListener('resize', () => { setTrackWidth(); });
})();

// ========== بخش نزدیک به من ==========
(function () {
    const nearbyBusinesses = [
        { name: 'رستوران دریایی آرزو', category: 'رستوران', rating: 4.8, distance: 320, image: 'assets/image/Mobile-Banner.jpg' },
        { name: 'کافه کارینی', category: 'کافه', rating: 4.5, distance: 450, image: 'assets/image/Tala-Banner.jpg' },
        { name: 'مجتمع تجاری کوثر', category: 'مرکز خرید', rating: 4.3, distance: 680, image: 'assets/image/Mobile-Banner.jpg' },
        { name: 'نانوایی سنگک بهار', category: 'نانوایی', rating: 4.9, distance: 210, image: 'assets/image/Tala-Banner.jpg' },
        { name: 'بوستان ملت', category: 'تفریحی', rating: 4.4, distance: 890, image: 'assets/image/Mobile-Banner.jpg' }
    ];

    const locationMessage = document.getElementById('locationMessage');
    const locationDetail = document.getElementById('locationDetail');
    const locationActionBtn = document.getElementById('locationActionBtn');
    const refreshLocationBtn = document.getElementById('refreshLocationBtn');
    const nearbySliderContainer = document.getElementById('nearbySliderContainer');
    const nearbySliderTrack = document.getElementById('nearbySliderTrack');
    const nearbyCount = document.getElementById('nearbyCount');
    const nearbyPrevBtn = document.getElementById('nearbyPrevBtn');
    const nearbyNextBtn = document.getElementById('nearbyNextBtn');
    const locationError = document.getElementById('locationError');

    if (locationMessage) locationMessage.textContent = 'موقعیت مکانی شما (شهر ساری)';
    if (locationDetail) locationDetail.textContent = '۳۲ متر تا نزدیک‌ترین کسب‌وکار';

    if (locationActionBtn) {
        locationActionBtn.style.display = 'flex';
        locationActionBtn.innerHTML = '<i class="fas fa-location-dot"></i> موقعیت فعلی';
        locationActionBtn.style.opacity = '0.5';
        locationActionBtn.style.cursor = 'not-allowed';
        locationActionBtn.disabled = true;
    }
    if (refreshLocationBtn) {
        refreshLocationBtn.style.opacity = '0.5';
        refreshLocationBtn.style.cursor = 'not-allowed';
        refreshLocationBtn.disabled = true;
    }
    if (locationError) locationError.style.display = 'none';

    function renderNearbyBusinesses() {
        if (!nearbySliderContainer || !nearbySliderTrack) return;
        nearbySliderContainer.style.display = 'block';
        if (nearbyCount) nearbyCount.textContent = `${nearbyBusinesses.length} کسب‌وکار نزدیک`;
        nearbySliderTrack.innerHTML = nearbyBusinesses.map((biz) => `
            <div class="nearby-card">
                <div class="nearby-card-image">
                    <img src="${biz.image}" alt="${biz.name}">
                    <div class="nearby-distance"><i class="fas fa-location-dot"></i> ${biz.distance} متر</div>
                </div>
                <div class="nearby-card-content">
                    <h4>${biz.name}</h4>
                    <p>${biz.category}</p>
                    <div class="nearby-card-rating">${'<i class="fas fa-star"></i>'.repeat(Math.floor(biz.rating))}${biz.rating % 1 ? '<i class="fas fa-star-half-alt"></i>' : ''}<span>(${biz.rating})</span></div>
                    <button class="nearby-card-btn" data-business='${JSON.stringify(biz)}'>مشاهده جزئیات</button>
                </div>
            </div>
        `).join('');
        document.querySelectorAll('.nearby-card-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const biz = JSON.parse(btn.getAttribute('data-business'));
                alert(`🔍 ${biz.name}\n📂 ${biz.category}\n📍 فاصله: ${biz.distance} متر`);
            });
        });
    }

    function scrollNearbySlider(direction) {
        if (!nearbySliderTrack) return;
        const scrollAmount = 240;
        if (direction === 'next') nearbySliderTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        else nearbySliderTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
    if (nearbyPrevBtn) nearbyPrevBtn.addEventListener('click', () => scrollNearbySlider('next'));
    if (nearbyNextBtn) nearbyNextBtn.addEventListener('click', () => scrollNearbySlider('prev'));
    renderNearbyBusinesses();
})();

// ========== بنر ثبت کسب و کار ==========
const addBusinessBanner = document.getElementById('addBusinessBanner');
if (addBusinessBanner) {
    addBusinessBanner.addEventListener('click', (e) => {
        e.preventDefault();
        alert('🚀 صفحه ثبت کسب و کار به زودی اضافه می‌شود!');
    });
}