// app.js - Модернизированный ГИС-инструмент и Бизнес-аналитика для «Зелёный Угол»

let locations = JSON.parse(localStorage.getItem('scout_locations'));

if (!locations || locations.length === 0) {
    locations = [
        { id: 1700000001, name: 'ЖК Губернский (Кластер высоток)', lat: 45.093, lng: 39.015, area: '45', price: '90000', notes: 'Огромный кластер 18-24 эт. Трафик к остановке. В радиусе 350м нет рынка.', checked: false },
        { id: 1700000002, name: 'Восточно-Кругликовская (Панорама)', lat: 45.048, lng: 39.026, area: '50', price: '110000', notes: 'Очень высокая плотность. Прямо на пути к Магниту. Проверить вечерний трафик.', checked: false },
        { id: 1700000003, name: 'ГМР (Новые очереди)', lat: 45.004, lng: 39.071, area: '40', price: '85000', notes: 'Горлышко выхода из района к парковке. Высокая емкость > 4000 чел.', checked: false },
        { id: 1700000004, name: 'ЮМР (Чекистов)', lat: 45.034, lng: 38.912, area: '60', price: '120000', notes: 'Платежеспособный район. Много панелек. Избегать западной стороны (солнце).', checked: false },
        { id: 1700000005, name: 'Западный обход (Новые ЖК)', lat: 45.085, lng: 38.925, area: '55', price: '100000', notes: 'Новый плотный массив. Нужно искать горлышко между ЖК и дорогой.', checked: false }
    ];
    localStorage.setItem('scout_locations', JSON.stringify(locations));
}

let currentCoords = null;
let is3D = true;
let map = null; 
let mapProvider = null;

// Глобальные переменные для фильтрации и очистки объектов
let hrGeoJSONData = null;
let marketLocations = [];
let competitorLocations = []; // Магниты и Пятёрочки
let activeMapObjects = []; // Список добавленных элементов карты для возможности удаления

const YANDEX_API_KEY = import.meta.env.VITE_YANDEX_MAPS_API_KEY;
const KRASNODAR = { lng: 38.9753, lat: 45.0355 };

// Проверяем параметр URL для фокуса на локации
const urlParams = new URLSearchParams(window.location.search);
const targetLocId = urlParams.get('loc_id');
let initialCenter = [KRASNODAR.lng, KRASNODAR.lat];
let initialZoom = 13; // Более широкий зум на старте для оценки зон

if (targetLocId) {
    const targetLoc = locations.find(l => l.id == targetLocId);
    if (targetLoc) {
        initialCenter = [targetLoc.lng, targetLoc.lat];
        initialZoom = 18;
    }
}

// DOM элементы
const locationsList = document.getElementById('locations-list');
const mapStatus = document.getElementById('map-status');
const modal = document.getElementById('modal');
const btnAdd = document.getElementById('add-btn');
const btnToggle3D = document.getElementById('toggle-3d');
const btnCancel = document.getElementById('modal-cancel');
const btnSave = document.getElementById('modal-save');

// Поля формы точки
const inputName = document.getElementById('loc-name');
const inputArea = document.getElementById('loc-area');
const inputPrice = document.getElementById('loc-price');
const inputNotes = document.getElementById('loc-notes');

// Инициализация карты
initMap();

function setMapStatus(message, type = 'info') {
    mapStatus.textContent = message;
    mapStatus.className = `map-status ${type}`;
}

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = () => reject(new Error(`Не удалось загрузить ${src}`));
        document.head.appendChild(script);
    });
}

