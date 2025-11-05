// Configuration de l'API OpenWeatherMap
const API_KEY = 'fe6f06fb6c99cbc6730853977af5b1c4'; // Remplacez par votre clé API OpenWeatherMap
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Éléments DOM
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const weatherInfo = document.getElementById('weatherInfo');
const loading = document.getElementById('loading');

// Éléments d'affichage météo
const cityName = document.getElementById('cityName');
const country = document.getElementById('country');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');

// Fonction pour afficher un message d'erreur
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    weatherInfo.style.display = 'none';
    loading.style.display = 'none';
}

// Fonction pour masquer le message d'erreur
function hideError() {
    errorMessage.style.display = 'none';
}

// Fonction pour afficher le chargement
function showLoading() {
    loading.style.display = 'block';
    weatherInfo.style.display = 'none';
    hideError();
}

// Fonction pour masquer le chargement
function hideLoading() {
    loading.style.display = 'none';
}

// Fonction pour formater la température
function formatTemperature(kelvin) {
    return Math.round(kelvin - 273.15);
}

// Fonction pour formater la vitesse du vent
function formatWindSpeed(mps) {
    return Math.round(mps * 3.6); // Conversion de m/s en km/h
}

// Fonction pour obtenir les données météo
async function getWeatherData(city) {
    try {
        // Vérification de la clé API
        if (API_KEY === 'YOUR_API_KEY_HERE') {
            throw new Error('Veuillez configurer votre clé API OpenWeatherMap dans le fichier script.js');
        }

        showLoading();
        searchBtn.disabled = true;

        // Construction de l'URL de l'API
        const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&lang=fr`;

        // Appel à l'API
        const response = await fetch(url);

        // Vérification de la réponse
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Ville non trouvée. Vérifiez l\'orthographe du nom de la ville.');
            } else if (response.status === 401) {
                throw new Error('Clé API invalide. Vérifiez votre clé API OpenWeatherMap.');
            } else {
                throw new Error(`Erreur ${response.status}: ${response.statusText}`);
            }
        }

        // Récupération des données JSON
        const data = await response.json();

        // Affichage des données météo
        displayWeather(data);
        hideLoading();
        hideError();

    } catch (error) {
        hideLoading();
        showError(error.message);
        console.error('Erreur lors de la récupération des données météo:', error);
    } finally {
        searchBtn.disabled = false;
    }
}

// Fonction pour afficher les données météo
function displayWeather(data) {
    // Informations de base
    cityName.textContent = data.name;
    country.textContent = data.sys.country;

    // Icône météo
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;

    // Température
    temperature.textContent = formatTemperature(data.main.temp);

    // Description
    description.textContent = data.weather[0].description;

    // Détails supplémentaires
    feelsLike.textContent = `${formatTemperature(data.main.feels_like)}°C`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${formatWindSpeed(data.wind.speed)} km/h`;
    pressure.textContent = `${data.main.pressure} hPa`;

    // Afficher la section météo
    weatherInfo.style.display = 'block';
}

// Fonction pour rechercher la météo
function searchWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        showError('Veuillez entrer le nom d\'une ville.');
        return;
    }

    getWeatherData(city);
}

// Événement de recherche au clic sur le bouton
searchBtn.addEventListener('click', searchWeather);

// Événement de recherche avec la touche Entrée
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

// Fonction d'initialisation (optionnel : charger la météo par défaut)
function init() {
    // Vérification de la clé API au chargement
    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('⚠️ Veuillez configurer votre clé API OpenWeatherMap dans le fichier script.js (ligne 2)');
        console.warn('Clé API non configurée. Veuillez obtenir une clé gratuite sur https://openweathermap.org/api');
    }
}

// Initialisation au chargement de la page
init();

