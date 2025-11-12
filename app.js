// 🌸 Study Spot Finder
let map;
let userLocation = null;
let markers = [];

// DMV Area Study Spots
const sampleStudySpots = [
    // Washington DC Spots
	{
        id: 1,
        name: "Library of Congress",
        type: "library",
        lat: 38.8886,
        lng: -77.0047,
        address: "101 Independence Ave SE, Washington, DC",
        hours: "8:30 AM - 4:30 PM",
        rating: 4.8,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "quiet",
        description: "Magnificent reading rooms in one of the world's largest libraries"
    },
	{
    id: 2,
    name: "DUA DC Coffee",
    type: "cafe",
    lat: 38.9176,
    lng: -77.0318,
    address: "1438 U St NW, Washington, DC",
    hours: "7:00 AM - 7:00 PM",
    rating: 4.6,
    hasWifi: true,
    hasPower: true,
    noiseLevel: "moderate",
    description: "Modern coffee shop with Indonesian-inspired drinks and cozy study atmosphere"
	},
    {
        id: 3,
        name: "Martin Luther King Jr. Memorial Library",
        type: "library",
        lat: 38.8977,
        lng: -77.0230,
        address: "901 G St NW, Washington, DC",
        hours: "10:00 AM - 9:00 PM",
        rating: 4.4,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "quiet",
        description: "Modern central library with great study spaces and resources"
    },
    {
        id: 4,
        name: "Compass Coffee - Downtown",
        type: "cafe",
        lat: 38.9012,
        lng: -77.0425,
        address: "1401 K St NW, Washington, DC",
        hours: "6:00 AM - 8:00 PM",
        rating: 4.3,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "moderate",
        description: "Local coffee chain with excellent study atmosphere"
    },
    {
        id: 5,
        name: "Tryst Coffeehouse",
        type: "cafe",
        lat: 38.9212,
        lng: -77.0435,
        address: "2459 18th St NW, Washington, DC",
        hours: "7:00 AM - 12:00 AM",
        rating: 4.5,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "moderate",
        description: "Cozy Adams Morgan spot popular with students"
    },

    // Maryland Spots
    {
        id: 6,
        name: "University of Maryland - McKeldin Library",
        type: "library",
        lat: 38.9866,
        lng: -76.9446,
        address: "7649 Library Ln, College Park, MD",
        hours: "24/7 during semesters",
        rating: 4.6,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "quiet",
        description: "UMD's main library with extensive study spaces"
    },
    {
        id: 7,
        name: "Bethesda Library",
        type: "library",
        lat: 38.9847,
        lng: -77.0947,
        address: "7400 Arlington Rd, Bethesda, MD",
        hours: "10:00 AM - 9:00 PM",
        rating: 4.4,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "quiet",
        description: "Modern public library with great natural light"
    },
    {
        id: 8,
        name: "Silver Spring Library",
        type: "library",
        lat: 38.9908,
        lng: -77.0261,
        address: "900 Wayne Ave, Silver Spring, MD",
        hours: "10:00 AM - 9:00 PM",
        rating: 4.5,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "quiet",
        description: "New eco-friendly library with modern amenities"
    },

    // Virginia Spots
    {
        id: 9,
        name: "Arlington Central Library",
        type: "library",
        lat: 38.8894,
        lng: -77.1086,
        address: "1015 N Quincy St, Arlington, VA",
        hours: "10:00 AM - 9:00 PM",
        rating: 4.5,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "quiet",
        description: "Spacious library with dedicated study areas"
    },
    {
        id: 10,
        name: "George Mason University - Fenwick Library",
        type: "library",
        lat: 38.8315,
        lng: -77.3077,
        address: "4400 University Dr, Fairfax, VA",
        hours: "24/7 during exams",
        rating: 4.4,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "quiet",
        description: "University library with extensive resources"
    },
    {
        id: 11,
        name: "Northside Social - Clarendon",
        type: "cafe",
        lat: 38.8904,
        lng: -77.0943,
        address: "3211 Wilson Blvd, Arlington, VA",
        hours: "6:30 AM - 9:00 PM",
        rating: 4.6,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "moderate",
        description: "Popular spot with great coffee and workspace"
    },
    {
        id: 12,
        name: "Alexandria Library - Beatley Central",
        type: "library",
        lat: 38.8189,
        lng: -77.0592,
        address: "5005 Duke St, Alexandria, VA",
        hours: "10:00 AM - 9:00 PM",
        rating: 4.3,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "quiet",
        description: "Modern library with comfortable study areas"
    },
    {
        id: 13,
        name: "Swings Coffee - DC",
        type: "cafe",
        lat: 38.8996,
        lng: -77.0321,
        address: "1702 G St NW, Washington, DC",
        hours: "7:00 AM - 5:00 PM",
        rating: 4.4,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "moderate",
        description: "Local roaster with great study atmosphere"
    },
    {
        id: 14,
        name: "National Archives Research Room",
        type: "quiet_place",
        lat: 38.8929,
        lng: -77.0231,
        address: "701 Constitution Ave NW, Washington, DC",
        hours: "9:00 AM - 5:00 PM",
        rating: 4.7,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "very quiet",
        description: "Serene research environment with historical significance"
    },
    {
        id: 15,
        name: "Kogod Library - American University",
        type: "library",
        lat: 38.9372,
        lng: -77.0886,
        address: "4400 Massachusetts Ave NW, Washington, DC",
        hours: "8:00 AM - 2:00 AM",
        rating: 4.5,
        hasWifi: true,
        hasPower: true,
        noiseLevel: "quiet",
        description: "Modern university library with great facilities"
    }
];

