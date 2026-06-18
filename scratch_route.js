import fs from 'fs';

const hrData = JSON.parse(fs.readFileSync('krasnodar_highrises.geojson', 'utf8'));
const mData = JSON.parse(fs.readFileSync('krasnodar_markets.geojson', 'utf8'));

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

const markets = mData.features.map(f => {
    const c = getApproxCenter(f);
    return c ? { lng: c[0], lat: c[1] } : null;
}).filter(Boolean);

const buildings = hrData.features.map(f => {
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
    let nearBuildings = [];

    for (const b of buildings) {
        if (Math.abs(center.lat - b.lat) > 0.005 || Math.abs(center.lng - b.lng) > 0.006) continue;
        if (getDistance(center.lat, center.lng, b.lat, b.lng) <= 350) {
            if (b.levels >= 18) hrCount++;
            else mrCount++;
            population += estimatePopulation(b);
            if (b.street && b.house) nearBuildings.push(b);
        }
    }

    if ((hrCount >= 5 || mrCount >= 10) && population >= 3500) {
        const tooClose = clusters.some(c => getDistance(center.lat, center.lng, c.lat, c.lng) < 600);
        if (!tooClose) {
            const streetCounts = {};
            nearBuildings.forEach(b => streetCounts[b.street] = (streetCounts[b.street] || 0) + 1);
            const mainStreets = Object.keys(streetCounts).sort((a,b) => streetCounts[b] - streetCounts[a]);
            
            clusters.push({
                lat: center.lat,
                lng: center.lng,
                score: hrCount * 2 + mrCount,
                population: Math.round(population),
                streets: mainStreets.slice(0, 2).join(' / '),
                isWarning: distToMarket < 1000
            });
        }
    }
}

// Берем только топовые без риска (isWarning === false) с населением > 5000 (самые жирные)
const bestZones = clusters.filter(c => !c.isWarning && c.population >= 4000).sort((a, b) => b.score - a.score).slice(0, 10);

// Оптовый рынок на Уральской (Гарант/Привоз) - примерные координаты
const START_POINT = { lat: 45.035, lng: 39.120, name: "Оптовый рынок на Уральской" };

// Строим маршрут жадным алгоритмом (Nearest Neighbor)
let route = [];
let currentPoint = START_POINT;
let remaining = [...bestZones];

while (remaining.length > 0) {
    let nearestIdx = 0;
    let minD = Infinity;
    for (let i = 0; i < remaining.length; i++) {
        const d = getDistance(currentPoint.lat, currentPoint.lng, remaining[i].lat, remaining[i].lng);
        if (d < minD) {
            minD = d;
            nearestIdx = i;
        }
    }
    const next = remaining.splice(nearestIdx, 1)[0];
    next.distanceFromPrev = Math.round(minD);
    route.push(next);
    currentPoint = next;
}

console.log(JSON.stringify(route, null, 2));
