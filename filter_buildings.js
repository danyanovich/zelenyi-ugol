import fs from 'fs';

console.log('Reading 112MB GeoJSON...');
const data = JSON.parse(fs.readFileSync('krasnodar_buildings.geojson', 'utf8'));

console.log(`Original feature count: ${data.features.length}`);

// We only want high-rise residential or large buildings
const filteredFeatures = data.features.filter(f => {
    if (!f.properties || !f.properties['building:levels']) return false;
    const levels = parseInt(f.properties['building:levels'], 10);
    return levels >= 9;
});

const filteredGeojson = {
    type: 'FeatureCollection',
    features: filteredFeatures
};

console.log(`Filtered feature count (>= 9 levels): ${filteredFeatures.length}`);

fs.writeFileSync('krasnodar_highrises.geojson', JSON.stringify(filteredGeojson));
console.log('Saved to krasnodar_highrises.geojson');
