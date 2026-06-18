import fs from 'fs';

const API_KEY = 'f447004f-707d-43e0-b714-4657d895830c';

async function fetch2GIS(query) {
    const url = "https://catalog.api.2gis.ru/3.0/items?q=" + encodeURIComponent(query) + "&location=38.9753,45.0355&radius=15000&fields=items.point&key=" + API_KEY;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("2GIS API failed: " + response.status);
    }
    return response.json();
}

async function run() {
    try {
        console.log('Fetching "овощи фрукты"...');
        const vegData = await fetch2GIS('овощи фрукты');
        console.log("Found " + (vegData.result ? vegData.result.items.length : 0) + " items for vegetables.");

        console.log('Fetching "рынок"...');
        const marketData = await fetch2GIS('рынок');
        console.log("Found " + (marketData.result ? marketData.result.items.length : 0) + " items for markets.");

        console.log('Fetching "Жилой комплекс"...');
        const jkData = await fetch2GIS('Жилой комплекс');
        console.log("Found " + (jkData.result ? jkData.result.items.length : 0) + " items for ЖК.");

    } catch (e) {
        console.error(e);
    }
}

run();