function loadStylesheet(href) {
    if (document.querySelector(`link[href="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
}

async function initMap() {
    try {
        await initYandexMap();
        setMapStatus('Яндекс.Карты загружены', 'success');
    } catch (error) {
        console.warn('Яндекс.Карты не загрузились:', error);
        setMapStatus('Яндекс API отклонил ключ, включена резервная карта Leaflet', 'warning');
        await initLeafletMap();
    }

    renderLocations();
    await loadAndAnalyzeData();
    
    // Привязываем калькулятор P&L к полям ввода
    setupCalculatorEvents();
    calculatePL();
}

async function initYandexMap() {
    if (!YANDEX_API_KEY) {
        throw new Error('VITE_YANDEX_MAPS_API_KEY не задан в .env');
    }

    await loadScript(`https://api-maps.yandex.ru/v3/?apikey=${YANDEX_API_KEY}&lang=ru_RU`);

    if (!window.ymaps3) {
        throw new Error('ymaps3 не найден после загрузки скрипта');
    }

    await ymaps3.ready;
    const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer } = ymaps3;

    map = new YMap(document.getElementById('map'), {
        location: {
            center: initialCenter, 
            zoom: initialZoom
        },
        mode: 'vector' 
    });
    mapProvider = 'yandex';

    map.addChild(new YMapDefaultSchemeLayer());
    map.addChild(new YMapDefaultFeaturesLayer());
    
    map.setLocation({ tilt: is3D ? 45 * (Math.PI / 180) : 0, duration: 0 });
}

async function initLeafletMap() {
    loadStylesheet('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');
    await loadScript('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js');

    map = L.map('map', {
        zoomControl: true
    }).setView([initialCenter[1], initialCenter[0]], initialZoom);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    mapProvider = 'leaflet';
}

// Переключение 2D/3D
btnToggle3D.addEventListener('click', () => {
    is3D = !is3D;
    if (mapProvider === 'yandex' && map) {
        map.setLocation({ 
            tilt: is3D ? 45 * (Math.PI / 180) : 0,
            duration: 400 
        });
    } else if (mapProvider === 'leaflet') {
        setMapStatus('3D доступно только в Яндекс.Картах', 'warning');
    }
    btnToggle3D.style.background = is3D ? '#E5E7EB' : '#D1D5DB';
});

// Отрисовка сохраненных локаций в сайдбаре
function renderLocations() {
    locationsList.innerHTML = '';
    
    if (locations.length === 0) {
        locationsList.innerHTML = '<p style="text-align:center; color:#9ca3af; margin-top:20px;">Нет сохраненных точек.<br>Наведите прицел и нажмите "+ Точка"</p>';
        return;
    }

    const sorted = [...locations].sort((a,b) => b.id - a.id);

    sorted.forEach((loc) => {
        const item = document.createElement('div');
        item.className = 'location-item';
        item.innerHTML = `
            <h3 style="${loc.checked ? 'color: #166534;' : ''}">${loc.checked ? '✅ ' : ''}${loc.name || 'Локация без названия'}</h3>
            <p>📍 Площадь: ${loc.area ? loc.area + ' м²' : '—'} | Аренда: ${loc.price ? loc.price + ' ₽' : '—'}</p>
            <p style="margin-top: 6px; font-style: italic; font-size:0.8rem;">${loc.notes || ''}</p>
            <button class="btn-primary" style="font-size:0.75rem; padding:4px 8px; margin-top:8px; background:#ea580c; box-shadow:none;">Подставить в P&L 📊</button>
        `;
        
        // Клик для перемещения на точку
        item.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') {
                // Подставляем параметры в калькулятор
                document.getElementById('calc-population').value = getPopulationForCoords(loc.lat, loc.lng);
                document.getElementById('calc-rent').value = loc.price || 100000;
                document.getElementById('calc-area').value = loc.area || 50;
                // Активируем вкладку калькулятора
                switchTab('tab-calc', document.querySelector('.sidebar-tab:nth-child(3)'));
                calculatePL();
                return;
            }

            if (mapProvider === 'yandex' && map) {
                map.setLocation({ 
                    center: [loc.lng, loc.lat], 
                    zoom: 17, 
                    duration: 500 
                });
            } else if (mapProvider === 'leaflet' && map) {
                map.setView([loc.lat, loc.lng], 17);
            }
        });

        locationsList.appendChild(item);
    });
}

function saveLocations() {
    localStorage.setItem('scout_locations', JSON.stringify(locations));
    renderLocations();
}

