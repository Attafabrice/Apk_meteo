// Configuration de l'API OpenWeatherMap
const API_KEY = 'fe6f06fb6c99cbc6730853977af5b1c4'; // Remplacez par votre clé API OpenWeatherMap
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
const FORECAST_API_URL = 'https://api.openweathermap.org/data/2.5/forecast';

// ============================================
// SYSTÈME DE NOTIFICATIONS
// ============================================

// Conteneur pour les notifications
const notificationContainer = document.getElementById('notificationContainer');

// Fonction pour afficher une notification
// type: 'success', 'error', 'info', 'warning'
// title: titre de la notification
// message: message de la notification
// duration: durée d'affichage en millisecondes (par défaut 5000ms = 5 secondes)
function showNotification(type, title, message, duration = 5000) {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Définir les icônes selon le type
    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️'
    };
    
    // Créer le contenu HTML de la notification
    notification.innerHTML = `
        <div class="notification-icon">${icons[type] || 'ℹ️'}</div>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close" aria-label="Fermer">×</button>
        <div class="notification-progress"></div>
    `;
    
    // Ajouter la notification au conteneur
    notificationContainer.appendChild(notification);
    
    // Fonction pour fermer la notification
    const closeNotification = () => {
        notification.classList.add('slide-out');
        // Attendre la fin de l'animation avant de supprimer l'élément
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    };
    
    // Ajouter l'événement de clic sur le bouton de fermeture
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', closeNotification);
    
    // Fermer automatiquement après la durée spécifiée
    if (duration > 0) {
        setTimeout(closeNotification, duration);
    }
    
    // Retourner la fonction de fermeture pour pouvoir fermer manuellement si besoin
    return closeNotification;
}

// Fonctions pratiques pour chaque type de notification
function showSuccessNotification(title, message, duration = 5000) {
    return showNotification('success', title, message, duration);
}

function showErrorNotification(title, message, duration = 5000) {
    return showNotification('error', title, message, duration);
}

function showInfoNotification(title, message, duration = 5000) {
    return showNotification('info', title, message, duration);
}

function showWarningNotification(title, message, duration = 5000) {
    return showNotification('warning', title, message, duration);
}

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

