// ========== اسکریپت صفحه ناحیه کاربری ==========
(function () {
    // ========== داده‌های کاربر (نمونه) ==========
    let userData = {
        name: 'مهدی رضایی',
        username: '@mehdirezai',
        email: 'mehdirezai@gmail.com',
        phone: '۰۹۱۲۳۴۵۶۷۸۹',
        province: 'مازندران',
        city: 'ساری',
        joinDate: '۱۴۰۲/۰۸/۱۵',
        password: '123456'
    };

    // ========== لیست شهرهای استان مازندران ==========
    const citiesOfMazandaran = [
        'آمل', 'بابل', 'بابلسر', 'بهشهر', 'تنکابن', 'جویبار', 'چالوس', 'رامسر',
        'ساری', 'سوادکوه', 'سیمرغ', 'عباس‌آباد', 'فریدونکنار', 'قائم‌شهر',
        'کلاردشت', 'گلوگاه', 'محمودآباد', 'میاندرود', 'نکا', 'نور', 'نوشهر'
    ];

    // ========== ایجاد استایل پاپ‌آپ ==========
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        /* ========== استایل مودال ========== */
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.85);
            backdrop-filter: blur(12px);
            z-index: 10000;
            display: none;
            justify-content: center;
            align-items: center;
        }
        .modal-overlay.active {
            display: flex;
        }
        .modal-container {
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            border-radius: 32px;
            width: 90%;
            max-width: 360px;
            padding: 0;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(0, 82, 212, 0.2);
            animation: modalFadeInUp 0.35s ease;
            direction: rtl;
            overflow: hidden;
        }
        body.dark .modal-container {
            background: rgba(20, 25, 45, 0.98);
            border-color: rgba(0, 82, 212, 0.3);
        }
        @keyframes modalFadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .modal-header {
            text-align: center;
            position: relative;
            border-bottom: 1px solid rgba(0, 82, 212, 0.1);
        }
        .modal-close {
            position: absolute;
            left: 16px;
            top: 16px;
            background: rgba(0, 82, 212, 0.1);
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            cursor: pointer;
            color: #0052D4;
            font-size: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
        }
        .modal-close:hover {
            background: rgba(0, 82, 212, 0.2);
            transform: rotate(90deg);
        }
        .modal-body {
            padding: 24px 20px;
        }
        .modal-title {
            font-size: 20px;
            font-weight: 800;
            background: linear-gradient(135deg, #0052D4, #4364F7);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            margin-bottom: 8px;
            text-align: center;
        }
        .modal-subtitle {
            font-size: 12px;
            color: #64748b;
            text-align: center;
            margin-bottom: 20px;
        }
        .input-group {
            margin-bottom: 16px;
        }
        .input-group label {
            display: block;
            font-size: 12px;
            font-weight: 600;
            margin-bottom: 6px;
            color: #1e293b;
        }
        body.dark .input-group label {
            color: #e2e8f0;
        }
        .input-group input, .input-group textarea, .input-group select {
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
        body.dark .input-group input, body.dark .input-group textarea, body.dark .input-group select {
            background: rgba(0, 82, 212, 0.1);
            border-color: rgba(0, 82, 212, 0.25);
            color: #f1f5f9;
        }
        .input-group input:focus, .input-group textarea:focus, .input-group select:focus {
            border-color: #0052D4;
            box-shadow: 0 0 0 3px rgba(0, 82, 212, 0.15);
        }
        .modal-btn {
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
        .modal-btn-outline {
            background: transparent;
            border: 1.5px solid #0052D4;
            color: #0052D4;
        }
        body.dark .modal-btn-outline {
            border-color: #6FB1FC;
            color: #6FB1FC;
        }
        .modal-buttons-row {
            display: flex;
            gap: 12px;
            margin-top: 16px;
        }
        .modal-buttons-row .modal-btn {
            flex: 1;
            margin-top: 0;
        }
        
        /* پاپ‌آپ تأیید */
        .confirm-icon {
            text-align: center;
            margin-bottom: 20px;
        }
        .confirm-icon i {
            font-size: 60px;
            color: #fbbf24;
        }
        .confirm-text {
            text-align: center;
            margin-bottom: 20px;
            color: #1e293b;
            line-height: 1.5;
        }
        body.dark .confirm-text {
            color: #e2e8f0;
        }

        /* دکمه تغییر رمز عبور */
        .change-password-btn {
            width: 100%;
            background: rgba(0, 82, 212, 0.1);
            border: 1px solid rgba(0, 82, 212, 0.2);
            border-radius: 50px;
            padding: 14px;
            color: #0052D4;
            font-weight: 600;
            font-size: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            cursor: pointer;
            transition: all 0.3s;
            margin-top: 16px;
            margin-bottom: 20px;
        }
        .change-password-btn:active {
            transform: scale(0.97);
            background: rgba(0, 82, 212, 0.15);
        }
        body.dark .change-password-btn {
            background: rgba(0, 82, 212, 0.2);
            color: #6FB1FC;
        }
    `;
    document.head.appendChild(modalStyles);

    // ========== ایجاد HTML مودال ==========
    const modalHTML = `
        <div class="modal-overlay" id="modalOverlay">
            <div class="modal-container">
                <div class="modal-header">
                    <button class="modal-close" id="modalCloseBtn"><i class="fas fa-times"></i></button>
                </div>
                <div class="modal-body" id="modalBody">
                    <!-- محتوای داینامیک -->
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // ========== توابع مودال (اصلاح شده) ==========
    function showModal(title, subtitle, contentHtml, onConfirm, onCancel = null) {
        const overlay = document.getElementById('modalOverlay');
        const modalBody = document.getElementById('modalBody');
        const closeBtn = document.getElementById('modalCloseBtn');

        if (!overlay || !modalBody) {
            console.error('مودال پیدا نشد');
            return;
        }

        modalBody.innerHTML = `
        <h3 class="modal-title">${title}</h3>
        <p class="modal-subtitle">${subtitle}</p>
        ${contentHtml}
        <div class="modal-buttons-row">
            <button class="modal-btn" id="modalConfirmBtn">تایید</button>
            <button class="modal-btn modal-btn-outline" id="modalCancelBtn">انصراف</button>
        </div>
    `;

        overlay.classList.add('active');

        const confirmBtn = document.getElementById('modalConfirmBtn');
        const cancelBtn = document.getElementById('modalCancelBtn');

        function closeModal() {
            overlay.classList.remove('active');
            if (onCancel && typeof onCancel === 'function') onCancel();
        }

        if (confirmBtn) {
            confirmBtn.onclick = () => {
                if (onConfirm && typeof onConfirm === 'function') {
                    const result = onConfirm();
                    if (result !== false) {
                        closeModal();
                    }
                } else {
                    closeModal();
                }
            };
        }

        if (cancelBtn) cancelBtn.onclick = closeModal;
        if (closeBtn) closeBtn.onclick = closeModal;

        overlay.onclick = (e) => {
            if (e.target === overlay) closeModal();
        };
    }

    function showConfirmModal(title, message, onConfirm) {
        const overlay = document.getElementById('modalOverlay');
        const modalBody = document.getElementById('modalBody');
        const closeBtn = document.getElementById('modalCloseBtn');

        modalBody.innerHTML = `
            <h3 class="modal-title">${title}</h3>
            <div class="confirm-icon">
                <i class="fas fa-question-circle"></i>
            </div>
            <div class="confirm-text">
                ${message}
            </div>
            <div class="modal-buttons-row">
                <button class="modal-btn" id="modalConfirmBtn">بله</button>
                <button class="modal-btn modal-btn-outline" id="modalCancelBtn">خیر</button>
            </div>
        `;

        overlay.classList.add('active');

        const confirmBtn = document.getElementById('modalConfirmBtn');
        const cancelBtn = document.getElementById('modalCancelBtn');

        function closeModal() {
            overlay.classList.remove('active');
        }

        confirmBtn.onclick = () => {
            if (onConfirm) onConfirm();
            closeModal();
        };
        cancelBtn.onclick = closeModal;
        closeBtn.onclick = closeModal;

        overlay.onclick = (e) => {
            if (e.target === overlay) closeModal();
        };
    }

    function showNotification(message, type = 'success') {
        if (window.notify) {
            if (type === 'success') window.notify.success(message);
            else if (type === 'error') window.notify.error(message);
            else window.notify.info(message);
        } else {
            alert(message);
        }
    }

    // ========== به‌روزرسانی اطلاعات در صفحه ==========
    function updateProfileDisplay() {
        document.getElementById('profileName').textContent = userData.name;
        document.getElementById('profileUsername').textContent = userData.username;
        document.getElementById('userEmail').textContent = userData.email;
        document.getElementById('userPhone').textContent = userData.phone;
        document.getElementById('userLocation').textContent = `${userData.province}، ${userData.city}`;
        document.getElementById('userJoinDate').textContent = userData.joinDate;
    }

    // ========== ویرایش اطلاعات پروفایل ==========
    function editProfile() {
        // ساخت گزینه‌های شهرها
        const cityOptions = citiesOfMazandaran.map(city =>
            `<option value="${city}" ${userData.city === city ? 'selected' : ''}>${city}</option>`
        ).join('');

        const contentHtml = `
            <div class="input-group">
                <label>نام و نام خانوادگی</label>
                <input type="text" id="editName" value="${userData.name}">
            </div>
            <div class="input-group">
                <label>ایمیل</label>
                <input type="email" id="editEmail" value="${userData.email}">
            </div>
            <div class="input-group">
                <label>استان</label>
                <input type="text" id="editProvince" value="${userData.province}" readonly style="background: rgba(0,82,212,0.1);">
            </div>
            <div class="input-group">
                <label>شهر</label>
                <select id="editCity">
                    ${cityOptions}
                </select>
            </div>
            <div class="input-group">
                <label>نام کاربری</label>
                <input type="text" id="editUsername" value="${userData.username.replace('@', '')}">
            </div>
            <p style="font-size: 11px; color: #64748b; text-align: center; margin-top: 8px;">
                <br>
                📌 شماره تماس قابل ویرایش نیست
            </p>
        `;

        showModal('ویرایش اطلاعات شخصی', 'اطلاعات خود را ویرایش کنید', contentHtml, () => {
            const newName = document.getElementById('editName')?.value;
            const newEmail = document.getElementById('editEmail')?.value;
            const newCity = document.getElementById('editCity')?.value;
            const newUsername = document.getElementById('editUsername')?.value;

            if (newName) userData.name = newName;
            if (newEmail) userData.email = newEmail;
            if (newCity) userData.city = newCity;
            if (newUsername) userData.username = '@' + newUsername.replace('@', '');

            updateProfileDisplay();
            showNotification('اطلاعات با موفقیت به‌روزرسانی شد', 'success');

            // به‌روزرسانی در localStorage
            const userDataStorage = JSON.parse(localStorage.getItem('pix_user_data') || '{}');
            userDataStorage.name = userData.name;
            userDataStorage.email = userData.email;
            userDataStorage.city = userData.city;
            userDataStorage.username = userData.username;
            localStorage.setItem('pix_user_data', JSON.stringify(userDataStorage));
        });
    }

    // ========== تغییر رمز عبور ==========
    function changePassword() {
        const contentHtml = `
            <div class="input-group">
                <label>رمز عبور فعلی</label>
                <input type="password" id="currentPassword" placeholder="رمز عبور فعلی را وارد کنید">
            </div>
            <div class="input-group">
                <label>رمز عبور جدید</label>
                <input type="password" id="newPassword" placeholder="حداقل ۶ کاراکتر">
            </div>
            <div class="input-group">
                <label>تکرار رمز عبور جدید</label>
                <input type="password" id="confirmPassword" placeholder="رمز عبور را دوباره وارد کنید">
            </div>
        `;

        showModal('تغییر رمز عبور', 'برای امنیت بیشتر، رمز عبور خود را تغییر دهید', contentHtml, () => {
            const currentPassword = document.getElementById('currentPassword')?.value;
            const newPassword = document.getElementById('newPassword')?.value;
            const confirmPassword = document.getElementById('confirmPassword')?.value;

            if (!currentPassword) {
                alert('لطفاً رمز عبور فعلی را وارد کنید');
                return false;
            }
            if (currentPassword !== userData.password) {
                alert('رمز عبور فعلی اشتباه است');
                return false;
            }
            if (!newPassword || newPassword.length < 6) {
                alert('رمز عبور جدید باید حداقل ۶ کاراکتر باشد');
                return false;
            }
            if (newPassword !== confirmPassword) {
                alert('رمز عبور جدید و تکرار آن مطابقت ندارند');
                return false;
            }

            userData.password = newPassword;
            showNotification('رمز عبور با موفقیت تغییر کرد', 'success');
        });
    }

    // ========== خروج از حساب ==========
    function logout() {
        showConfirmModal('خروج از حساب', 'آیا از خروج از حساب کاربری مطمئن هستید؟', () => {
            localStorage.removeItem('pix_is_login');
            localStorage.removeItem('pix_user_type');
            localStorage.removeItem('pix_user_data');
            window.location.href = 'index.html';
        });
    }

    // ========== اسلایدر علاقه‌مندی‌ها ==========
    const favoritesSlider = document.getElementById('favoritesSlider');
    const favPrev = document.getElementById('favPrev');
    const favNext = document.getElementById('favNext');

    if (favoritesSlider && favPrev && favNext) {
        const scrollAmount = 280;

        favNext.onclick = () => {
            favoritesSlider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        };

        favPrev.onclick = () => {
            favoritesSlider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        };

        let touchStart = 0;
        favoritesSlider.addEventListener('touchstart', (e) => {
            touchStart = e.changedTouches[0].screenX;
        });

        favoritesSlider.addEventListener('touchend', (e) => {
            const touchEnd = e.changedTouches[0].screenX;
            const diff = touchStart - touchEnd;
            if (Math.abs(diff) > 40) {
                if (diff > 0) favNext.click();
                else favPrev.click();
            }
        });
    }

    // ========== حذف علاقه‌مندی ==========
    document.querySelectorAll('.favorite-remove').forEach(btn => {
        btn.onclick = (e) => {
            e.stopPropagation();
            const card = btn.closest('.favorite-card');
            if (card) {
                showConfirmModal('حذف علاقه‌مندی', 'آیا از حذف این کسب و کار از لیست علاقه‌مندی‌ها مطمئن هستید؟', () => {
                    card.style.animation = 'fadeOut 0.2s ease forwards';
                    setTimeout(() => card.remove(), 200);
                    showNotification('کسب و کار از علاقه‌مندی‌ها حذف شد', 'success');
                });
            }
        };
    });

    // ========== اتصال رویدادها ==========
    const editBtn = document.getElementById('editProfileBtn');
    if (editBtn) {
        editBtn.onclick = editProfile;
    }

    // حذف گزینه زبان برنامه و حریم خصوصی از تنظیمات
    const languageItem = document.querySelector('.setting-item:has(.fa-language)');
    if (languageItem) {
        languageItem.remove();
    }

    const privacyItem = document.querySelector('.setting-item:has(.fa-lock)');
    if (privacyItem) {
        privacyItem.remove();
    }

    // دکمه خروج
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.onclick = logout;
    }

    // اضافه کردن دکمه تغییر رمز عبور به پایین صفحه (بعد از دکمه خروج)
    const logoutContainer = document.getElementById('logoutBtn');
    if (logoutContainer && !document.getElementById('changePasswordBtn')) {
        const changePasswordBtn = document.createElement('button');
        changePasswordBtn.id = 'changePasswordBtn';
        changePasswordBtn.className = 'change-password-btn';
        changePasswordBtn.innerHTML = '<i class="fas fa-key"></i> تغییر رمز عبور';
        changePasswordBtn.onclick = changePassword;
        logoutContainer.insertAdjacentElement('afterend', changePasswordBtn);
    }

    // ========== تنظیمات حالت تاریک ==========
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', function () {
            if (this.checked) {
                document.body.classList.add('dark');
                localStorage.setItem('pixshow-theme', 'dark');
            } else {
                document.body.classList.remove('dark');
                localStorage.setItem('pixshow-theme', 'light');
            }
        });

        const isDark = document.body.classList.contains('dark');
        darkModeToggle.checked = isDark;
    }

    // ========== انیمیشن fadeOut ==========
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOut {
            from { opacity: 1; transform: scale(1); }
            to { opacity: 0; transform: scale(0.9); }
        }
    `;
    document.head.appendChild(style);

    // ========== بارگذاری اطلاعات کاربر از localStorage ==========
    function loadUserData() {
        const storedData = localStorage.getItem('pix_user_data');
        if (storedData) {
            const data = JSON.parse(storedData);
            if (data.name) userData.name = data.name;
            if (data.email) userData.email = data.email;
            if (data.city) userData.city = data.city;
            if (data.phone) userData.phone = data.phone;
            if (data.username) userData.username = data.username;
        }
        updateProfileDisplay();
    }

    loadUserData();
    console.log('✅ صفحه ناحیه کاربری آماده است');
})();