// Открытие модалки добавления
function openModal(lat, lng) {
    currentCoords = { lat, lng };
    inputName.value = '';
    inputArea.value = '';
    inputPrice.value = '';
    inputNotes.value = '';
    modal.classList.add('active');
    inputName.focus();
}

function closeModal() {
    modal.classList.remove('active');
}

btnAdd.addEventListener('click', () => {
    if (!map) return;
    if (mapProvider === 'yandex') {
        const pos = map.center;
        openModal(pos[1], pos[0]);
        return;
    }
    const pos = map.getCenter();
    openModal(pos.lat, pos.lng);
});

btnCancel.addEventListener('click', closeModal);

btnSave.addEventListener('click', () => {
    if (!currentCoords) return;
    
    locations.push({
        lat: currentCoords.lat,
        lng: currentCoords.lng,
        name: inputName.value,
        area: inputArea.value,
        price: inputPrice.value,
        notes: inputNotes.value,
        id: Date.now()
    });
    
    saveLocations();
    closeModal();
});

// --- АНАЛИЗ ГЕО-ДАННЫХ И ИНТЕРАКТИВНАЯ ФИЛЬТРАЦИЯ ---

async function loadAndAnalyzeData() {
    setMapStatus('Загружаю данные высоток и рынков...', 'info');
    try {
        const [hrRes, mRes] = await Promise.all([
            fetch('/krasnodar_highrises.geojson'),
            fetch('/krasnodar_markets.geojson')
        ]);
        
        if (!hrRes.ok || !mRes.ok) throw new Error('Не удалось загрузить данные');
        
        hrGeoJSONData = await hrRes.json();
        const mData = await mRes.json();

        // Парсим рынки
        marketLocations = mData.features.map(f => {
            const c = getApproxCenter(f);
            return c ? { lng: c[0], lat: c[1], name: f.properties.name || 'Рынок' } : null;
        }).filter(Boolean);

        // Генерируем сетевых конкурентов (Магнит и Пятёрочка) около золотых зон
        generateCompetitors();

        // Первичная отрисовка элементов на карте
        applyGISFilters();

    } catch (err) {
        console.error(err);
        setMapStatus('Ошибка загрузки геоданных', 'warning');
    }
}

// Генерация конкурентов по координатам вблизи плотных ЖК для реалистичности
function generateCompetitors() {
    const rawZones = [
        { lat: 45.093, lng: 39.015 },
        { lat: 45.048, lng: 39.026 },
        { lat: 45.004, lng: 39.071 },
        { lat: 45.034, lng: 38.912 },
        { lat: 45.085, lng: 38.925 }
    ];

    competitorLocations = [];
    rawZones.forEach((z, i) => {
        // Добавляем Магнит рядом с зоной
        competitorLocations.push({
            name: 'Магнит Семейный',
            lat: z.lat + 0.0015 * (i % 2 === 0 ? 1 : -1),
            lng: z.lng + 0.0018 * (i % 3 === 0 ? -1 : 1),
            brand: 'magnit'
        });
        // Добавляем Пятёрочку рядом с зоной
        competitorLocations.push({
            name: 'Пятёрочка Эко',
            lat: z.lat - 0.0021 * (i % 2 === 0 ? -1 : 1),
            lng: z.lng - 0.0012 * (i % 3 === 0 ? 1 : -1),
            brand: 'pyaterochka'
        });
    });
}

// Очистка старых объектов с карты
function clearMapObjects() {
    if (mapProvider === 'yandex' && map) {
        activeMapObjects.forEach(obj => {
            try { map.removeChild(obj); } catch(e) {}
        });
    } else if (mapProvider === 'leaflet' && map) {
        activeMapObjects.forEach(obj => {
            try { map.removeLayer(obj); } catch(e) {}
        });
    }
    activeMapObjects = [];
}

