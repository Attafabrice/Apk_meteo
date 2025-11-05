# 🌤️ Application Météo

Une application météo simple et élégante qui affiche les conditions météorologiques pour n'importe quelle ville du monde.

## ✨ Fonctionnalités

- 🔍 Recherche de météo par nom de ville
- 🌡️ Affichage de la température actuelle
- 📝 Description des conditions météorologiques
- 🎨 Icône météo visuelle
- 📊 Détails supplémentaires (ressenti, humidité, vent, pression)
- 📱 Design adaptatif (responsive)
- ⚠️ Gestion d'erreurs complète
- 🎯 Interface utilisateur moderne et intuitive

## 🚀 Installation

1. **Obtenez une clé API gratuite sur OpenWeatherMap**
   - Visitez [https://openweathermap.org/api](https://openweathermap.org/api)
   - Créez un compte gratuit
   - Générez votre clé API

2. **Configurez votre clé API**
   - Ouvrez le fichier `script.js`
   - Remplacez `YOUR_API_KEY_HERE` (ligne 2) par votre clé API :
   ```javascript
   const API_KEY = 'votre_cle_api_ici';
   ```

3. **Ouvrez l'application**
   - Ouvrez le fichier `index.html` dans votre navigateur
   - Ou utilisez un serveur local (Live Server, etc.)

## 📖 Utilisation

1. Entrez le nom d'une ville dans le champ de recherche
2. Cliquez sur "Rechercher" ou appuyez sur Entrée
3. Consultez les informations météorologiques affichées

## 🛠️ Technologies utilisées

- **HTML5** - Structure de la page
- **CSS3** - Styles et design adaptatif
- **JavaScript (ES6+)** - Logique de l'application
- **OpenWeatherMap API** - Données météorologiques

## 🎨 Fonctionnalités techniques

- Requêtes API asynchrones avec `fetch()`
- Gestion des erreurs (ville non trouvée, clé API invalide, etc.)
- Parsing et affichage de données JSON
- Design responsive avec media queries
- Animations CSS pour une meilleure expérience utilisateur

## 📝 Notes

- La clé API gratuite d'OpenWeatherMap permet jusqu'à 60 appels par minute
- Les températures sont affichées en degrés Celsius
- La vitesse du vent est convertie en km/h
- L'application fonctionne en français

## 🔧 Personnalisation

Vous pouvez personnaliser l'application en modifiant :
- Les couleurs dans `style.css`
- Les unités de mesure dans `script.js`
- Les informations affichées dans `displayWeather()`

## 📄 Licence

Ce projet est libre d'utilisation pour l'apprentissage.