function initApp() {
    initializeMap();
    setupEventListeners();
    loadSampleData();
}

function initializeMap() {
    // Initialize Leaflet map with OpenStreetMap (STABLE VERSION 1.9.4)
    map = L.map('map').setView([38.9072, -77.0369], 11);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
    }).addTo(map);

    // Hide loading status
    document.getElementById('status').style.display = 'none';
    
    // Try to get user's location
    getUserLocation();
}

function setupEventListeners() {
    document.getElementById('searchBtn').addEventListener('click', findStudySpots);
    
    document.getElementById('locationInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') findStudySpots();
    });
    
    // Add event listeners for filters
    document.getElementById('spotType').addEventListener('change', findStudySpots);
    document.getElementById('wifiFilter').addEventListener('change', findStudySpots);
    document.getElementById('powerFilter').addEventListener('change', findStudySpots);
    document.getElementById('minRating').addEventListener('change', findStudySpots);
}

function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                // Only center if user is in DMV area (rough bounds)
                if (isInDMVArea(userLocation.lat, userLocation.lng)) {
                    map.setView([userLocation.lat, userLocation.lng], 13);
                }
            },
            () => {
                console.log('Geolocation failed - using DC center');
            },
            { timeout: 10000 }
        );
    }
}

function isInDMVArea(lat, lng) {
    // Rough bounds for DMV area
    return lat >= 38.7 && lat <= 39.2 && lng >= -77.5 && lng <= -76.8;
}

function loadSampleData() {
    window.studySpotsData = sampleStudySpots;
    displayResults(sampleStudySpots);
}

function findStudySpots() {
    const locationInput = document.getElementById('locationInput').value.toLowerCase();
    const spotType = document.getElementById('spotType').value;
    
    let results = window.studySpotsData;
    
    // Filter by search input
    if (locationInput.trim()) {
        results = results.filter(spot => 
            spot.name.toLowerCase().includes(locationInput) ||
            spot.address.toLowerCase().includes(locationInput) ||
            spot.description.toLowerCase().includes(locationInput)
        );
    }
    
    // Filter by type
    if (spotType !== 'all') {
        results = results.filter(spot => spot.type === spotType);
    }
    
    // Apply other filters
    results = applyFilters(results);
    
    displayResults(results);
}

function applyFilters(results) {
    const minRating = parseFloat(document.getElementById('minRating').value);
    const wifiFilter = document.getElementById('wifiFilter').checked;
    const powerFilter = document.getElementById('powerFilter').checked;
    
    return results.filter(spot => {
        if (minRating > 0 && spot.rating < minRating) return false;
        if (wifiFilter && !spot.hasWifi) return false;
        if (powerFilter && !spot.hasPower) return false;
        return true;
    });
}

