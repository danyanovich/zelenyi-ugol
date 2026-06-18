import fs from 'fs';

const raw = JSON.parse(fs.readFileSync('krasnodar_markets.geojson', 'utf8'));
const foodMarkets = raw.features.filter(f => {
    const p = f.properties;
    if (p.amenity !== 'marketplace') return false;
    
    const name = (p.name || '').toLowerCase();
    const desc = (p.description || '').toLowerCase();
    
    // Исключаем не-продуктовые
    const exclude = ['стройматериал', 'кровля', 'одежда', 'вещевой', 'запчаст', 'авто', 'книжный', 'аниме', 'банка', 'вгтрк', 'мебель'];
    if (exclude.some(word => name.includes(word) || desc.includes(word))) return false;
    
    return true;
});

console.log('Рынков после очистки:', foodMarkets.length);
fs.writeFileSync('krasnodar_markets.geojson', JSON.stringify({ type: 'FeatureCollection', features: foodMarkets }));