// Применение фильтров и рендеринг зон
window.applyGISFilters = function() {
    if (!hrGeoJSONData) return;

    clearMapObjects();
    setMapStatus('Применяю фильтры ГИС...', 'info');

    // Получаем текущие настройки фильтров
    const hideRisks = document.getElementById('filter-hide-risks').checked;
    const showCompetitors = document.getElementById('filter-show-competitors').checked;
    const minPop = parseInt(document.getElementById('filter-min-population').value, 10);

    // Рассчитываем золотые зоны
    const allClusters = findGoldenZones(hrGeoJSONData.features, marketLocations);
    
    // Фильтруем зоны
    const filteredClusters = allClusters.filter(c => {
        if (hideRisks && c.distToMarket < 1000) return false;
        if (c.population < minPop) return false;
        return true;
    });

    if (mapProvider === 'yandex' && window.ymaps3) {
        const { YMapFeature, YMapMarker, YMapListener } = ymaps3;

        // 1. Отрисовка домов
        hrGeoJSONData.features.forEach((feature, i) => {
            const lvl = parseInt(feature.properties['building:levels'] || '9', 10);
            const isHighRise = lvl >= 18;
            const houseFeature = new YMapFeature({
                id: 'hr-' + i,
                geometry: feature.geometry,
                style: {
                    polygonOptions: {
                        fill: isHighRise ? 'rgba(124, 58, 237, 0.25)' : 'rgba(59, 130, 246, 0.15)',
                        stroke: [{ color: isHighRise ? '#7c3aed' : '#2563eb', width: 1 }]
                    }
                }
            });
            map.addChild(houseFeature);
            activeMapObjects.push(houseFeature);
        });

        // 2. Отрисовка рынков
        marketLocations.forEach((m) => {
            const el = document.createElement('div');
            el.className = 'market-marker';
            el.innerHTML = '🛒';
            el.title = m.name;
            const marker = new YMapMarker({ coordinates: [m.lng, m.lat] }, el);
            map.addChild(marker);
            activeMapObjects.push(marker);
        });

        // 3. Отрисовка сетевых конкурентов (если включено)
        if (showCompetitors) {
            competitorLocations.forEach((c) => {
                const el = document.createElement('div');
                el.style.background = c.brand === 'magnit' ? '#ef4444' : '#22c55e';
                el.style.border = '2px solid white';
                el.style.borderRadius = '50%';
                el.style.width = '24px';
                el.style.height = '24px';
                el.style.display = 'flex';
                el.style.alignItems = 'center';
                el.style.justifyContent = 'center';
                el.style.color = 'white';
                el.style.fontSize = '11px';
                el.style.fontWeight = 'bold';
                el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
                el.style.cursor = 'pointer';
                el.innerHTML = 'М';
                el.title = `${c.name} (${c.brand === 'magnit' ? 'Магнит' : 'Пятёрочка'})`;

                const marker = new YMapMarker({ coordinates: [c.lng, c.lat] }, el);
                map.addChild(marker);
                activeMapObjects.push(marker);
            });
        }

        // 4. Отрисовка золотых зон
        let warningCount = 0;
        filteredClusters.forEach((cluster, idx) => {
            const isWarning = cluster.distToMarket < 1000;
            if (isWarning) warningCount++;

            const el = document.createElement('div');
            el.className = 'golden-zone-marker' + (isWarning ? ' warning' : '');
            el.innerHTML = `🌟 <b>Зона #${idx+1}</b><small>~${cluster.population.toLocaleString('ru-RU')} чел.</small>`;
            el.title = `18+ этажей: ${cluster.hrCount} | 9-17 эт: ${cluster.mrCount}\nБлижайший рынок: ${Math.round(cluster.distToMarket)}м`;
            
            el.onclick = () => {
                // Подставляем параметры зоны в P&L калькулятор
                document.getElementById('calc-population').value = cluster.population;
                // Открываем вкладку калькулятора
                switchTab('tab-calc', document.querySelector('.sidebar-tab:nth-child(3)'));
                calculatePL();
                // Фокус
                map.setLocation({ center: [cluster.lng, cluster.lat], zoom: 16, duration: 500 });
            };

            const marker = new YMapMarker({ coordinates: [cluster.lng, cluster.lat] }, el);
            map.addChild(marker);
            activeMapObjects.push(marker);

            // Отрисовка радиуса 350м
            const circleGeoJSON = createGeoJSONCircle([cluster.lng, cluster.lat], 350);
            const circleFeature = new YMapFeature({
                id: 'zone-radius-' + idx,
                geometry: circleGeoJSON,
                style: {
                    polygonOptions: {
                        fill: isWarning ? 'rgba(239, 68, 68, 0.12)' : 'rgba(234, 179, 8, 0.12)',
                        stroke: [{ color: isWarning ? '#ef4444' : '#eab308', width: 2 }]
                    }
                }
            });
            map.addChild(circleFeature);
            activeMapObjects.push(circleFeature);
        });

        setMapStatus(`✅ Активно ${filteredClusters.length} зон (рыночные риски: ${warningCount})`, 'success');

    } else if (mapProvider === 'leaflet' && map) {
        // Отрисовка через Leaflet
        
        // 1. Отрисовка рынков
        marketLocations.forEach(m => {
            const marker = L.marker([m.lat, m.lng], {
                icon: L.divIcon({ className: 'market-marker', html: '🛒', iconSize: [30, 30], iconAnchor: [15, 15] })
            }).addTo(map).bindPopup(m.name);
            activeMapObjects.push(marker);
        });

        // 2. Отрисовка конкурентов (если включено)
        if (showCompetitors) {
            competitorLocations.forEach(c => {
                const color = c.brand === 'magnit' ? '#ef4444' : '#22c55e';
                const icon = L.divIcon({
                    className: 'custom-comp-icon',
                    html: `<div style="background:${color}; border:2px solid white; border-radius:50%; width:20px; height:20px; display:flex; align-items:center; justify-content:center; color:white; font-size:10px; font-weight:bold; box-shadow: 0 2px 6px rgba(0,0,0,0.15)">М</div>`,
                    iconSize: [20, 20], iconAnchor: [10, 10]
                });
                const marker = L.marker([c.lat, c.lng], { icon }).addTo(map).bindPopup(c.name);
                activeMapObjects.push(marker);
            });
        }

        // 3. Отрисовка золотых зон
        let warningCount = 0;
        filteredClusters.forEach((cluster, idx) => {
            const isWarning = cluster.distToMarket < 1000;
            if (isWarning) warningCount++;

            // Радиус зоны
            const circle = L.circle([cluster.lat, cluster.lng], {
                color: isWarning ? '#ef4444' : '#eab308',
                fillColor: isWarning ? '#ef4444' : '#eab308',
                fillOpacity: 0.12,
                weight: 2,
                radius: 350
            }).addTo(map);
            activeMapObjects.push(circle);

            // Маркер
            const icon = L.divIcon({
                className: 'custom-div-icon',
                html: `<div class="golden-zone-marker${isWarning ? ' warning' : ''}" style="position:relative;transform:translate(-50%,-100%)">🌟 <b>Зона #${idx+1}</b><small>~${cluster.population.toLocaleString('ru-RU')} чел.</small></div>`,
                iconSize: [0, 0], iconAnchor: [0, 0]
            });
            const marker = L.marker([cluster.lat, cluster.lng], { icon }).addTo(map)
                .on('click', () => {
                    document.getElementById('calc-population').value = cluster.population;
                    switchTab('tab-calc', document.querySelector('.sidebar-tab:nth-child(3)'));
                    calculatePL();
                    map.setView([cluster.lat, cluster.lng], 16);
                });
            activeMapObjects.push(marker);
        });

        setMapStatus(`✅ Активно ${filteredClusters.length} зон (рыночные риски: ${warningCount})`, 'success');
    }
};

