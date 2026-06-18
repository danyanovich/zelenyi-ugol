import fs from 'fs';

async function fetchOverpass(query) {
    const response = await fetch('https://overpass.kumi.systems/api/interpreter', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json',
            'User-Agent': 'LocationScout/1.0 (danyanovich@example.com)'
        },
        body: 'data=' + encodeURIComponent(query)
    });
    if (!response.ok) {
        const text = await response.text();
        throw new Error("Overpass API failed with status " + response.status + ": " + text.substring(0, 500));
    }
    return response.json();
}

function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // metres
    const p1 = lat1 * Math.PI/180;
    const p2 = lat2 * Math.PI/180;
    const dp = (lat2-lat1) * Math.PI/180;
    const dl = (lon2-lon1) * Math.PI/180;

    const a = Math.sin(dp/2) * Math.sin(dp/2) +
            Math.cos(p1) * Math.cos(p2) *
            Math.sin(dl/2) * Math.sin(dl/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c; 
}

async function run() {
    console.log('Fetching markets...');
    const marketsQuery = '[out:json][timeout:25];(node["shop"="market"](44.95,38.85,45.15,39.20);way["shop"="market"](44.95,38.85,45.15,39.20);node["amenity"="marketplace"](44.95,38.85,45.15,39.20);way["amenity"="marketplace"](44.95,38.85,45.15,39.20););out center;';
    const marketsData = await fetchOverpass(marketsQuery);
    const markets = marketsData.elements.map(e => ({
        lat: e.lat || e.center.lat,
        lon: e.lon || e.center.lon,
        name: e.tags?.name || 'Рынок'
    }));
    console.log("Found " + markets.length + " markets.");

    console.log('Fetching residential buildings (>= 9 floors)...');
    const buildingsQuery = '[out:json][timeout:90];(way["building"]["building:levels"](44.95,38.85,45.15,39.20);relation["building"]["building:levels"](44.95,38.85,45.15,39.20););out center;';
    const buildingsData = await fetchOverpass(buildingsQuery);
    
    let midRises = [];
    let highRises = [];
    
    for (const b of buildingsData.elements) {
        const levelsStr = b.tags && b.tags['building:levels'];
        if (!levelsStr) continue;
        const levels = parseInt(levelsStr, 10);
        if (isNaN(levels)) continue;
        
        const lat = b.center?.lat || b.lat;
        const lon = b.center?.lon || b.lon;
        if (!lat || !lon) continue;

        if (levels >= 18) {
            highRises.push({ lat, lon, levels });
        } else if (levels >= 9) {
            midRises.push({ lat, lon, levels });
        }
    }
    
    console.log("Found " + highRises.length + " high-rises (18+) and " + midRises.length + " mid-rises (9-17).");

    const clusters = [];
    const candidates = [...highRises, ...midRises];
    
    console.log('Finding clusters...');
    for (let i = 0; i < candidates.length; i+=5) { // step by 5
        const center = candidates[i];
        
        let hrCount = 0;
        let mrCount = 0;
        
        for (const hr of highRises) {
            if (getDistance(center.lat, center.lon, hr.lat, hr.lon) <= 350) hrCount++;
        }
        for (const mr of midRises) {
            if (getDistance(center.lat, center.lon, mr.lat, mr.lon) <= 350) mrCount++;
        }
        
        if (hrCount >= 5 || mrCount >= 10) {
            let nearMarket = false;
            for (const m of markets) {
                if (getDistance(center.lat, center.lon, m.lat, m.lon) <= 1000) {
                    nearMarket = true;
                    break;
                }
            }
            
            if (!nearMarket) {
                const tooClose = clusters.some(c => getDistance(center.lat, center.lon, c.lat, c.lon) < 500);
                if (!tooClose) {
                    clusters.push({
                        lat: center.lat,
                        lon: center.lon,
                        hrCount,
                        mrCount,
                        score: hrCount * 2 + mrCount
                    });
                }
            }
        }
    }
    
    clusters.sort((a, b) => b.score - a.score);
    const topClusters = clusters.slice(0, 15);
    
    console.log("Found " + topClusters.length + " valid gold spots.");
    
    fs.writeFileSync('gold_spots.json', JSON.stringify(topClusters, null, 2));
    console.log('Saved to gold_spots.json');
}

run().catch(console.error);
