// ========== صفحه جزئیات مقاله ==========
(function () {
    // ========== گالری ==========
    const thumbs = document.querySelectorAll('.thumb');
    const mainVideo = document.getElementById('mainVideo');
    const mainImage = document.getElementById('mainImage');

    if (thumbs.length > 0 && mainVideo && mainImage) {
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                thumbs.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');

                const type = thumb.getAttribute('data-type');
                const src = thumb.getAttribute('data-src');

                if (type === 'video') {
                    mainVideo.style.display = 'block';
                    mainImage.style.display = 'none';
                    mainVideo.src = src;
                    mainVideo.load();
                    mainVideo.play();
                } else {
                    mainVideo.style.display = 'none';
                    mainImage.style.display = 'block';
                    mainImage.src = src;
                }
            });
        });
    }

    // ========== فرم نظرات ==========
    const commentForm = document.getElementById('commentForm');
    const commentsList = document.getElementById('commentsList');

    if (commentForm && commentsList) {
        commentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('commentName')?.value;
            const text = document.getElementById('commentText')?.value;

            if (!name || !text) {
                alert('لطفاً نام و نظر خود را وارد کنید');
                return;
            }

            const now = new Date();
            const persianDate = now.toLocaleDateString('fa-IR');
            const hours = now.getHours();
            const minutes = now.getMinutes();

            const newComment = document.createElement('div');
            newComment.className = 'comment-item';
            newComment.innerHTML = `
                <div class="comment-avatar"><i class="fas fa-user"></i></div>
                <div class="comment-body">
                    <div class="comment-name">${name}</div>
                    <div class="comment-date">${persianDate} - ${hours}:${minutes}</div>
                    <div class="comment-text">${text}</div>
                </div>
            `;

            commentsList.insertBefore(newComment, commentsList.firstChild);
            commentForm.reset();
            alert('نظر شما با موفقیت ثبت شد!');
        });
    }

    // ========== اسلایدر مقالات مرتبط ==========
    function initRelatedSlider() {
        const slider = document.getElementById('relatedSlider');
        const prevBtn = document.getElementById('relatedPrev');
        const nextBtn = document.getElementById('relatedNext');

        if (!slider) {
            console.log('اسلایدر مقالات مرتبط پیدا نشد');
            return;
        }

        console.log('اسلایدر مقالات مرتبط راه‌اندازی شد');

        const scrollValue = 280;

        // دکمه بعدی
        if (nextBtn) {
            const newNextBtn = nextBtn.cloneNode(true);
            nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);

            newNextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                slider.scrollLeft += scrollValue;
            });
        }

        // دکمه قبلی
        if (prevBtn) {
            const newPrevBtn = prevBtn.cloneNode(true);
            prevBtn.parentNode.replaceChild(newPrevBtn, prevBtn);

            newPrevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                slider.scrollLeft -= scrollValue;
            });
        }

        // سواپ لمسی
        let touchStart = 0;

        slider.addEventListener('touchstart', (e) => {
            touchStart = e.changedTouches[0].screenX;
        });

        slider.addEventListener('touchend', (e) => {
            const touchEnd = e.changedTouches[0].screenX;
            const diff = touchStart - touchEnd;

            if (Math.abs(diff) > 50) {
                slider.scrollLeft += diff > 0 ? scrollValue : -scrollValue;
            }
        });

        // وضعیت دکمه‌ها
        function checkButtons() {
            if (!prevBtn || !nextBtn) return;

            const maxScroll = slider.scrollWidth - slider.clientWidth;

            if (slider.scrollLeft <= 10) {
                prevBtn.style.opacity = '0.4';
                prevBtn.disabled = true;
            } else {
                prevBtn.style.opacity = '1';
                prevBtn.disabled = false;
            }

            if (slider.scrollLeft >= maxScroll - 10) {
                nextBtn.style.opacity = '0.4';
                nextBtn.disabled = true;
            } else {
                nextBtn.style.opacity = '1';
                nextBtn.disabled = false;
            }
        }

        slider.addEventListener('scroll', checkButtons);
        setTimeout(checkButtons, 100);
    }

    // اجرای اسلایدر
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initRelatedSlider);
    } else {
        initRelatedSlider();
    }

    // ========== تم دارک/لایت (بدون تداخل) ==========
    const savedThemePix = localStorage.getItem('pixshow-theme');
    if (savedThemePix === 'dark') {
        document.body.classList.add('dark');
    }
})();