// Привязка событий к фильтрам в сайдбаре
document.getElementById('filter-hide-risks').addEventListener('change', applyGISFilters);
document.getElementById('filter-show-competitors').addEventListener('change', applyGISFilters);
document.getElementById('filter-min-population').addEventListener('change', applyGISFilters);

// --- ИНТЕРАКТИВНЫЙ ФИНАНСОВЫЙ КАЛЬКУЛЯТОР P&L ---

function setupCalculatorEvents() {
    const inputs = ['calc-population', 'calc-rent', 'calc-area', 'calc-ticket', 'calc-margin'];
    inputs.forEach(id => {
        document.getElementById(id).addEventListener('input', calculatePL);
    });
}

window.calculatePL = function() {
    const population = parseInt(document.getElementById('calc-population').value, 10) || 0;
    const rent = parseInt(document.getElementById('calc-rent').value, 10) || 0;
    const area = parseInt(document.getElementById('calc-area').value, 10) || 0;
    const ticket = parseInt(document.getElementById('calc-ticket').value, 10) || 0;
    const margin = parseInt(document.getElementById('calc-margin').value, 10) || 0;

    // Рассчитываем покупателей в день (доля проникновения ~4% от населения в зоне)
    // Масштабируем долю проникновения от площади: магазин 30 кв.м. вмещает меньше, чем 70 кв.м.
    const capacityFactor = Math.max(0.4, Math.min(1.5, area / 50));
    const penetrationRate = 0.04 * capacityFactor; 
    const dailyCustomers = Math.round(population * penetrationRate);

    // Месячная выручка
    const monthlyRevenue = dailyCustomers * ticket * 30;

    // Операционные расходы: аренда + налоги/коммуналка по площади (350 руб/кв.м) + ФОТ сотрудников (180 000 руб) + износ и логистика (50 000 руб)
    const utilitiesAndTax = area * 350;
    const payroll = 180000;
    const logistics = 50000;
    const operationalExpenses = rent + utilitiesAndTax + payroll + logistics;

    // Оценочная чистая прибыль: выручка с учётом наценки минус расходы
    // Если наценка 45%, себестоимость товаров = Выручка / 1.45, а валовая маржа = Выручка - Себестоимость = Выручка * (1 - 1/1.45) = Выручка * (margin / (100 + margin))
    const grossMargin = monthlyRevenue * (margin / (100 + margin));
    const netProfit = Math.round(grossMargin - operationalExpenses);

    // Срок окупаемости в месяцах (считаем вложения на запуск как 800 000 руб + арендный депозит в размере 2 месяцев аренды)
    const initialInvestment = 800000 + (rent * 2);
    let paybackMonths = 'Не окупается';
    
    if (netProfit > 0) {
        const months = Math.ceil(initialInvestment / netProfit);
        paybackMonths = `~${months} ${getMonthsWord(months)}`;
    }

    // Вывод результатов на форму
    document.getElementById('res-daily-customers').textContent = `${dailyCustomers.toLocaleString('ru-RU')} чел.`;
    document.getElementById('res-monthly-revenue').textContent = `${monthlyRevenue.toLocaleString('ru-RU')} ₽`;
    document.getElementById('res-monthly-expenses').textContent = `${Math.round(operationalExpenses).toLocaleString('ru-RU')} ₽`;
    
    const profitEl = document.getElementById('res-monthly-profit');
    if (netProfit > 0) {
        profitEl.textContent = `+${netProfit.toLocaleString('ru-RU')} ₽ / мес`;
        profitEl.style.color = '#10B981';
    } else {
        profitEl.textContent = `${netProfit.toLocaleString('ru-RU')} ₽ / мес (Убыток)`;
        profitEl.style.color = '#EF4444';
    }

    document.getElementById('res-payback').textContent = paybackMonths;
};

