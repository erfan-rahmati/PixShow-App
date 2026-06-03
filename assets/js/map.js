// ========== نقشه هوشمند مازندران - با سه لایه (قرمز، آبی، سبز) ==========
(function () {
    let map = null;
    let retryCount = 0;
    let currentMarkers = [];
    let currentView = 'cities'; // 'cities', 'districts', 'businesses'
    let currentCityName = null;
    let currentDistrictName = null;

    // ========== مختصات شهرها ==========
    const cities = [
        { name: 'ساری', lng: 53.0601, lat: 36.5633, zoom: 11 },
        { name: 'بابل', lng: 52.6780, lat: 36.5400, zoom: 11 },
        { name: 'آمل', lng: 52.3500, lat: 36.4700, zoom: 11 },
        { name: 'قائمشهر', lng: 52.8600, lat: 36.4667, zoom: 11 },
        { name: 'تنکابن', lng: 50.8667, lat: 36.8167, zoom: 11 },
        { name: 'محمودآباد', lng: 52.2667, lat: 36.6333, zoom: 11 },
        { name: 'چالوس', lng: 51.4167, lat: 36.6500, zoom: 11 },
        { name: 'نوشهر', lng: 51.5000, lat: 36.6500, zoom: 11 },
        { name: 'نکا', lng: 53.3000, lat: 36.6500, zoom: 11 },
        { name: 'بهشهر', lng: 53.5500, lat: 36.6833, zoom: 11 },
        { name: 'رامسر', lng: 50.6480, lat: 36.9050, zoom: 11 },
        { name: 'جویبار', lng: 52.9167, lat: 36.6333, zoom: 11 },
        { name: 'نور', lng: 52.0150, lat: 36.5650, zoom: 11 },
        { name: 'فریدونکنار', lng: 52.5167, lat: 36.6833, zoom: 11 },
        { name: 'بابلسر', lng: 52.6500, lat: 36.7000, zoom: 11 }
    ];

    // ========== مناطق هر شهر ==========
    const districtsData = {
        'ساری': [
            { name: 'مرکز شهر', lng: 53.0601, lat: 36.5633, count: 45 },
            { name: 'خیابان پاسداران', lng: 53.0640, lat: 36.5655, count: 28 },
            { name: 'میدان ساعت', lng: 53.0580, lat: 36.5600, count: 32 },
            { name: 'بلوار کشاورز', lng: 53.0660, lat: 36.5580, count: 19 },
            { name: 'آزادراه', lng: 53.0520, lat: 36.5700, count: 8 }
        ],
        'بابل': [
            { name: 'مرکز شهر', lng: 52.6780, lat: 36.5400, count: 52 },
            { name: 'بلوار مدرس', lng: 52.6810, lat: 36.5415, count: 24 },
            { name: 'خیابان طالقانی', lng: 52.6760, lat: 36.5375, count: 18 }
        ],
        'آمل': [
            { name: 'مرکز شهر', lng: 52.3500, lat: 36.4700, count: 48 },
            { name: 'خیابان امام', lng: 52.3530, lat: 36.4715, count: 22 }
        ],
        'قائمشهر': [{ name: 'مرکز شهر', lng: 52.8600, lat: 36.4667, count: 35 }],
        'تنکابن': [{ name: 'مرکز شهر', lng: 50.8667, lat: 36.8167, count: 28 }],
        'محمودآباد': [{ name: 'مرکز شهر', lng: 52.2667, lat: 36.6333, count: 22 }],
        'چالوس': [{ name: 'مرکز شهر', lng: 51.4167, lat: 36.6500, count: 42 }],
        'نوشهر': [{ name: 'مرکز شهر', lng: 51.5000, lat: 36.6500, count: 31 }],
        'نکا': [{ name: 'مرکز شهر', lng: 53.3000, lat: 36.6500, count: 18 }],
        'بهشهر': [{ name: 'مرکز شهر', lng: 53.5500, lat: 36.6833, count: 24 }],
        'رامسر': [{ name: 'مرکز شهر', lng: 50.6480, lat: 36.9050, count: 36 }],
        'جویبار': [{ name: 'مرکز شهر', lng: 52.9167, lat: 36.6333, count: 15 }],
        'نور': [{ name: 'مرکز شهر', lng: 52.0150, lat: 36.5650, count: 29 }],
        'فریدونکنار': [{ name: 'مرکز شهر', lng: 52.5167, lat: 36.6833, count: 12 }],
        'بابلسر': [{ name: 'مرکز شهر', lng: 52.6500, lat: 36.7000, count: 34 }]
    };

    // ========== کسب و کارهای واقعی هر منطقه (لایه سبز) ==========
    const businessesData = {
        'ساری-مرکز شهر': [
            { name: 'رستوران دریایی آرزو', category: 'رستوران', rating: 4.8, desc: 'غذاهای دریایی تازه و محلی با کیفیت عالی', lng: 53.0610, lat: 36.5635 },
            { name: 'کافه کارینی', category: 'کافه', rating: 4.5, desc: 'قهوه تخصصی و فضای دلنشین', lng: 53.0595, lat: 36.5620 },
            { name: 'مجتمع تجاری کوثر', category: 'مرکز خرید', rating: 4.3, desc: 'مرکز خرید مدرن با برندهای معروف', lng: 53.0625, lat: 36.5640 }
        ],
        'ساری-خیابان پاسداران': [
            { name: 'فروشگاه پاسداران', category: 'فروشگاه', rating: 4.2, desc: 'فروشگاه بزرگ با تنوع کالا', lng: 53.0650, lat: 36.5660 },
            { name: 'کافی شاپ مدرن', category: 'کافه', rating: 4.6, desc: 'کافی شاپ مدرن با وای فای قوی', lng: 53.0635, lat: 36.5650 }
        ],
        'ساری-میدان ساعت': [
            { name: 'کافه گردش', category: 'کافه', rating: 4.3, desc: 'کافه گردشگری با代表 محصولات محلی', lng: 53.0575, lat: 36.5595 },
            { name: 'رستوران سنتی', category: 'رستوران', rating: 4.5, desc: 'غذاهای سنتی مازندرانی', lng: 53.0585, lat: 36.5605 }
        ],
        'بابل-مرکز شهر': [
            { name: 'نانوایی سنگک بهار', category: 'نانوایی', rating: 4.9, desc: 'نان سنتی و تازه روزانه', lng: 52.6790, lat: 36.5405 },
            { name: 'بوستان ملت بابل', category: 'تفریحی', rating: 4.4, desc: 'فضای سبز و تفریحی خانوادگی', lng: 52.6770, lat: 36.5390 }
        ],
        'آمل-مرکز شهر': [
            { name: 'آکادمی مهارت تاک', category: 'آموزشی', rating: 4.9, desc: 'دوره‌های تخصصی و مهارتی', lng: 52.3510, lat: 36.4705 },
            { name: 'کوه نور', category: 'جاذبه طبیعی', rating: 4.8, desc: 'منطقه گردشگری و کوهنوردی', lng: 52.3470, lat: 36.4780 }
        ],
        'چالوس-مرکز شهر': [
            { name: 'مجتمع تفریحی نمکآبرود', category: 'تفریحی', rating: 4.9, desc: 'تله‌کابین و شهربازی', lng: 51.4185, lat: 36.6515 }
        ],
        'بابلسر-مرکز شهر': [
            { name: 'هتل المپیک', category: 'اقامتگاه', rating: 4.7, desc: 'هتل لوکس رو به دریا', lng: 52.6515, lat: 36.7015 }
        ]
    };

    // ========== توابع پاپ آپ ==========

    // نمایش پاپ آپ خطا
    function showErrorPopup(message) {
        const existingPopup = document.querySelector('.error-popup-overlay');
        if (existingPopup) existingPopup.remove();

        const overlay = document.createElement('div');
        overlay.className = 'error-popup-overlay';
        overlay.style.cssText = `
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.6); backdrop-filter: blur(8px);
            display: flex; align-items: center; justify-content: center;
            z-index: 2000;
        `;
        overlay.innerHTML = `
            <div style="
                background: white; border-radius: 28px; width: 85%; max-width: 320px;
                padding: 24px 20px; text-align: center; animation: popupSlideIn 0.3s ease;
                box-shadow: 0 20px 40px rgba(0,0,0,0.2);
            ">
                <div style="
                    width: 70px; height: 70px; background: linear-gradient(135deg, #ef4444, #dc2626);
                    border-radius: 50%; display: flex; align-items: center; justify-content: center;
                    margin: 0 auto 16px;
                ">
                    <i class="fas fa-exclamation-triangle" style="font-size: 32px; color: white;"></i>
                </div>
                <div style="font-size: 18px; font-weight: 700; color: #1e293b; margin-bottom: 8px;">⚠️ متاسفیم!</div>
                <div style="font-size: 13px; color: #64748b; margin-bottom: 20px; line-height: 1.5;">${message}</div>
                <button id="closeErrorPopupBtn" style="
                    background: linear-gradient(135deg, #0052D4, #4364F7);
                    border: none; padding: 10px 24px; border-radius: 40px;
                    color: white; font-weight: 600; font-size: 13px; cursor: pointer;
                ">باشه</button>
            </div>
        `;

        document.body.appendChild(overlay);

        const style = document.createElement('style');
        style.textContent = `
            @keyframes popupSlideIn {
                from { opacity: 0; transform: translateY(30px); }
                to { opacity: 1; transform: translateY(0); }
            }
            body.dark .error-popup-overlay > div {
                background: #1e293b;
            }
            body.dark .error-popup-overlay > div div:nth-child(2) {
                color: #f1f5f9;
            }
            body.dark .error-popup-overlay > div div:nth-child(3) {
                color: #94a3b8;
            }
        `;
        document.head.appendChild(style);

        const closeBtn = document.getElementById('closeErrorPopupBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => overlay.remove());
        }
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.remove();
        });
    }

    // نمایش پاپ آپ جزئیات کسب و کار
    function showBusinessDetailsPopup(business, districtName, cityName) {
        const existingPopup = document.querySelector('.business-popup-overlay');
        if (existingPopup) existingPopup.remove();

        const stars = '★'.repeat(Math.floor(business.rating)) + '☆'.repeat(5 - Math.floor(business.rating));

        const overlay = document.createElement('div');
        overlay.className = 'business-popup-overlay';
        overlay.style.cssText = `
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.6); backdrop-filter: blur(8px);
            display: flex; align-items: center; justify-content: center;
            z-index: 2000;
        `;
        overlay.innerHTML = `
            <div style="
                background: white; border-radius: 28px; width: 90%; max-width: 360px;
                overflow: hidden; animation: popupSlideIn 0.3s ease;
                box-shadow: 0 20px 40px rgba(0,0,0,0.2);
            ">
                <div style="background: linear-gradient(135deg, #0052D4, #4364F7); padding: 20px; text-align: center;">
                    <i class="fas fa-store" style="font-size: 40px; color: white; margin-bottom: 8px; display: block;"></i>
                    <div style="font-size: 18px; font-weight: 700; color: white; margin-bottom: 4px;">${business.name}</div>
                    <span style="font-size: 12px; color: rgba(255,255,255,0.8); background: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 30px; display: inline-block;">${business.category}</span>
                </div>
                <div style="padding: 20px;">
                    <div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 16px;">
                        <div style="display: flex; gap: 3px;">
                            ${'<i class="fas fa-star" style="color: #fbbf24; font-size: 14px;"></i>'.repeat(Math.floor(business.rating))}
                            ${business.rating % 1 ? '<i class="fas fa-star-half-alt" style="color: #fbbf24; font-size: 14px;"></i>' : ''}
                            ${'<i class="far fa-star" style="color: #fbbf24; font-size: 14px;"></i>'.repeat(5 - Math.ceil(business.rating))}
                        </div>
                        <span style="font-size: 13px; font-weight: 600; color: #1e293b;">${business.rating} (امتیاز)</span>
                    </div>
                    <div style="font-size: 13px; color: #64748b; line-height: 1.5; text-align: center; margin-bottom: 20px;">
                        ${business.desc || 'کسب و کاری معتبر و با سابقه درخشان در ارائه خدمات با کیفیت به مشتریان عزیز.'}
                    </div>
                    <div style="display: flex; gap: 12px;">
                        <button id="viewDetailBtn" style="
                            flex: 2; background: linear-gradient(135deg, #0052D4, #4364F7);
                            border: none; padding: 10px; border-radius: 40px;
                            color: white; font-weight: 600; font-size: 13px; cursor: pointer;
                            display: flex; align-items: center; justify-content: center; gap: 6px;
                        ">
                            <i class="fas fa-arrow-left"></i> مشاهده جزئیات
                        </button>
                        <button id="closeBusinessPopupBtn" style="
                            flex: 1; background: transparent; border: 1px solid #cbd5e1;
                            padding: 10px; border-radius: 40px; color: #64748b;
                            font-weight: 500; font-size: 13px; cursor: pointer;
                        ">
                            <i class="fas fa-times"></i> بستن
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        const style = document.createElement('style');
        style.textContent = `
            body.dark .business-popup-overlay > div {
                background: #1e293b;
            }
            body.dark .business-popup-overlay > div div:nth-child(2) div span {
                color: #e2e8f0;
            }
            body.dark .business-popup-overlay > div div:nth-child(2) div:nth-child(2) {
                color: #94a3b8;
            }
            body.dark .business-popup-overlay #closeBusinessPopupBtn {
                border-color: #334155;
                color: #94a3b8;
            }
        `;
        document.head.appendChild(style);

        const viewBtn = document.getElementById('viewDetailBtn');
        const closeBtn = document.getElementById('closeBusinessPopupBtn');

        if (viewBtn) {
            viewBtn.addEventListener('click', () => {
                overlay.remove();
                window.location.href = `business-detail.html?id=1&name=${encodeURIComponent(business.name)}`;
            });
        }
        if (closeBtn) {
            closeBtn.addEventListener('click', () => overlay.remove());
        }
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) overlay.remove();
        });
    }

    // حذف همه نشانگرها
    function clearMarkers() {
        currentMarkers.forEach(m => { try { m.remove(); } catch (e) { } });
        currentMarkers = [];
    }

    // ایجاد نشانگر شهر (نقطه قرمز)
    function createCityMarker(cityName) {
        const el = document.createElement('div');
        const dot = document.createElement('div');
        dot.style.cssText = `
            width: 14px; height: 14px;
            background: #ef4444;
            border-radius: 50%;
            box-shadow: 0 0 0 2px white, 0 0 0 4px rgba(239,68,68,0.4);
            cursor: pointer;
            transition: transform 0.2s;
        `;
        el.appendChild(dot);

        const tooltip = document.createElement('div');
        tooltip.textContent = cityName;
        tooltip.style.cssText = `
            position: absolute;
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 4px 10px;
            border-radius: 6px;
            font-size: 11px;
            white-space: nowrap;
            pointer-events: none;
            margin-bottom: 8px;
            display: none;
            z-index: 100;
        `;
        el.appendChild(tooltip);

        el.addEventListener('mouseenter', () => {
            tooltip.style.display = 'block';
            dot.style.transform = 'scale(1.3)';
        });
        el.addEventListener('mouseleave', () => {
            tooltip.style.display = 'none';
            dot.style.transform = 'scale(1)';
        });

        return { element: el, tooltip };
    }

    // ایجاد نشانگر منطقه (نقطه آبی با شمارنده)
    function createDistrictMarker(district) {
        const el = document.createElement('div');
        let size = 24;
        if (district.count > 50) size = 32;
        else if (district.count > 20) size = 28;
        const label = district.count > 99 ? '+99' : district.count.toString();

        const dot = document.createElement('div');
        dot.style.cssText = `
            width: ${size}px; height: ${size}px;
            background: linear-gradient(135deg, #0052D4, #4364F7);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 0 0 2px white, 0 0 0 4px rgba(0,82,212,0.3);
            font-size: ${size * 0.4}px;
            font-weight: bold;
            color: white;
            cursor: pointer;
            transition: transform 0.2s;
        `;
        dot.textContent = label;
        el.appendChild(dot);

        const tooltip = document.createElement('div');
        tooltip.textContent = `${district.name} - ${district.count} کسب و کار`;
        tooltip.style.cssText = `
            position: absolute;
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 4px 10px;
            border-radius: 6px;
            font-size: 11px;
            white-space: nowrap;
            pointer-events: none;
            margin-bottom: 8px;
            display: none;
            z-index: 100;
        `;
        el.appendChild(tooltip);

        el.addEventListener('mouseenter', () => {
            tooltip.style.display = 'block';
            dot.style.transform = 'scale(1.15)';
        });
        el.addEventListener('mouseleave', () => {
            tooltip.style.display = 'none';
            dot.style.transform = 'scale(1)';
        });

        return { element: el, tooltip };
    }

    // ایجاد نشانگر کسب و کار (نقطه سبز) - با اضافه شدن پاپ آپ
    function createBusinessMarker(business, districtName, cityName) {
        const el = document.createElement('div');
        const dot = document.createElement('div');
        dot.style.cssText = `
            width: 10px; height: 10px;
            background: #10b981;
            border-radius: 50%;
            box-shadow: 0 0 0 2px white, 0 0 0 3px rgba(16,185,129,0.4);
            cursor: pointer;
            transition: transform 0.2s;
        `;
        el.appendChild(dot);

        const tooltip = document.createElement('div');
        tooltip.textContent = `${business.name} (${business.category}) - ⭐ ${business.rating}`;
        tooltip.style.cssText = `
            position: absolute;
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 4px 10px;
            border-radius: 6px;
            font-size: 11px;
            white-space: nowrap;
            pointer-events: none;
            margin-bottom: 8px;
            display: none;
            z-index: 100;
        `;
        el.appendChild(tooltip);

        el.addEventListener('mouseenter', () => {
            tooltip.style.display = 'block';
            dot.style.transform = 'scale(1.3)';
        });
        el.addEventListener('mouseleave', () => {
            tooltip.style.display = 'none';
            dot.style.transform = 'scale(1)';
        });

        // کلیک روی کسب و کار - نمایش پاپ آپ جزئیات
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            showBusinessDetailsPopup(business, districtName, cityName);
        });

        return { element: el, tooltip };
    }

    // نمایش همه شهرها (لایه اول - قرمز)
    function showAllCities() {
        clearMarkers();
        currentView = 'cities';
        currentCityName = null;
        currentDistrictName = null;

        cities.forEach(city => {
            const { element } = createCityMarker(city.name);
            const marker = new nmp_mapboxgl.Marker(element)
                .setLngLat([city.lng, city.lat])
                .addTo(map);

            element.addEventListener('click', () => {
                showCityDistricts(city);
            });

            currentMarkers.push(marker);
        });

        map.flyTo({ center: [53.0, 36.5], zoom: 8, duration: 800 });

        updateInfoPanel(
            '<i class="fas fa-hand-pointer"></i>',
            `${cities.length} شهر در مازندران`,
            'برای مشاهده مناطق، روی هر شهر کلیک کنید'
        );

        console.log('✅ نمایش شهرها');
    }

    // نمایش مناطق یک شهر (لایه دوم - آبی)
    function showCityDistricts(city) {
        const districts = districtsData[city.name];
        if (!districts || districts.length === 0) {
            showErrorPopup(`هیچ منطقه‌ای برای شهر ${city.name} یافت نشد`);
            return;
        }

        clearMarkers();
        currentView = 'districts';
        currentCityName = city.name;
        currentDistrictName = null;

        map.flyTo({ center: [city.lng, city.lat], zoom: city.zoom, duration: 1000 });

        setTimeout(() => {
            districts.forEach(district => {
                const { element } = createDistrictMarker(district);
                const marker = new nmp_mapboxgl.Marker(element)
                    .setLngLat([district.lng, district.lat])
                    .addTo(map);

                element.addEventListener('click', () => {
                    showDistrictBusinesses(city.name, district.name);
                });

                currentMarkers.push(marker);
            });

            console.log(`✅ نمایش مناطق شهر ${city.name}`);
        }, 300);

        updateInfoPanelWithBack(
            '<i class="fas fa-city"></i>',
            `${city.name}`,
            `${districts.length} منطقه | برای مشاهده کسب و کارها کلیک کنید`,
            () => showAllCities(),
            'بازگشت به همه شهرها'
        );
    }

    // نمایش کسب و کارهای یک منطقه (لایه سوم - سبز) - با اضافه شدن پاپ آپ خطا
    function showDistrictBusinesses(cityName, districtName) {
        const key = `${cityName}-${districtName}`;
        let businesses = businessesData[key];

        if (!businesses || businesses.length === 0) {
            showErrorPopup(`هیچ کسب و کاری در منطقه "${districtName}" یافت نشد`);
            return;
        }

        clearMarkers();
        currentView = 'businesses';
        currentCityName = cityName;
        currentDistrictName = districtName;

        const city = cities.find(c => c.name === cityName);
        const district = districtsData[cityName]?.find(d => d.name === districtName);

        if (district) {
            map.flyTo({ center: [district.lng, district.lat], zoom: 14, duration: 1000 });
        } else if (city) {
            map.flyTo({ center: [city.lng, city.lat], zoom: 13, duration: 1000 });
        }

        setTimeout(() => {
            businesses.forEach(business => {
                const { element } = createBusinessMarker(business, districtName, cityName);
                const marker = new nmp_mapboxgl.Marker(element)
                    .setLngLat([business.lng, business.lat])
                    .addTo(map);
                currentMarkers.push(marker);
            });

            console.log(`✅ نمایش کسب و کارهای منطقه ${districtName} - تعداد: ${businesses.length}`);
        }, 300);

        updateInfoPanelWithBack(
            '<i class="fas fa-store"></i>',
            `${districtName} - ${cityName}`,
            `${businesses.length} کسب و کار | برای مشاهده جزئیات کلیک کنید`,
            () => showCityDistricts({ name: cityName, lng: city?.lng, lat: city?.lat, zoom: city?.zoom }),
            'بازگشت به مناطق'
        );
    }

    // به‌روزرسانی پنل اطلاعات ساده
    function updateInfoPanel(icon, title, subtitle) {
        const panel = document.getElementById('exploreInfoPanel');
        if (panel) {
            panel.innerHTML = `
                <div class="info-icon">${icon}</div>
                <div class="info-text">
                    <strong>${title}</strong>
                    <span>${subtitle}</span>
                </div>
            `;
        }
    }

    // به‌روزرسانی پنل اطلاعات با دکمه بازگشت
    function updateInfoPanelWithBack(icon, title, subtitle, onBack, buttonText) {
        const panel = document.getElementById('exploreInfoPanel');
        if (panel) {
            panel.innerHTML = `
                <div class="info-icon">${icon}</div>
                <div class="info-text">
                    <strong>${title}</strong>
                    <span>${subtitle}</span>
                </div>
                <button id="backBtn" style="
                    background: rgba(0,82,212,0.15);
                    border: none;
                    padding: 6px 14px;
                    border-radius: 30px;
                    color: #0052D4;
                    font-size: 11px;
                    font-weight: 600;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    transition: all 0.2s;
                ">
                    <i class="fas fa-arrow-right"></i> ${buttonText || 'بازگشت'}
                </button>
            `;

            const backBtn = document.getElementById('backBtn');
            if (backBtn) {
                backBtn.addEventListener('click', onBack);
            }
        }
    }

    // ========== راه‌اندازی نقشه ==========
    function initMap() {
        const container = document.getElementById('exploreMap');
        if (!container) { setTimeout(initMap, 200); return; }
        if (typeof nmp_mapboxgl === 'undefined') {
            retryCount++;
            if (retryCount < 15) setTimeout(initMap, 500);
            return;
        }

        const MAP_API_KEY = "web.32ccd3e869fe46a191a167728e9fd2e0";

        map = new nmp_mapboxgl.Map({
            container: "exploreMap",
            mapKey: MAP_API_KEY,
            mapType: nmp_mapboxgl.Map.mapTypes.neshanVector,
            center: [53.0, 36.5],
            zoom: 8,
            minZoom: 7,
            maxZoom: 16,
            pitch: 0,
            trackResize: true,
            poi: false,
            traffic: false
        });

        map.on('load', () => {
            console.log('✅ نقشه هوشمند مازندران با موفقیت بارگذاری شد');
            showAllCities();
        });

        map.on('error', (err) => {
            console.warn('⚠️ خطای جزئی نقشه:', err);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMap);
    } else {
        initMap();
    }
})();