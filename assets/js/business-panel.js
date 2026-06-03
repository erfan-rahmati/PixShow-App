// ========== پنل مدیریت کسب و کار - کد کامل با پاپ‌آپ ==========
(function () {
    // ========== دیتای شبیه‌سازی شده ==========
    let businessData = {
        businessName: 'رستوران دریایی آرزو',
        category: 'غذا و خوراکی',
        subcategory: 'رستوران دریایی',
        phone: '۰۱۱-۵۵۴۴۳۳۲۲',
        mobile: '۰۹۱۲۳۴۵۶۷۸۹',  // اضافه کن
        email: 'info@daryaei.com',
        website: 'www.daryaei.com',
        address: 'مازندران، ساری، خیابان دریا، پلاک ۱۲',
        addressText: 'مازندران، ساری، خیابان دریا، پلاک ۱۲',  // اضافه کن
        location: { lat: 36.5633, lng: 53.0601 },  // اضافه کن
        description: 'بهترین رستوران دریایی...',
        isActive: true,
        totalViews: 248,
        totalFavorites: 12,
        avgRating: 4.8,
        totalReviews: 142,
        // اضافه کن - اطلاعات تماس جدید
        socialMedia: {
            instagram: 'https://instagram.com/daryaei_restaurant',
            telegram: 'https://t.me/daryaei_restaurant',
            whatsapp: 'https://wa.me/989123456789'
        }
    };

    let hoursData = [
        { day: 'شنبه', startTime: '09:00', endTime: '23:00', isActive: true },
        { day: 'یکشنبه', startTime: '09:00', endTime: '23:00', isActive: true },
        { day: 'دوشنبه', startTime: '09:00', endTime: '23:00', isActive: true },
        { day: 'سه‌شنبه', startTime: '09:00', endTime: '23:00', isActive: true },
        { day: 'چهارشنبه', startTime: '09:00', endTime: '23:00', isActive: true },
        { day: 'پنجشنبه', startTime: '09:00', endTime: '24:00', isActive: true },
        { day: 'جمعه', startTime: '10:00', endTime: '23:00', isActive: true }
    ];

    let reviewsData = [
        {
            id: 1,
            name: 'علی محمدی',
            rating: 5,
            text: 'قهوه بسیار عالی و فضای فوق‌العاده دنج. حتماً دوباره میام',
            date: '۲۵ فروردین ۱۴۰۳'
        },
        {
            id: 2,
            name: 'سارا احمدی',
            rating: 4.5,
            text: 'کیک شکلاتی بسیار خوشمزه بود. کادر بسیار خوش برخورد. پیشنهاد میکنم',
            date: '۱۸ فروردین ۱۴۰۳'
        },
        {
            id: 3,
            name: 'رضا کریمی',
            rating: 5,
            text: 'محیط بسیار آروم و دنج. قهوه‌هاشون عالیه. حتما دوباره میام',
            date: '۱۲ فروردین ۱۴۰۳'
        }
    ];

    let mediaData = [
        { id: 1, type: 'image', src: 'assets/image/Mobile-Banner.jpg' },
        { id: 2, type: 'image', src: 'assets/image/Tala-Banner.jpg' },
        { id: 3, type: 'image', src: 'assets/image/Mobile-Banner.jpg' }
    ];

    let videoData = [
        { id: 1, type: 'video', src: 'assets/videos/sample.mp4' }
    ];

    let featuresList = [
        { icon: 'fa-wifi', name: 'وای فای رایگان' },
        { icon: 'fa-parking', name: 'پارکینگ' },
        { icon: 'fa-music', name: 'موسیقی زنده' },
        { icon: 'fa-utensils', name: 'غذاهای دریایی' },
        { icon: 'fa-child', name: 'مناسب کودکان' }
    ];

    // ========== ایجاد استایل پاپ‌آپ ==========
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        /* ========== استایل مودال عمومی ========== */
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
        .input-group input:focus, .input-group textarea:focus {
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

        .modal-btn-outline2 {
            background: linear-gradient(135deg, #0052D4, #4364F7);
    border: none;
    padding: 12px;
    color: white;
    border-radius: 12px;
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
        
        /* ========== پاپ‌آپ تأیید ========== */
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
        
        /* ========== پاپ‌آپ انتخاب روزها ========== */
        .days-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
            margin-bottom: 20px;
        }
        .day-checkbox {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px;
            background: rgba(0, 82, 212, 0.05);
            border-radius: 14px;
            cursor: pointer;
            transition: all 0.3s;
        }
        .day-checkbox:hover {
            background: rgba(0, 82, 212, 0.1);
        }
        .day-checkbox input {
            width: 20px;
            height: 20px;
            cursor: pointer;
            accent-color: #0052D4;
        }
        .day-checkbox label {
            flex: 1;
            cursor: pointer;
            font-size: 14px;
            color: #1e293b;
        }
        body.dark .day-checkbox label {
            color: #e2e8f0;
        }
        
        /* ========== پاپ‌آپ انتخاب فایل ========== */
        .file-input-wrapper {
            position: relative;
            width: 100%;
            margin-bottom: 16px;
        }
        .file-input-label {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 12px 16px;
            background: rgba(0, 82, 212, 0.1);
            border: 1.5px dashed rgba(0, 82, 212, 0.3);
            border-radius: 14px;
            cursor: pointer;
            transition: all 0.3s;
        }
        .file-input-label:hover {
            background: rgba(0, 82, 212, 0.15);
        }
        .file-input-label i {
            font-size: 20px;
            color: #0052D4;
        }
        .file-input-label span {
            color: #0052D4;
            font-size: 14px;
        }
        .file-input {
            position: absolute;
            opacity: 0;
            width: 0;
            height: 0;
        }
        .image-preview {
            width: 100%;
            height: 150px;
            background: rgba(0, 82, 212, 0.05);
            border-radius: 14px;
            margin-bottom: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        }
        .image-preview img {
            max-width: 100%;
            max-height: 100%;
            object-fit: cover;
        }
        .image-preview-placeholder {
            text-align: center;
            color: #64748b;
        }
        .image-preview-placeholder i {
            font-size: 40px;
            margin-bottom: 8px;
            display: block;
        }
        
        /* ========== پاپ‌آپ زمان ========== */
        .time-input-group {
            display: flex;
            gap: 12px;
            align-items: center;
        }
        .time-input-group .input-group {
            flex: 1;
            margin-bottom: 0;
        }
        .time-separator {
            font-size: 18px;
            font-weight: bold;
            color: #0052D4;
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

    // ========== توابع مودال ==========
    let currentModalCallback = null;

    function showModal(title, subtitle, contentHtml, onConfirm, onCancel = null, showCancel = true) {
        const overlay = document.getElementById('modalOverlay');
        const modalBody = document.getElementById('modalBody');
        const closeBtn = document.getElementById('modalCloseBtn');

        const buttonsHtml = showCancel ? `
            <button class="modal-btn" id="modalConfirmBtn">تایید</button>
            <button class="modal-btn modal-btn-outline" id="modalCancelBtn">انصراف</button>
        ` : `
            <button class="modal-btn" id="modalConfirmBtn">تایید</button>
        `;

        modalBody.innerHTML = `
            <h3 class="modal-title">${title}</h3>
            <p class="modal-subtitle">${subtitle}</p>
            ${contentHtml}
            ${buttonsHtml}
        `;

        overlay.classList.add('active');

        const confirmBtn = document.getElementById('modalConfirmBtn');
        const cancelBtn = document.getElementById('modalCancelBtn');

        function closeModal() {
            overlay.classList.remove('active');
            if (onCancel && !confirmBtn.clicked) onCancel();
        }

        confirmBtn.onclick = () => {
            confirmBtn.clicked = true;
            if (onConfirm) onConfirm();
            overlay.classList.remove('active');
        };
        if (cancelBtn) cancelBtn.onclick = closeModal;
        closeBtn.onclick = closeModal;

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

    function showFilePickerModal(title, callback) {
        const contentHtml = `
            <div class="file-input-wrapper">
                <label class="file-input-label">
                    <i class="fas fa-cloud-upload-alt"></i>
                    <span>انتخاب فایل از دستگاه</span>
                    <input type="file" id="fileInput" class="file-input" accept="image/*,video/*">
                </label>
            </div>
            <div class="file-input-wrapper">
                <div class="input-group">
                    <label>یا آدرس لینک تصویر</label>
                    <input type="text" id="imageUrlInput" placeholder="https://example.com/image.jpg">
                </div>
            </div>
            <div class="image-preview" id="imagePreview">
                <div class="image-preview-placeholder">
                    <i class="fas fa-image"></i>
                    <span>پیش‌نمایش</span>
                </div>
            </div>
        `;

        showModal(title, 'لطفاً فایل یا لینک تصویر را وارد کنید', contentHtml, () => {
            const fileInput = document.getElementById('fileInput');
            const urlInput = document.getElementById('imageUrlInput');

            if (fileInput.files && fileInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    callback(e.target.result);
                };
                reader.readAsDataURL(fileInput.files[0]);
            } else if (urlInput.value.trim()) {
                callback(urlInput.value.trim());
            } else {
                alert('لطفاً یک فایل یا لینک معتبر وارد کنید');
                return false;
            }
        });

        const fileInput = document.getElementById('fileInput');
        const urlInput = document.getElementById('imageUrlInput');
        const preview = document.getElementById('imagePreview');

        if (fileInput) {
            fileInput.onchange = (e) => {
                if (e.target.files && e.target.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function (ev) {
                        preview.innerHTML = `<img src="${ev.target.result}" style="width:100%; height:100%; object-fit:cover;">`;
                    };
                    reader.readAsDataURL(e.target.files[0]);
                }
            };
        }

        if (urlInput) {
            urlInput.oninput = (e) => {
                if (e.target.value.trim()) {
                    preview.innerHTML = `<img src="${e.target.value}" style="width:100%; height:100%; object-fit:cover;" onerror="this.parentElement.innerHTML='<div class=\'image-preview-placeholder\'><i class=\'fas fa-image\'></i><span>پیش‌نمایش خطا</span></div>'">`;
                } else {
                    preview.innerHTML = `<div class="image-preview-placeholder"><i class="fas fa-image"></i><span>پیش‌نمایش</span></div>`;
                }
            };
        }
    }

    function showTimePicker(day, onComplete) {
        const contentHtml = `
            <div class="time-input-group">
                <div class="input-group">
                    <label>زمان شروع</label>
                    <input type="time" id="startTime" value="09:00">
                </div>
                <div class="time-separator">تا</div>
                <div class="input-group">
                    <label>زمان پایان</label>
                    <input type="time" id="endTime" value="23:00">
                </div>
            </div>
        `;

        showModal(`تنظیم ساعات کاری - ${day}`, 'لطفاً ساعت شروع و پایان کار را مشخص کنید', contentHtml, () => {
            const startTime = document.getElementById('startTime')?.value;
            const endTime = document.getElementById('endTime')?.value;
            if (startTime && endTime) {
                onComplete(startTime, endTime);
            } else {
                alert('لطفاً زمان شروع و پایان را وارد کنید');
                return false;
            }
        });
    }

    // ========== توابع کمکی ==========
    function showNotification(message, type = 'success') {
        if (window.notify) {
            if (type === 'success') window.notify.success(message);
            else if (type === 'error') window.notify.error(message);
            else window.notify.info(message);
        } else {
            alert(message);
        }
    }

    // ========== رندر اطلاعات ==========
    function renderBusinessInfo() {
        document.getElementById('businessName').textContent = businessData.businessName;
        document.getElementById('businessCategory').innerHTML = `<i class="fas fa-utensils"></i> ${businessData.subcategory}`;

        const statusBadge = document.getElementById('statusBadge');
        if (businessData.isActive) {
            statusBadge.className = 'status-badge active';
            statusBadge.innerHTML = '<i class="fas fa-check-circle"></i> فعال';
        } else {
            statusBadge.className = 'status-badge inactive';
            statusBadge.innerHTML = '<i class="fas fa-times-circle"></i> غیرفعال';
        }

        document.getElementById('totalViews').textContent = businessData.totalViews;
        document.getElementById('totalFavorites').textContent = businessData.totalFavorites;
        document.getElementById('avgRating').textContent = businessData.avgRating;
        document.getElementById('totalReviews').textContent = businessData.totalReviews;

        document.getElementById('displayBusinessName').textContent = businessData.businessName;
        document.getElementById('displayPhone').textContent = businessData.phone;
        document.getElementById('displayEmail').textContent = businessData.email;
        document.getElementById('displayWebsite').textContent = businessData.website;
        document.getElementById('displayAddress').textContent = businessData.address;
        document.getElementById('displayDescription').textContent = businessData.description;

        const featuresContainer = document.getElementById('featuresList');
        if (featuresContainer) {
            featuresContainer.innerHTML = featuresList.map(feature => `
                <span class="feature-badge" style="display: inline-block; background: rgba(0,82,212,0.1); padding: 6px 12px; border-radius: 20px; margin: 4px;">
                    <i class="fas ${feature.icon}"></i> ${feature.name}
                </span>
            `).join('');
        }
    }

    function renderHours() {
        const hoursList = document.getElementById('hoursList');
        if (hoursList) {
            const activeHours = hoursData.filter(h => h.isActive);
            if (activeHours.length === 0) {
                hoursList.innerHTML = `
                <div class="hour-item" style="justify-content: center; color: #64748b;">
                    <span>هیچ روز کاری ثبت نشده است</span>
                </div>
            `;
            } else {
                hoursList.innerHTML = activeHours.map(hour => `
                <div class="hour-item" data-day="${hour.day}">
                    <span class="hour-day">${hour.day}</span>
                    <span class="hour-time">${convertTimeFormat(hour.startTime)} - ${convertTimeFormat(hour.endTime)}</span>
                </div>
            `).join('');
            }
        }
    }

    function convertTo24Hour(timeStr) {
        if (!timeStr) return '00:00';
        let hour = parseInt(timeStr.split(':')[0]);
        const minute = timeStr.split(':')[1];
        if (timeStr.includes('شب')) {
            hour = hour === 12 ? 12 : hour + 12;
            if (hour === 24) hour = 0;
        }
        return `${hour.toString().padStart(2, '0')}:${minute}`;
    }

    // ========== پاپ‌آپ تنظیم زمان یک روز ==========
    // پاپ‌آپ تنظیم زمان یک روز
    function showTimePickerModal(day, currentStartTime, currentEndTime, onSave) {
        const overlay = document.getElementById('modalOverlay');
        const modalBody = document.getElementById('modalBody');
        const closeBtn = document.getElementById('modalCloseBtn');

        const startForInput = currentStartTime ? currentStartTime.substring(0, 5) : '09:00';
        const endForInput = currentEndTime ? currentEndTime.substring(0, 5) : '23:00';

        modalBody.innerHTML = `
        <h3 class="modal-title">تنظیم ساعات کاری - ${day}</h3>
        <p class="modal-subtitle">ساعت شروع و پایان کار را مشخص کنید</p>
        <div class="time-input-group" style="display: flex; gap: 16px; align-items: center; justify-content: center;">
            <div class="input-group" style="flex: 1;">
                <label>زمان شروع</label>
                <input type="time" id="startTimePicker" value="${startForInput}" style="text-align: center;">
            </div>
            <span class="time-separator" style="font-size: 18px; font-weight: bold; color: #0052D4;">تا</span>
            <div class="input-group" style="flex: 1;">
                <label>زمان پایان</label>
                <input type="time" id="endTimePicker" value="${endForInput}" style="text-align: center;">
            </div>
        </div>
        <div class="modal-buttons-row" style="margin-top: 24px;">
            <button class="modal-btn" id="timeSaveBtn">ذخیره</button>
            <button class="modal-btn modal-btn-outline" id="timeCancelBtn">انصراف</button>
        </div>
    `;

        overlay.classList.add('active');

        const saveBtn = document.getElementById('timeSaveBtn');
        const cancelBtn = document.getElementById('timeCancelBtn');

        function closeModal() {
            overlay.classList.remove('active');
        }

        saveBtn.onclick = () => {
            const startTime = document.getElementById('startTimePicker')?.value;
            const endTime = document.getElementById('endTimePicker')?.value;
            if (startTime && endTime) {
                if (onSave) onSave(startTime, endTime);
                closeModal();
            } else {
                alert('لطفاً زمان شروع و پایان را وارد کنید');
            }
        };

        cancelBtn.onclick = closeModal;
        closeBtn.onclick = closeModal;

        overlay.onclick = (e) => {
            if (e.target === overlay) closeModal();
        };
    }


    function convertTimeFormat(time) {
        if (!time) return '--:--';
        const [hour, minute] = time.split(':');
        const hourNum = parseInt(hour);
        if (hourNum >= 12) {
            const pmHour = hourNum === 24 ? 12 : (hourNum === 12 ? 12 : hourNum - 12);
            return `${pmHour.toString().padStart(2, '0')}:${minute} شب`;
        }
        return `${hourNum.toString().padStart(2, '0')}:${minute} صبح`;
    }

    function renderReviews() {
        const reviewsList = document.getElementById('reviewsList');
        if (reviewsList) {
            reviewsList.innerHTML = reviewsData.map(review => `
                <div class="review-item" data-id="${review.id}">
                    <div class="review-header">
                        <span class="reviewer-name">${review.name}</span>
                        <div class="review-stars">
                            ${generateStars(review.rating)}
                        </div>
                    </div>
                    <p class="review-text">${review.text}</p>
                    <span class="review-date">${review.date}</span>
                    <div class="review-actions">
                        <button class="reply-btn" data-id="${review.id}">
                            <i class="fas fa-reply"></i> پاسخ
                        </button>
                        <button class="delete-review-btn" data-id="${review.id}">
                            <i class="fas fa-trash"></i> حذف
                        </button>
                    </div>
                </div>
            `).join('');

            document.querySelectorAll('.delete-review-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const id = parseInt(btn.getAttribute('data-id'));
                    deleteReview(id);
                });
            });

            document.querySelectorAll('.reply-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const id = parseInt(btn.getAttribute('data-id'));
                    replyToReview(id);
                });
            });
        }
    }

    function generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let stars = '';
        for (let i = 0; i < fullStars; i++) stars += '<i class="fas fa-star"></i>';
        if (hasHalfStar) stars += '<i class="fas fa-star-half-alt"></i>';
        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) stars += '<i class="far fa-star"></i>';
        return stars;
    }

    function renderMedia() {
        const mediaGrid = document.getElementById('mediaGrid');
        if (mediaGrid) {
            mediaGrid.innerHTML = mediaData.map(media => `
                <div class="media-item" data-id="${media.id}">
                    <img src="${media.src}" alt="تصویر">
                    <div class="media-overlay">
                        <button class="delete-media" data-id="${media.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');

            document.querySelectorAll('.delete-media').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const id = parseInt(btn.getAttribute('data-id'));
                    deleteMedia(id);
                });
            });
        }
    }

    function renderVideo() {
        const videoGrid = document.getElementById('videoGrid');
        if (videoGrid) {
            videoGrid.innerHTML = videoData.map(video => `
                <div class="media-item" data-id="${video.id}">
                    <video src="${video.src}" style="width:100%; height:100%; object-fit:cover;"></video>
                    <div class="media-overlay">
                        <button class="delete-media" data-id="${video.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }

    // ========== توابع مدیریت ==========
    function deleteReview(id) {
        showConfirmModal('حذف نظر', 'آیا از حذف این نظر مطمئن هستید؟ این عمل غیرقابل بازگشت است.', () => {
            reviewsData = reviewsData.filter(review => review.id !== id);
            renderReviews();
            businessData.totalReviews = reviewsData.length;
            document.getElementById('totalReviews').textContent = businessData.totalReviews;
            showNotification('نظر با موفقیت حذف شد', 'success');
        });
    }

    function replyToReview(id) {
        showModal('پاسخ به نظر', 'پاسخ خود را وارد کنید', `
            <div class="input-group">
                <textarea id="replyText" rows="4" placeholder="متن پاسخ..."></textarea>
            </div>
        `, () => {
            const replyText = document.getElementById('replyText')?.value;
            if (replyText && replyText.trim()) {
                showNotification('پاسخ شما ثبت شد', 'success');
            } else {
                alert('لطفاً متن پاسخ را وارد کنید');
                return false;
            }
        });
    }

    function deleteMedia(id) {
        showConfirmModal('حذف تصویر', 'آیا از حذف این تصویر مطمئن هستید؟', () => {
            mediaData = mediaData.filter(media => media.id !== id);
            renderMedia();
            showNotification('تصویر با موفقیت حذف شد', 'success');
        });
    }

    function toggleStatus() {
        businessData.isActive = !businessData.isActive;
        const statusBadge = document.getElementById('statusBadge');
        if (businessData.isActive) {
            statusBadge.className = 'status-badge active';
            statusBadge.innerHTML = '<i class="fas fa-check-circle"></i> فعال';
            showNotification('کسب و کار فعال شد', 'success');
        } else {
            statusBadge.className = 'status-badge inactive';
            statusBadge.innerHTML = '<i class="fas fa-times-circle"></i> غیرفعال';
            showNotification('کسب و کار غیرفعال شد', 'info');
        }
    }

    function editInfo() {
        const contentHtml = `
            <div class="input-group"><label>نام کسب و کار</label><input type="text" id="editBusinessName" value="${businessData.businessName}"></div>
            <div class="input-group"><label>شماره تماس</label><input type="text" id="editPhone" value="${businessData.phone}"></div>
            <div class="input-group"><label>ایمیل</label><input type="email" id="editEmail" value="${businessData.email}"></div>
            <div class="input-group"><label>وبسایت</label><input type="text" id="editWebsite" value="${businessData.website}"></div>
            <div class="input-group"><label>آدرس</label><textarea id="editAddress" rows="2">${businessData.address}</textarea></div>
            <div class="input-group"><label>توضیحات</label><textarea id="editDescription" rows="3">${businessData.description}</textarea></div>
        `;

        showModal('ویرایش اطلاعات', 'اطلاعات کسب و کار را ویرایش کنید', contentHtml, () => {
            const newBusinessName = document.getElementById('editBusinessName')?.value;
            const newPhone = document.getElementById('editPhone')?.value;
            const newEmail = document.getElementById('editEmail')?.value;
            const newWebsite = document.getElementById('editWebsite')?.value;
            const newAddress = document.getElementById('editAddress')?.value;
            const newDescription = document.getElementById('editDescription')?.value;

            if (newBusinessName) businessData.businessName = newBusinessName;
            if (newPhone) businessData.phone = newPhone;
            if (newEmail) businessData.email = newEmail;
            if (newWebsite) businessData.website = newWebsite;
            if (newAddress) businessData.address = newAddress;
            if (newDescription) businessData.description = newDescription;

            renderBusinessInfo();
            showNotification('اطلاعات با موفقیت به‌روزرسانی شد', 'success');
        });
    }

    // ========== ویرایش ساعات کاری (نسخه نهایی بدون باگ) ==========
    // ویرایش ساعات کاری (نسخه نهایی بدون باگ)
    function editHours() {
        // ایجاد کپی از داده‌ها برای ویرایش موقت
        let tempHoursData = JSON.parse(JSON.stringify(hoursData));
        let pendingChanges = false;

        // تابع برای به‌روزرسانی نمایش در لیست
        function updateDayDisplay(index, hourData) {
            const dayItem = document.querySelector(`.day-item[data-index="${index}"]`);
            if (dayItem) {
                const timeDisplay = dayItem.querySelector('.time-display');
                if (timeDisplay) {
                    if (hourData.isActive) {
                        timeDisplay.innerHTML = `${convertTimeFormat(hourData.startTime)} - ${convertTimeFormat(hourData.endTime)}`;
                        timeDisplay.style.color = '#0052D4';
                    } else {
                        timeDisplay.innerHTML = 'تعطیل';
                        timeDisplay.style.color = '#ef4444';
                    }
                }
            }
        }

        // ساخت HTML لیست روزها
        const daysHtml = tempHoursData.map((hour, index) => `
        <div class="day-item" data-index="${index}" style="display: flex; align-items: center; justify-content: space-between; padding: 12px; background: rgba(0, 82, 212, 0.05); border-radius: 14px; margin-bottom: 8px; cursor: pointer; transition: all 0.3s;">
            <div style="display: flex; align-items: center; gap: 12px; flex: 1;">
                <input type="checkbox" id="dayActive_${index}" class="day-checkbox-input" ${hour.isActive ? 'checked' : ''} style="width: 20px; height: 20px; cursor: pointer; accent-color: #0052D4;">
                <label for="dayActive_${index}" style="flex: 1; cursor: pointer; font-size: 14px; color: #1e293b;">${hour.day}</label>
            </div>
            <div class="time-display" style="background: rgba(0, 82, 212, 0.1); padding: 4px 12px; border-radius: 20px; font-size: 12px; ${hour.isActive ? 'color: #0052D4;' : 'color: #ef4444;'}">
                ${hour.isActive ? `${convertTimeFormat(hour.startTime)} - ${convertTimeFormat(hour.endTime)}` : 'تعطیل'}
            </div>
            <i class="fas fa-chevron-left" style="color: #94a3b8; margin-right: 8px;"></i>
        </div>
    `).join('');

        const contentHtml = `
        <div class="days-list" id="daysList" style="max-height: 400px; overflow-y: auto;">
            ${daysHtml}
        </div>
        <p style="font-size: 11px; color: #64748b; text-align: center; margin-top: 12px;">
            💡 برای تنظیم زمان هر روز، روی آن کلیک کنید
        </p>
    `;

        showModal('مدیریت ساعات کاری', 'روزهای کاری را انتخاب کنید و برای تنظیم زمان روی هر روز کلیک کنید', contentHtml, () => {
            // ذخیره تغییرات نهایی
            for (let i = 0; i < tempHoursData.length; i++) {
                const checkbox = document.getElementById(`dayActive_${i}`);
                if (checkbox) {
                    tempHoursData[i].isActive = checkbox.checked;
                }
            }
            hoursData = tempHoursData;
            renderHours();
            showNotification('ساعات کاری با موفقیت به‌روزرسانی شد', 'success');
        }, null, true);

        // اضافه کردن رویدادها بعد از رندر شدن DOM
        setTimeout(() => {
            // رویداد برای هر آیتم روز
            document.querySelectorAll('.day-item').forEach(item => {
                const index = parseInt(item.getAttribute('data-index'));

                // کلیک روی کل آیتم (به جز چک‌باکس) برای باز کردن پاپ‌آپ زمان
                item.addEventListener('click', (e) => {
                    // اگر کلیک روی چک‌باکس نبود
                    if (e.target.type !== 'checkbox' && !e.target.classList.contains('day-checkbox-input')) {
                        const currentHour = tempHoursData[index];
                        showTimePickerModal(currentHour.day, currentHour.startTime, currentHour.endTime, (startTime, endTime) => {
                            // به‌روزرسانی در tempHoursData
                            tempHoursData[index].startTime = startTime;
                            tempHoursData[index].endTime = endTime;
                            tempHoursData[index].isActive = true;

                            // به‌روزرسانی نمایش در UI
                            updateDayDisplay(index, tempHoursData[index]);

                            // فعال کردن چک‌باکس
                            const checkbox = document.getElementById(`dayActive_${index}`);
                            if (checkbox) checkbox.checked = true;

                            pendingChanges = true;
                            showNotification(`ساعت کاری ${currentHour.day} با موفقیت تنظیم شد`, 'success');
                        });
                    }
                });

                // جلوگیری از بسته شدن پاپ‌آپ هنگام کلیک روی چک‌باکس
                const checkbox = document.getElementById(`dayActive_${index}`);
                if (checkbox) {
                    checkbox.addEventListener('click', (e) => {
                        e.stopPropagation();
                        // تغییر وضعیت در tempHoursData
                        tempHoursData[index].isActive = checkbox.checked;
                        // به‌روزرسانی نمایش
                        updateDayDisplay(index, tempHoursData[index]);
                        pendingChanges = true;
                    });
                }
            });
        }, 100);
    }

    function clearAllHours() {
        showConfirmModal('حذف همه ساعات کاری', 'آیا از حذف تمام ساعات کاری مطمئن هستید؟', () => {
            for (let i = 0; i < hoursData.length; i++) {
                hoursData[i].isActive = false;
            }
            renderHours();
            showNotification('تمامی ساعات کاری حذف شدند', 'success');
        });
    }

    function activateAllDays() {
        for (let i = 0; i < hoursData.length; i++) {
            hoursData[i].isActive = true;
            if (!hoursData[i].startTime) hoursData[i].startTime = '09:00';
            if (!hoursData[i].endTime) hoursData[i].endTime = '23:00';
        }
        renderHours();
        showNotification('تمامی روزها فعال شدند', 'success');
    }

    function addMedia() {
        showFilePickerModal('افزودن تصویر جدید', (imageSrc) => {
            const newId = mediaData.length + 1;
            mediaData.push({ id: newId, type: 'image', src: imageSrc });
            renderMedia();
            showNotification('تصویر با موفقیت اضافه شد', 'success');
        });
    }

    function addVideo() {
        showFilePickerModal('افزودن ویدیو جدید', (videoSrc) => {
            const newId = videoData.length + 1;
            videoData.push({ id: newId, type: 'video', src: videoSrc });
            renderVideo();
            showNotification('ویدیو با موفقیت اضافه شد', 'success');
        });
    }

    function editFeatures() {
        const currentFeatures = featuresList.map(f => f.name).join(', ');
        const contentHtml = `
            <div class="input-group">
                <label>ویژگی‌ها (با کاما جدا کنید)</label>
                <textarea id="featuresInput" rows="4" placeholder="وای فای رایگان, پارکینگ, موسیقی زنده">${currentFeatures}</textarea>
            </div>
        `;

        showModal('ویرایش ویژگی‌ها', 'ویژگی‌های کسب و کار را وارد کنید', contentHtml, () => {
            const featuresText = document.getElementById('featuresInput')?.value;
            if (featuresText) {
                const featuresArray = featuresText.split(',').map(f => f.trim()).filter(f => f);
                featuresList = featuresArray.map(f => ({ icon: 'fa-check-circle', name: f }));
                renderBusinessInfo();
                showNotification('ویژگی‌ها با موفقیت به‌روزرسانی شد', 'success');
            }
        });
    }

    // اضافه کردن دکمه‌های مدیریت سریع در بخش ساعات کاری
    function addQuickButtonsToHours() {
        const hoursSection = document.getElementById('hoursTab');
        if (hoursSection) {
            const quickButtonsHtml = `
            <div style="display: flex; gap: 12px; margin-bottom: 16px;">
                <button id="activateAllDaysBtn" style="flex:1; background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.3); padding: 8px; border-radius: 30px; color: #22c55e; font-size: 12px; cursor: pointer;">
                    <i class="fas fa-check-circle"></i> فعال کردن همه روزها
                </button>
                <button id="clearAllHoursBtn" style="flex:1; background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); padding: 8px; border-radius: 30px; color: #ef4444; font-size: 12px; cursor: pointer;">
                    <i class="fas fa-trash"></i> حذف همه
                </button>
            </div>
        `;

            const panelCard = hoursSection.querySelector('.panel-card');
            if (panelCard && !document.getElementById('activateAllDaysBtn')) {
                panelCard.insertAdjacentHTML('afterbegin', quickButtonsHtml);

                document.getElementById('activateAllDaysBtn')?.addEventListener('click', activateAllDays);
                document.getElementById('clearAllHoursBtn')?.addEventListener('click', clearAllHours);
            }
        }
    }

    // فراخوانی در تابع init
    // addQuickButtonsToHours();

    function changeCover() {
        showFilePickerModal('تغییر تصویر کاور', (imageSrc) => {
            const coverElement = document.querySelector('.business-cover');
            if (coverElement) {
                coverElement.style.background = `linear-gradient(135deg, #0052D4, #4364F7), url(${imageSrc})`;
                coverElement.style.backgroundSize = 'cover';
                coverElement.style.backgroundBlendMode = 'overlay';
                showNotification('تصویر کاور تغییر کرد', 'success');
            }
        });
    }

    function changeLogo() {
        showFilePickerModal('تغییر لوگو', (imageSrc) => {
            const logoElement = document.querySelector('.business-logo');
            if (logoElement) {
                logoElement.innerHTML = `<img src="${imageSrc}" style="width:60px; height:60px; border-radius:50%; object-fit:cover;">`;
                showNotification('لوگو با موفقیت تغییر کرد', 'success');
            }
        });
    }

    function loadMoreReviews() {
        const moreReviews = [
            { id: 4, name: 'مریم حسینی', rating: 4, text: 'غذاهای بسیار خوشمزه و محیط دلنشین. حتما دوباره میام.', date: '۵ فروردین ۱۴۰۳' },
            { id: 5, name: 'احمد نوری', rating: 5, text: 'عالی بود. بهترین رستورانی که توی ساری رفتم.', date: '۲۸ اسفند ۱۴۰۲' }
        ];
        reviewsData = [...reviewsData, ...moreReviews];
        renderReviews();
        businessData.totalReviews = reviewsData.length;
        document.getElementById('totalReviews').textContent = businessData.totalReviews;
        showNotification('نظرات بیشتر بارگذاری شد', 'success');
    }

    // ========== توابع تب آدرس و اطلاعات تماس ==========

    // تبدیل فرمت زمان (قبلش هست)
    function convertTimeFormat(time) {
        if (!time) return '--:--';
        const [hour, minute] = time.split(':');
        const hourNum = parseInt(hour);
        if (hourNum >= 12) {
            const pmHour = hourNum === 24 ? 12 : (hourNum === 12 ? 12 : hourNum - 12);
            return `${pmHour.toString().padStart(2, '0')}:${minute} شب`;
        }
        return `${hourNum.toString().padStart(2, '0')}:${minute} صبح`;
    }

    // نمایش نقشه
    // نمایش نقشه در صفحه اصلی
    function showMap() {
        const mapContainer = document.getElementById('businessLocationMap');
        if (!mapContainer) return;

        const lat = businessData.location.lat;
        const lng = businessData.location.lng;

        // اگر Leaflet قبلاً بارگذاری شده
        if (typeof L !== 'undefined') {
            if (window.businessMap) {
                window.businessMap.remove();
            }

            window.businessMap = L.map(mapContainer).setView([lat, lng], 15);
            L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
                subdomains: 'abcd',
                maxZoom: 19
            }).addTo(window.businessMap);

            L.marker([lat, lng]).addTo(window.businessMap);

            setTimeout(() => {
                window.businessMap.invalidateSize();
            }, 100);
        } else {
            // لود کردن Leaflet
            if (!document.querySelector('link[href*="leaflet.css"]')) {
                const leafletCss = document.createElement('link');
                leafletCss.rel = 'stylesheet';
                leafletCss.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
                document.head.appendChild(leafletCss);

                const leafletScript = document.createElement('script');
                leafletScript.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
                leafletScript.onload = () => {
                    window.businessMap = L.map(mapContainer).setView([lat, lng], 15);
                    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
                        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
                        subdomains: 'abcd',
                        maxZoom: 19
                    }).addTo(window.businessMap);
                    L.marker([lat, lng]).addTo(window.businessMap);
                };
                document.head.appendChild(leafletScript);
            } else {
                window.businessMap = L.map(mapContainer).setView([lat, lng], 15);
                L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
                    subdomains: 'abcd',
                    maxZoom: 19
                }).addTo(window.businessMap);
                L.marker([lat, lng]).addTo(window.businessMap);
            }
        }
    }

    // مشاهده روی نقشه
    function viewOnMap() {
        const lat = businessData.location.lat;
        const lng = businessData.location.lng;
        window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
    }

    // ویرایش آدرس با نقشه تعاملی
    function editAddress() {
        // ایجاد کانتینر موقت برای نقشه
        const modalOverlay = document.getElementById('modalOverlay');
        const modalBody = document.getElementById('modalBody');
        const closeBtn = document.getElementById('modalCloseBtn');

        // ایجاد استایل برای نقشه داخل مودال
        const mapStyles = document.createElement('style');
        mapStyles.textContent = `
        .map-container-in-modal {
            height: 250px;
            width: 100%;
            border-radius: 14px;
            margin: 16px 0;
            background: #e2e8f0;
            position: relative;
            overflow: hidden;
            z-index: 1;
        }
        .leaflet-container {
            z-index: 1;
        }
        .leaflet-control-attribution {
            font-size: 8px;
        }
        .current-location-btn {
            position: absolute;
            bottom: 10px;
            right: 10px;
            background: white;
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.15);
            z-index: 2;
            color: #0052D4;
        }
        .current-location-btn:active {
            transform: scale(0.95);
        }
    `;
        document.head.appendChild(mapStyles);

        modalBody.innerHTML = `
        <h3 class="modal-title">ویرایش آدرس</h3>
        <p class="modal-subtitle">آدرس و موقعیت مکانی کسب و کار را وارد کنید</p>
        <div class="input-group">
            <label>آدرس کامل (متن)</label>
            <textarea id="addressTextInput" rows="2" placeholder="آدرس کامل کسب و کار را وارد کنید">${businessData.addressText}</textarea>
        </div>
        <div class="input-group">
            <button id="getCurrentLocationBtn" class="modal-btn-outline2" style="width:100%; margin-top:8px; display: flex; align-items: center; justify-content: center; gap: 8px;">
                <i class="fas fa-location-dot"></i> دریافت موقعیت فعلی من
            </button>
        </div>
        <div class="map-container-in-modal" id="addressMapContainer"></div>
        <div class="modal-buttons-row" style="margin-top: 16px;">
            <button class="modal-btn" id="addressSaveBtn">ذخیره</button>
            <button class="modal-btn modal-btn-outline" id="addressCancelBtn">انصراف</button>
        </div>
    `;

        modalOverlay.classList.add('active');

        // بارگذاری نقشه
        let map = null;
        let marker = null;
        let currentLat = businessData.location.lat;
        let currentLng = businessData.location.lng;

        // تابع مقداردهی اولیه نقشه
        function initMap() {
            const container = document.getElementById('addressMapContainer');
            if (!container) return;

            // بارگذاری Leaflet از CDN
            if (typeof L === 'undefined') {
                const leafletCss = document.createElement('link');
                leafletCss.rel = 'stylesheet';
                leafletCss.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
                document.head.appendChild(leafletCss);

                const leafletScript = document.createElement('script');
                leafletScript.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
                leafletScript.onload = () => {
                    createMap();
                };
                document.head.appendChild(leafletScript);
            } else {
                createMap();
            }
        }

        function createMap() {
            const container = document.getElementById('addressMapContainer');
            if (!container) return;

            map = L.map(container).setView([currentLat, currentLng], 15);

            L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
                subdomains: 'abcd',
                maxZoom: 19
            }).addTo(map);

            // نشانگر
            marker = L.marker([currentLat, currentLng], { draggable: true }).addTo(map);

            marker.on('dragend', function (e) {
                const pos = marker.getLatLng();
                currentLat = pos.lat;
                currentLng = pos.lng;
                updateCoordDisplay();
            });

            map.on('click', function (e) {
                currentLat = e.latlng.lat;
                currentLng = e.latlng.lng;
                marker.setLatLng([currentLat, currentLng]);
                updateCoordDisplay();
            });

            setTimeout(() => {
                map.invalidateSize();
            }, 100);
        }

        function updateCoordDisplay() {
            const coordDisplay = document.getElementById('coordDisplay');
            if (coordDisplay) {
                coordDisplay.innerHTML = `📍 موقعیت انتخاب شده: ${currentLat.toFixed(6)} , ${currentLng.toFixed(6)}`;
            }
        }

        // دریافت موقعیت فعلی
        function getCurrentLocation() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        currentLat = position.coords.latitude;
                        currentLng = position.coords.longitude;
                        if (map && marker) {
                            map.setView([currentLat, currentLng], 15);
                            marker.setLatLng([currentLat, currentLng]);
                        }
                        updateCoordDisplay();
                        showNotification('موقعیت فعلی شما روی نقشه مشخص شد', 'success');
                    },
                    (error) => {
                        showNotification('خطا در دریافت موقعیت مکانی', 'error');
                    }
                );
            } else {
                showNotification('مرورگر شما از موقعیت مکانی پشتیبانی نمی‌کند', 'error');
            }
        }

        // ذخیره آدرس
        function saveAddress() {
            const newAddress = document.getElementById('addressTextInput')?.value;
            if (newAddress) businessData.addressText = newAddress;

            businessData.location.lat = currentLat;
            businessData.location.lng = currentLng;

            const displayAddress = document.getElementById('displayAddressText');
            if (displayAddress) displayAddress.textContent = businessData.addressText;

            // به‌روزرسانی نقشه در صفحه اصلی
            showMap();

            showNotification('آدرس با موفقیت به‌روزرسانی شد', 'success');
            closeModal();
        }

        function closeModal() {
            modalOverlay.classList.remove('active');
            if (map) {
                map.remove();
                map = null;
            }
        }

        // اتصال رویدادها
        const saveBtn = document.getElementById('addressSaveBtn');
        const cancelBtn = document.getElementById('addressCancelBtn');
        const getLocationBtn = document.getElementById('getCurrentLocationBtn');

        saveBtn.onclick = saveAddress;
        cancelBtn.onclick = closeModal;
        if (getLocationBtn) getLocationBtn.onclick = getCurrentLocation;
        closeBtn.onclick = closeModal;

        modalOverlay.onclick = (e) => {
            if (e.target === modalOverlay) closeModal();
        };

        // بارگذاری نقشه
        setTimeout(() => {
            initMap();
        }, 100);
    }

    // ویرایش اطلاعات تماس
    // ویرایش اطلاعات تماس (نسخه اصلاح شده با فیلدهای هوشمند)
    function editContact() {
        // استخراج نام کاربری از لینک‌ها
        function extractUsername(url, platform) {
            if (!url) return '';
            if (platform === 'instagram') {
                const match = url.match(/instagram\.com\/([^\/?#]+)/);
                return match ? match[1] : url;
            }
            if (platform === 'telegram') {
                const match = url.match(/t\.me\/([^\/?#]+)/);
                return match ? match[1] : url;
            }
            if (platform === 'whatsapp') {
                const match = url.match(/wa\.me\/([^\/?#]+)/);
                return match ? match[1] : url.replace(/[^0-9]/g, '');
            }
            return url;
        }

        // ساخت لینک کامل از نام کاربری
        function buildFullLink(username, platform) {
            if (!username) return '';
            if (platform === 'instagram') return `https://instagram.com/${username}`;
            if (platform === 'telegram') return `https://t.me/${username}`;
            if (platform === 'whatsapp') return `https://wa.me/${username.replace(/[^0-9]/g, '')}`;
            return username;
        }

        // استخراج نام دامنه از وبسایت
        function extractDomain(url) {
            if (!url) return '';
            let cleanUrl = url.replace(/^https?:\/\//, '').replace(/^www\./, '');
            return cleanUrl.split('/')[0];
        }

        // ساخت لینک کامل وبسایت
        function buildWebsiteUrl(domain) {
            if (!domain) return '';
            return `https://${domain}`;
        }

        const contentHtml = `
        <div class="input-group">
            <label>شماره تلفن</label>
            <input type="tel" id="contactPhone" value="${businessData.phone}" placeholder="۰۲۱-۱۲۳۴۵۶۷۸">
        </div>
        <div class="input-group">
            <label>شماره موبایل</label>
            <input type="tel" id="contactMobile" value="${businessData.mobile}" placeholder="۰۹۱۲۳۴۵۶۷۸۹">
        </div>
        <div class="input-group">
            <label>ایمیل</label>
            <input type="email" id="contactEmail" value="${businessData.email}" placeholder="info@example.com">
        </div>
        <div class="input-group">
            <label>وبسایت</label>
            <input type="text" id="contactWebsite" value="${extractDomain(businessData.website)}" placeholder="example.com">
            <p style="font-size: 10px; color: #64748b; margin-top: 4px;">فقط نام دامنه را وارد کنید (مثال: example.com)</p>
        </div>
        <div class="input-group">
            <label>اینستاگرام</label>
            <input type="text" id="contactInstagram" value="${extractUsername(businessData.socialMedia.instagram, 'instagram')}" placeholder="username">
            <p style="font-size: 10px; color: #64748b; margin-top: 4px;">فقط نام کاربری را وارد کنید</p>
        </div>
        <div class="input-group">
            <label>تلگرام</label>
            <input type="text" id="contactTelegram" value="${extractUsername(businessData.socialMedia.telegram, 'telegram')}" placeholder="username">
            <p style="font-size: 10px; color: #64748b; margin-top: 4px;">فقط نام کاربری را وارد کنید</p>
        </div>
        <div class="input-group">
            <label>واتساپ</label>
            <input type="tel" id="contactWhatsapp" value="${extractUsername(businessData.socialMedia.whatsapp, 'whatsapp')}" placeholder="989123456789">
            <p style="font-size: 10px; color: #64748b; margin-top: 4px;">فقط شماره موبایل را بدون صفر ابتدا وارد کنید (مثال: 989123456789)</p>
        </div>
    `;

        showModal('ویرایش اطلاعات تماس', 'اطلاعات تماس و شبکه‌های اجتماعی را وارد کنید', contentHtml, () => {
            const newPhone = document.getElementById('contactPhone')?.value;
            const newMobile = document.getElementById('contactMobile')?.value;
            const newEmail = document.getElementById('contactEmail')?.value;
            const websiteInput = document.getElementById('contactWebsite')?.value;
            const instagramInput = document.getElementById('contactInstagram')?.value;
            const telegramInput = document.getElementById('contactTelegram')?.value;
            const whatsappInput = document.getElementById('contactWhatsapp')?.value;

            if (newPhone) businessData.phone = newPhone;
            if (newMobile) businessData.mobile = newMobile;
            if (newEmail) businessData.email = newEmail;
            if (websiteInput) businessData.website = buildWebsiteUrl(websiteInput);
            if (instagramInput) businessData.socialMedia.instagram = buildFullLink(instagramInput, 'instagram');
            if (telegramInput) businessData.socialMedia.telegram = buildFullLink(telegramInput, 'telegram');
            if (whatsappInput) businessData.socialMedia.whatsapp = buildFullLink(whatsappInput, 'whatsapp');

            // به‌روزرسانی نمایش
            const displayPhone = document.getElementById('displayPhoneContact');
            const displayMobile = document.getElementById('displayMobileContact');
            const displayEmail = document.getElementById('displayEmailContact');
            const displayWebsite = document.getElementById('displayWebsiteContact');

            if (displayPhone) displayPhone.textContent = businessData.phone;
            if (displayMobile) displayMobile.textContent = businessData.mobile;
            if (displayEmail) displayEmail.textContent = businessData.email;
            if (displayWebsite) displayWebsite.textContent = extractDomain(businessData.website);

            const socialLinks = document.querySelector('.social-links-edit');
            if (socialLinks) {
                socialLinks.innerHTML = `
                <a href="${businessData.socialMedia.instagram}" target="_blank" class="social-link instagram" style="display: flex; align-items: center; justify-content: center; gap: 8px; background: rgba(0,82,212,0.1); padding: 10px 12px; border-radius: 20px; text-decoration: none; color: #0052D4; width: 100%;">
                    <i class="fab fa-instagram"></i> اینستاگرام
                </a>
                <a href="${businessData.socialMedia.telegram}" target="_blank" class="social-link telegram" style="display: flex; align-items: center; justify-content: center; gap: 8px; background: rgba(0,82,212,0.1); padding: 10px 12px; border-radius: 20px; text-decoration: none; color: #0052D4; width: 100%;">
                    <i class="fab fa-telegram"></i> تلگرام
                </a>
                <a href="${businessData.socialMedia.whatsapp}" target="_blank" class="social-link whatsapp" style="display: flex; align-items: center; justify-content: center; gap: 8px; background: rgba(0,82,212,0.1); padding: 10px 12px; border-radius: 20px; text-decoration: none; color: #0052D4; width: 100%;">
                    <i class="fab fa-whatsapp"></i> واتساپ
                </a>
            `;
            }

            showNotification('اطلاعات تماس با موفقیت به‌روزرسانی شد', 'success');
        });
    }


    // رندر اطلاعات تماس در صفحه
    function renderContactInfo() {
        const displayPhone = document.getElementById('displayPhoneContact');
        const displayMobile = document.getElementById('displayMobileContact');
        const displayEmail = document.getElementById('displayEmailContact');
        const displayWebsite = document.getElementById('displayWebsiteContact');

        if (displayPhone) displayPhone.textContent = businessData.phone;
        if (displayMobile) displayMobile.textContent = businessData.mobile;
        if (displayEmail) displayEmail.textContent = businessData.email;
        if (displayWebsite) displayWebsite.textContent = businessData.website.replace(/^https?:\/\//, '').replace(/^www\./, '');

        const socialLinks = document.querySelector('.social-links-edit');
        if (socialLinks) {
            socialLinks.innerHTML = `
            <a href="${businessData.socialMedia.instagram}" target="_blank" class="social-link instagram" style="display: flex; align-items: center; justify-content: center; gap: 8px; background: rgba(0,82,212,0.1); padding: 10px 12px; border-radius: 20px; text-decoration: none; color: #0052D4; width: 100%;">
                <i class="fab fa-instagram"></i> اینستاگرام
            </a>
            <a href="${businessData.socialMedia.telegram}" target="_blank" class="social-link telegram" style="display: flex; align-items: center; justify-content: center; gap: 8px; background: rgba(0,82,212,0.1); padding: 10px 12px; border-radius: 20px; text-decoration: none; color: #0052D4; width: 100%;">
                <i class="fab fa-telegram"></i> تلگرام
            </a>
            <a href="${businessData.socialMedia.whatsapp}" target="_blank" class="social-link whatsapp" style="display: flex; align-items: center; justify-content: center; gap: 8px; background: rgba(0,82,212,0.1); padding: 10px 12px; border-radius: 20px; text-decoration: none; color: #0052D4; width: 100%;">
                <i class="fab fa-whatsapp"></i> واتساپ
            </a>
        `;
        }
    }


    // ========== مدیریت تب‌ها ==========
    function initTabs() {
        const tabs = document.querySelectorAll('.panel-tab');
        const contents = document.querySelectorAll('.tab-content');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetTab = tab.getAttribute('data-tab');
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                contents.forEach(content => content.classList.remove('active'));
                const targetContent = document.getElementById(`${targetTab}Tab`);
                if (targetContent) targetContent.classList.add('active');
            });
        });
    }

    // ========== خروج از پنل ==========
    function logout() {
        showConfirmModal('خروج از پنل', 'آیا از خروج از پنل مدیریت مطمئن هستید؟', () => {
            localStorage.removeItem('pix_is_login');
            localStorage.removeItem('pix_user_type');
            localStorage.removeItem('pix_user_data');
            window.location.href = 'index.html';
        });
    }

    // ========== تنظیم حالت تاریک ==========
    function initDarkMode() {
        const savedTheme = localStorage.getItem('pixshow-theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark');
            document.body.classList.remove('light');
        }
    }

    // ========== مقداردهی اولیه ==========
    function init() {
        initDarkMode();
        renderBusinessInfo();
        renderHours();
        renderReviews();
        renderMedia();
        renderVideo();
        initTabs();
        renderContactInfo();

        document.getElementById('toggleStatusBtn')?.addEventListener('click', toggleStatus);
        document.getElementById('editInfoBtn')?.addEventListener('click', editInfo);
        document.getElementById('editHoursBtn')?.addEventListener('click', editHours);
        document.getElementById('addMediaBtn')?.addEventListener('click', addMedia);
        document.getElementById('addVideoBtn')?.addEventListener('click', addVideo);
        document.getElementById('editFeaturesBtn')?.addEventListener('click', editFeatures);
        document.getElementById('changeCoverBtn')?.addEventListener('click', changeCover);
        document.getElementById('changeLogoBtn')?.addEventListener('click', changeLogo);
        document.getElementById('loadMoreReviewsBtn')?.addEventListener('click', loadMoreReviews);
        document.getElementById('logoutPanelBtn')?.addEventListener('click', logout);

        // دکمه‌های تب آدرس و اطلاعات تماس
        document.getElementById('editAddressBtn')?.addEventListener('click', editAddress);
        document.getElementById('editContactBtn')?.addEventListener('click', editContact);
        document.getElementById('viewOnMapBtn')?.addEventListener('click', viewOnMap);

        // بارگذاری نقشه در تب آدرس
        const addressTab = document.getElementById('addressTab');
        if (addressTab) {
            const observer = new MutationObserver(function (mutations) {
                mutations.forEach(function (mutation) {
                    if (mutation.attributeName === 'class' && addressTab.classList.contains('active')) {
                        setTimeout(showMap, 100);
                    }
                });
            });
            observer.observe(addressTab, { attributes: true });
        }

        const analyticsPeriod = document.getElementById('analyticsPeriod');
        if (analyticsPeriod) {
            analyticsPeriod.addEventListener('change', (e) => {
                showNotification(`آمار ${e.target.options[e.target.selectedIndex].text} نمایش داده شد`, 'info');
            });
        }

        console.log('✅ پنل مدیریت کسب و کار آماده است');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();