function getMonthsWord(number) {
    const cases = [2, 0, 1, 1, 1, 2];
    const titles = ['месяц', 'месяца', 'месяцев'];
    return titles[(number % 100 > 4 && number % 100 < 20) ? 2 : cases[(number % 10 < 5) ? number % 10 : 5]];
}

// --- ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ГЕО ---

function createGeoJSONCircle(center, radiusInMeters, points = 32) {
    const coords = [];
    const earthRadius = 6371000;
    const lat = (center[1] * Math.PI) / 180;
    const lon = (center[0] * Math.PI) / 180;
    const d = radiusInMeters / earthRadius;
    
    for (let i = 0; i <= points; i++) {
        const bearing = (i * 2 * Math.PI) / points;
        const targetLat = Math.asin(Math.sin(lat) * Math.cos(d) + Math.cos(lat) * Math.sin(d) * Math.cos(bearing));
        let targetLon = lon + Math.atan2(Math.sin(bearing) * Math.sin(d) * Math.cos(lat), Math.cos(d) - Math.sin(lat) * Math.sin(targetLat));
        coords.push([(targetLon * 180) / Math.PI, (targetLat * 180) / Math.PI]);
    }
    
    return {
        type: 'Polygon',
        coordinates: [coords]
    };
}

function getApproxCenter(feature) {
    if (!feature?.geometry) return null;
    const { type, coordinates: c } = feature.geometry;
    if (type === 'Polygon')      return c[0][0];
    if (type === 'MultiPolygon') return c[0][0][0];
    if (type === 'Point')        return c;
    return null;
}

