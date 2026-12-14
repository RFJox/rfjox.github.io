// 1. Choose the location (Santa Fe, New Mexico)
var lat = 26.00706366;
var lon = -111.339335;

// 2. Create the map (13 is the starting zoom level)
var map = L.map('map').setView([lat, lon], 16);

// 3. Display the map using Esri street-map tiles
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 19,
    attribution: 'Tiles &copy; Esri'
}).addTo(map);

// 4. Add a marker and a popup
L.marker([lat, lon]).addTo(map)
    .bindPopup('<b>Oasis Hotel</b><br>Loreto, Baja California Sur, Mexico');
