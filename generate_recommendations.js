import fs from 'fs';

console.log('Чтение данных...');
const data = JSON.parse(fs.readFileSync('krasnodar_highrises.geojson', 'utf8'));
const marketsData = JSON.parse(fs.readFileSync('krasnodar_markets.geojson', 'utf8'));

function getApproxCenter(feature) {
    if (!feature?.geometry) return null;
    const { type, coordinates: c } = feature.geometry;
    if (type === 'Polygon')      return c[0][0];
    if (type === 'MultiPolygon') return c[0][0][0];
    if (type === 'Point')        return c;
    return null;
}

function estimatePopulation(b) {
    return b.flats > 0 ? b.flats * 2.5 : b.levels * 4 * 2.5;
}

function getDistance(lat1, lon1, lat2, lon2) {
    const R  = 6371e3;
    const p1 = lat1 * Math.PI / 180, p2 = lat2 * Math.PI / 180;
    const dp = (lat2 - lat1) * Math.PI / 180, dl = (lon2 - lon1) * Math.PI / 180;
    const a  = Math.sin(dp/2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl/2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Парсим рынки
const markets = marketsData.features.map(f => {
    const c = getApproxCenter(f);
    return c ? { lng: c[0], lat: c[1], name: f.properties.name || 'Рынок' } : null;
}).filter(Boolean);

// Парсим здания
const buildings = data.features.map(f => {
    const c = getApproxCenter(f);
    if (!c) return null;
    return {
        lng:    c[0],
        lat:    c[1],
        levels: parseInt(f.properties['building:levels'] || '9', 10),
        flats:  parseInt(f.properties['building:flats']  || '0', 10),
        street: f.properties['addr:street']      || '',
        house:  f.properties['addr:housenumber'] || ''
    };
}).filter(Boolean);

console.log('Поиск зон по чек-листу (включая фильтр рынков)...');

// Алгоритм — строго по чек-листу
const clusters = [];

for (let i = 0; i < buildings.length; i += 3) {
    const center = buildings[i];
    
    // 1. Проверка на рынки (1 км) - ТЕПЕРЬ НЕ УДАЛЯЕМ, А ПОМЕЧАЕМ
    let distToMarket = Infinity;
    let closestMarketName = '';
    for (const m of markets) {
        const d = getDistance(center.lat, center.lng, m.lat, m.lng);
        if (d < distToMarket) {
            distToMarket = d;
            closestMarketName = m.name;
        }
    }

    let hrCount = 0;    // 18+ этажей (высотки)
    let mrCount = 0;    // 9-17 этажей (панельки)
    let population = 0;
    let nearBuildings = [];

    for (const b of buildings) {
        if (Math.abs(center.lat - b.lat) > 0.005 ||
            Math.abs(center.lng - b.lng) > 0.006) continue;

        if (getDistance(center.lat, center.lng, b.lat, b.lng) <= 350) {
            if (b.levels >= 18) hrCount++;
            else mrCount++;
            population += estimatePopulation(b);
            nearBuildings.push(b);
        }
    }

    const densityOk    = (hrCount >= 5) || (mrCount >= 10);
    const populationOk = population >= 3500;

    if (densityOk && populationOk) {
        const tooClose = clusters.some(c => getDistance(center.lat, center.lng, c.lat, c.lng) < 600);
        if (!tooClose) {
            // Главные улицы
            const streetCounts = {};
            nearBuildings.forEach(b => {
                if (b.street) streetCounts[b.street] = (streetCounts[b.street] || 0) + 1;
            });
            const mainStreets = Object.keys(streetCounts).sort((a,b) => streetCounts[b] - streetCounts[a]);

            // Лучшие дома
            const topBuildings = nearBuildings
                .filter(b => b.street && b.house)
                .sort((a,b) => b.levels - a.levels)
                .slice(0, 10);

            clusters.push({
                lat:        center.lat,
                lng:        center.lng,
                hrCount,
                mrCount,
                population: Math.round(population),
                score:      hrCount * 2 + mrCount,
                mainStreets,
                buildings:  topBuildings,
                distToMarket: Math.round(distToMarket),
                closestMarketName,
                isWarning: distToMarket < 1000
            });
        }
    }
}

clusters.sort((a, b) => {
    if (a.isWarning !== b.isWarning) return a.isWarning ? 1 : -1; // Сначала чистые
    return b.score - a.score;
});
console.log('Найдено зон:', clusters.length);

// HTML-страница (сокращенные стили для краткости)
const styles = `
    * { box-sizing: border-box; }
    body { margin: 0; padding: 40px 20px; background: #f3f4f6; font-family: 'Inter', sans-serif; color: #1f2937; }
    .container { max-width: 960px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 32px; }
    .page-header h1 { margin: 0 0 6px; font-size: 2rem; font-weight: 700; }
    .back-link { background: white; border: 1px solid #e5e7eb; padding: 8px 16px; border-radius: 8px; text-decoration: none; color: #374151; font-weight: 500; }
    .summary-bar { display: flex; gap: 16px; margin-bottom: 28px; }
    .summary-item { flex: 1; background: white; border-radius: 10px; padding: 16px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
    .card { background: white; border-radius: 14px; padding: 24px; margin-bottom: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    .card.warning { border: 2px solid #ef4444; background: #fff5f5; }
    .zone-badge { display: inline-block; background: #fef9c3; color: #92400e; padding: 3px 10px; border-radius: 20px; font-size: 0.8rem; font-weight: 600; margin-bottom: 8px; }
    .zone-badge.warning { background: #fecaca; color: #991b1b; }
    .card-title { font-size: 1.15rem; font-weight: 700; margin: 0 0 12px; }
    .stats-row { display: flex; flex-wrap: wrap; gap: 12px; }
    .stat { display: flex; align-items: center; gap: 6px; background: #f9fafb; border: 1px solid #e5e7eb; padding: 7px 12px; border-radius: 8px; font-size: 0.88rem; }
    .address-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 10px; margin: 15px 0; }
    .address-card { border: 1px solid #e5e7eb; border-radius: 8px; padding: 11px 14px; font-size: 0.9rem; background: white; }
    .checklist-block { background: #fafafa; border: 1px solid #e5e7eb; border-radius: 10px; padding: 16px; }
    .check-row { display: flex; align-items: center; gap: 8px; margin-bottom: 5px; font-size: 0.88rem; }
    .check-row.ok::before { content: '✅'; }
    .check-row.warn::before { content: '⚠️'; }
    .sun-tip { background: #fff7ed; border-left: 3px solid #f97316; padding: 10px 14px; margin-top: 12px; font-size: 0.88rem; }
`;

let html = '<!DOCTYPE html>\n<html lang="ru">\n<head>\n' +
'<meta charset="UTF-8">\n' +
'<title>Аналитика Золотых Зон</title>\n' +
'<style>' + styles + '</style>\n' +
'</head>\n<body>\n<div class="container">\n' +
'<div class="page-header">\n' +
'  <div><h1>🗺️ Золотые Зоны Краснодара</h1><p>Автоматическая проверка на плотность и рынки</p></div>\n' +
'  <a href="index.html" class="back-link">← Карта</a>\n' +
'</div>\n\n' +
'<div class="summary-bar">\n' +
'  <div class="summary-item">Всего зон: ' + clusters.length + '</div>\n' +
'  <div class="summary-item">Без рынков рядом: ' + clusters.filter(c => !c.isWarning).length + '</div>\n' +
'<div class="summary-item" style="color: #dc2626;">С риском (рынок &lt; 1км): ' + clusters.filter(c => c.isWarning).length + '</div>\n' +
'</div>\n';

clusters.forEach((c, idx) => {
    html += '<div class="card' + (c.isWarning ? ' warning' : '') + '">\n' +
'  <span class="zone-badge' + (c.isWarning ? ' warning' : '') + '">Зона #' + (idx+1) + (c.isWarning ? ' (Риск рынка)' : ' (Идеально)') + '</span>\n' +
'  <h2 class="card-title">' + c.mainStreets.slice(0, 2).join(' / ') + '</h2>\n' +
'  <div class="stats-row">\n' +
'    <div class="stat">👥 ~' + c.population.toLocaleString('ru-RU') + ' чел.</div>\n' +
'    <div class="stat">🏗️ Высоток: ' + c.hrCount + ' | Панелек: ' + c.mrCount + '</div>\n' +
'    <div class="stat"' + (c.isWarning ? ' style="background:#fee2e2; border-color:#fca5a5;"' : '') + '>🥕 До рынка: ' + c.distToMarket + 'м (' + c.closestMarketName + ')</div>\n' +
'  </div>\n' +
'  <div class="address-grid">\n';

    c.buildings.forEach(b => {
        html += '<div class="address-card"><strong>' + b.street + ', ' + b.house + '</strong><br>' + b.levels + ' эт.</div>';
    });

    html += '</div>\n' +
'  <div class="checklist-block">\n' +
'    <div class="check-row ' + (c.isWarning ? 'warn' : 'ok') + '">Рынок дальше 1 км (' + c.distToMarket + 'м)</div>\n' +
'    <div class="check-row ok">Население >= 3500 чел.</div>\n' +
'  </div>\n' +
'</div>';
});

html += '</div></body></html>';

fs.writeFileSync('recommendations.html', html, 'utf8');
console.log('✅ Аналитика обновлена');