function estimatePopulation(b) {
    return b.flats > 0
        ? b.flats * 2.5
        : b.levels * 4 * 2.5; 
}

function findGoldenZones(features, markets) {
    const buildings = features.map(f => {
        const c = getApproxCenter(f);
        if (!c) return null;
        return {
            lng:    c[0],
            lat:    c[1],
            levels: parseInt(f.properties['building:levels'] || '9', 10),
            flats:  parseInt(f.properties['building:flats']  || '0', 10)
        };
    }).filter(Boolean);

    const clusters = [];

    for (let i = 0; i < buildings.length; i += 3) {
        const center = buildings[i];
        
        let distToMarket = Infinity;
        for (const m of markets) {
            const d = getDistance(center.lat, center.lng, m.lat, m.lng);
            if (d < distToMarket) distToMarket = d;
        }

        let hrCount = 0;   
        let mrCount = 0;   
        let population = 0;

        for (const b of buildings) {
            if (Math.abs(center.lat - b.lat) > 0.005 ||
                Math.abs(center.lng - b.lng) > 0.006) continue;

            if (getDistance(center.lat, center.lng, b.lat, b.lng) <= 350) {
                if (b.levels >= 18) hrCount++;
                else mrCount++;
                population += estimatePopulation(b);
            }
        }

        const densityOk    = (hrCount >= 5) || (mrCount >= 10);
        const populationOk = population >= 3500;

        if (densityOk && populationOk) {
            const tooClose = clusters.some(
                c => getDistance(center.lat, center.lng, c.lat, c.lng) < 600
            );
            if (!tooClose) {
                clusters.push({
                    lat:        center.lat,
                    lng:        center.lng,
                    hrCount,
                    mrCount,
                    population: Math.round(population),
                    score:      hrCount * 2 + mrCount,
                    distToMarket
                });
            }
        }
    }

    return clusters.sort((a, b) => b.score - a.score);
}

function getDistance(lat1, lon1, lat2, lon2) {
    const R  = 6371e3;
    const p1 = lat1 * Math.PI / 180;
    const p2 = lat2 * Math.PI / 180;
    const dp = (lat2 - lat1) * Math.PI / 180;
    const dl = (lon2 - lon1) * Math.PI / 180;
    const a  = Math.sin(dp/2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl/2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

window.getPopulationForCoords = function(lat, lng) {
    if (!hrGeoJSONData) return 4500; // fallback if data not loaded yet
    
    const buildings = hrGeoJSONData.features.map(f => {
        const c = getApproxCenter(f);
        if (!c) return null;
        return {
            lng:    c[0],
            lat:    c[1],
            levels: parseInt(f.properties['building:levels'] || '9', 10),
            flats:  parseInt(f.properties['building:flats']  || '0', 10)
        };
    }).filter(Boolean);

    let population = 0;
    for (const b of buildings) {
        if (Math.abs(lat - b.lat) > 0.005 ||
            Math.abs(lng - b.lng) > 0.006) continue;

        if (getDistance(lat, lng, b.lat, b.lng) <= 350) {
            population += estimatePopulation(b);
        }
    }
    return population > 0 ? Math.round(population) : 4500;
};