// Éléments d'affichage des prévisions
const forecastInfo = document.getElementById('forecastInfo');
const forecastDate = document.getElementById('forecastDate');
const forecastIcon = document.getElementById('forecastIcon');
const forecastTemp = document.getElementById('forecastTemp');
const forecastDescription = document.getElementById('forecastDescription');
const forecastTempMin = document.getElementById('forecastTempMin');
const forecastTempMax = document.getElementById('forecastTempMax');
const forecastHumidity = document.getElementById('forecastHumidity');
const forecastWind = document.getElementById('forecastWind');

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

        // Construction des URLs de l'API
        const weatherUrl = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&lang=fr`;
        const forecastUrl = `${FORECAST_API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&lang=fr`;

        // Appels parallèles aux APIs
        const [weatherResponse, forecastResponse] = await Promise.all([
            fetch(weatherUrl),
            fetch(forecastUrl)
        ]);

        // Vérification des réponses
        if (!weatherResponse.ok) {
            if (weatherResponse.status === 404) {
                throw new Error('Ville non trouvée. Vérifiez l\'orthographe du nom de la ville.');
            } else if (weatherResponse.status === 401) {
                throw new Error('Clé API invalide. Vérifiez votre clé API OpenWeatherMap.');
            } else {
                throw new Error(`Erreur ${weatherResponse.status}: ${weatherResponse.statusText}`);
            }
        }

        if (!forecastResponse.ok) {
            console.warn('Impossible de récupérer les prévisions, mais la météo actuelle sera affichée.');
        }

        // Récupération des données JSON
        const weatherData = await weatherResponse.json();
        const forecastData = forecastResponse.ok ? await forecastResponse.json() : null;

        // Affichage des données météo
        displayWeather(weatherData);
        
        // Affichage des prévisions si disponibles
        if (forecastData) {
            displayForecast(forecastData);
        } else {
            forecastInfo.style.display = 'none';
        }
        
        hideLoading();
        hideError();
        
        // Afficher une notification de succès
        showSuccessNotification(
            'Météo trouvée !', 
            `Les données météo pour ${weatherData.name} ont été chargées avec succès.`
        );

    } catch (error) {
        hideLoading();
        showError(error.message);
        forecastInfo.style.display = 'none';
        
        // Afficher une notification d'erreur
        showErrorNotification(
            'Erreur de recherche',
            error.message
        );
        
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

// Fonction pour formater la date
function formatDate(timestamp) {
    const date = new Date(timestamp * 1000);
    const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    const months = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    
    const dayName = days[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];
    
    return `${dayName} ${day} ${month}`;
}

// Fonction pour obtenir les prévisions du jour suivant
function getTomorrowForecast(forecastData) {
    // L'API retourne des prévisions toutes les 3 heures pour 5 jours
    // On cherche les prévisions pour demain (environ 24h plus tard)
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(12, 0, 0, 0); // Midi de demain
    
    // Trouver la prévision la plus proche de demain midi
    let closestForecast = null;
    let minDiff = Infinity;
    
    forecastData.list.forEach(item => {
        const forecastTime = new Date(item.dt * 1000);
        const diff = Math.abs(forecastTime - tomorrow);
        
        if (diff < minDiff) {
            minDiff = diff;
            closestForecast = item;
        }
    });
    
    // Si on n'a pas trouvé de prévision proche, prendre celle du lendemain le plus tôt possible
    if (!closestForecast) {
        const tomorrowStart = new Date(now);
        tomorrowStart.setDate(tomorrowStart.getDate() + 1);
        tomorrowStart.setHours(0, 0, 0, 0);
        
        forecastData.list.forEach(item => {
            const forecastTime = new Date(item.dt * 1000);
            if (forecastTime >= tomorrowStart && (!closestForecast || forecastTime < new Date(closestForecast.dt * 1000))) {
                closestForecast = item;
            }
        });
    }
    
    // Calculer min/max pour demain
    const tomorrowStart = new Date(now);
    tomorrowStart.setDate(tomorrowStart.getDate() + 1);
    tomorrowStart.setHours(0, 0, 0, 0);
    
    const tomorrowEnd = new Date(tomorrowStart);
    tomorrowEnd.setHours(23, 59, 59, 999);
    
    let minTemp = Infinity;
    let maxTemp = -Infinity;
    let avgHumidity = 0;
    let avgWindSpeed = 0;
    let count = 0;
    
    forecastData.list.forEach(item => {
        const forecastTime = new Date(item.dt * 1000);
        if (forecastTime >= tomorrowStart && forecastTime <= tomorrowEnd) {
            const temp = item.main.temp;
            if (temp < minTemp) minTemp = temp;
            if (temp > maxTemp) maxTemp = temp;
            avgHumidity += item.main.humidity;
            avgWindSpeed += item.wind.speed;
            count++;
        }
    });
    
    if (count > 0) {
        avgHumidity = Math.round(avgHumidity / count);
        avgWindSpeed = avgWindSpeed / count;
    }
    
    return {
        forecast: closestForecast,
        minTemp: minTemp !== Infinity ? minTemp : closestForecast?.main.temp_min,
        maxTemp: maxTemp !== -Infinity ? maxTemp : closestForecast?.main.temp_max,
        avgHumidity: avgHumidity || closestForecast?.main.humidity,
        avgWindSpeed: avgWindSpeed || closestForecast?.wind.speed
    };
}

// Fonction pour afficher les prévisions
function displayForecast(forecastData) {
    const tomorrowData = getTomorrowForecast(forecastData);
    
    if (!tomorrowData.forecast) {
        forecastInfo.style.display = 'none';
        return;
    }
    
    const forecast = tomorrowData.forecast;
    
    // Date
    forecastDate.textContent = formatDate(forecast.dt);
    
    // Icône météo
    const iconCode = forecast.weather[0].icon;
    forecastIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    forecastIcon.alt = forecast.weather[0].description;
    
    // Température principale (température de la prévision la plus proche de midi)
    forecastTemp.textContent = formatTemperature(forecast.main.temp);
    
    // Description
    forecastDescription.textContent = forecast.weather[0].description;
    
    // Températures min/max
    forecastTempMin.textContent = `${formatTemperature(tomorrowData.minTemp)}°C`;
    forecastTempMax.textContent = `${formatTemperature(tomorrowData.maxTemp)}°C`;
    
    // Humidité moyenne
    forecastHumidity.textContent = `${tomorrowData.avgHumidity}%`;
    
    // Vent moyen
    forecastWind.textContent = `${formatWindSpeed(tomorrowData.avgWindSpeed)} km/h`;
    
    // Afficher la section des prévisions
    forecastInfo.style.display = 'block';
}

// Fonction pour rechercher la météo
function searchWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        showError('Veuillez entrer le nom d\'une ville.');
        showWarningNotification('Champ vide', 'Veuillez entrer le nom d\'une ville avant de rechercher.');
        return;
    }

    // Afficher une notification d'information pendant le chargement
    showInfoNotification('Recherche en cours', `Recherche de la météo pour ${city}...`, 2000);
    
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
        showWarningNotification(
            'Configuration requise',
            'Veuillez configurer votre clé API OpenWeatherMap dans le fichier script.js pour utiliser l\'application.'
        );
        console.warn('Clé API non configurée. Veuillez obtenir une clé gratuite sur https://openweathermap.org/api');
    } else {
        // Afficher une notification de bienvenue si la clé API est configurée
        showInfoNotification(
            'Application prête',
            'Entrez le nom d\'une ville pour commencer à consulter la météo.',
            4000
        );
    }
}

// Initialisation au chargement de la page
init();