function displayResults(results) {
    const resultsDiv = document.getElementById('results');
    const resultsCount = document.getElementById('resultsCount');
    
    clearMarkers();
    
    if (results.length === 0) {
        resultsDiv.innerHTML = `
            <div class="welcome-message">
                <i class="fas fa-search"></i>
                <h4>No spots found 😢</h4>
                <p>Try adjusting your filters or search terms!</p>
            </div>
        `;
        resultsCount.textContent = '0 spots';
        return;
    }
    
    resultsCount.textContent = `${results.length} spot${results.length !== 1 ? 's' : ''}`;
    
    let html = '';
    results.forEach((spot, index) => {
        createMarker(spot, index);
        html += createResultCard(spot, index);
    });
    
    resultsDiv.innerHTML = html;
}

function createMarker(spot, index) {
    // Choose marker color based on type
    let markerColor;
    switch(spot.type) {
        case 'library': markerColor = '#a2d2ff'; break;
        case 'cafe': markerColor = '#ffafcc'; break;
        case 'quiet_place': markerColor = '#90e0ef'; break;
        default: markerColor = '#ff8fab';
    }
    
    // Create custom icon
    const customIcon = L.divIcon({
        html: `<div style="
            background: ${markerColor};
            width: 25px;
            height: 25px;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 12px;
        ">${index + 1}</div>`,
        className: 'custom-marker',
        iconSize: [25, 25],
        iconAnchor: [12, 12]
    });
    
    const marker = L.marker([spot.lat, spot.lng], { icon: customIcon })
        .addTo(map)
        .bindPopup(`
            <div style="min-width: 200px; font-family: 'Poppins', sans-serif;">
                <h4 style="color: #333; margin-bottom: 8px;">${spot.name}</h4>
                <p style="color: #666; margin-bottom: 8px; font-size: 14px;">${spot.address}</p>
                <div style="color: #ffb347; margin-bottom: 8px;">
                    <i class="fas fa-star"></i> ${spot.rating}/5
                </div>
                <p style="color: #777; font-size: 13px; margin-bottom: 8px;">${spot.description}</p>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <span style="background: #e9ecef; padding: 4px 8px; border-radius: 12px; font-size: 12px;">
                        ${spot.hasWifi ? '📶 WiFi' : '❌ No WiFi'}
                    </span>
                    <span style="background: #e9ecef; padding: 4px 8px; border-radius: 12px; font-size: 12px;">
                        ${spot.hasPower ? '🔌 Power' : '❌ No Power'}
                    </span>
                    <span style="background: #e9ecef; padding: 4px 8px; border-radius: 12px; font-size: 12px;">
                        ${spot.noiseLevel === 'quiet' ? '🤫 Quiet' : spot.noiseLevel === 'very quiet' ? '🔇 Very Quiet' : '🔈 Moderate'}
                    </span>
                </div>
            </div>
        `);
    
    markers.push(marker);
}

function createResultCard(spot, index) {
    const wifiIcon = spot.hasWifi ? '📶' : '❌';
    const powerIcon = spot.hasPower ? '🔌' : '❌';
    const noiseIcon = spot.noiseLevel === 'quiet' ? '🤫' : spot.noiseLevel === 'very quiet' ? '🔇' : '🔈';
    
    return `
        <div class="spot-card" onclick="focusOnSpot(${index})">
            <h4>${spot.name}</h4>
            <p class="spot-address">
                <i class="fas fa-map-marker-alt"></i> ${spot.address}
            </p>
            <div class="spot-features">
                <span class="feature-tag">${wifiIcon} WiFi</span>
                <span class="feature-tag">${powerIcon} Power</span>
                <span class="feature-tag">${noiseIcon} ${spot.noiseLevel}</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span class="spot-rating">
                    <i class="fas fa-star"></i> ${spot.rating}/5
                </span>
                <span class="spot-hours">
                    <i class="fas fa-clock"></i> ${spot.hours}
                </span>
            </div>
        </div>
    `;
}

function focusOnSpot(index) {
    const spot = window.studySpotsData[index];
    if (spot) {
        map.setView([spot.lat, spot.lng], 16);
        // Open the marker popup
        if (markers[index]) {
            markers[index].openPopup();
        }
    }
}

function clearMarkers() {
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', initApp);