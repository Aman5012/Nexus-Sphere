// Global variable declarations for DOM elements and state
let digitalClockElement; 
let analogClock; 
let draggableClockGroup;
let currentOffset; // Stores the timezone offset for real-time updates

// Background Image elements (declared globally, assigned in window.onload)
let backgroundImageInput;
let setBackgroundImageBtn;
let removeBackgroundImageBtn;
let tempImageDataUrl = null; // Temporary storage for image data before setting as wallpaper

// List of countries with timezones (extensive list for dropdown)
const countries = [
    { name: 'Afghanistan', timezone: 'Asia/Kabul' }, { name: 'Albania', timezone: 'Europe/Tirane' },
    { name: 'Algeria', timezone: 'Africa/Algiers' }, { name: 'Andorra', timezone: 'Europe/Andorra' },
    { name: 'Angola', timezone: 'Africa/Luanda' }, { name: 'Antigua and Barbuda', timezone: 'America/Antigua' },
    { name: 'Argentina', timezone: 'America/Argentina/Buenos_Aires' }, { name: 'Armenia', timezone: 'Asia/Yerevan' },
    { name: 'Australia', timezone: 'Australia/Sydney' }, { name: 'Austria', timezone: 'Europe/Vienna' },
    { name: 'Azerbaijan', timezone: 'Asia/Baku' }, { name: 'Bahamas', timezone: 'America/Nassau' },
    { name: 'Bahrain', timezone: 'Asia/Bahrain' }, { name: 'Bangladesh', timezone: 'Asia/Dhaka' },
    { name: 'Barbados', timezone: 'America/Barbados' }, { name: 'Belarus', timezone: 'Europe/Minsk' },
    { name: 'Belgium', timezone: 'Europe/Brussels' }, { name: 'Belize', timezone: 'America/Belize' },
    { name: 'Benin', timezone: 'Africa/Porto-Novo' }, { name: 'Bhutan', timezone: 'Asia/Thimphu' },
    { name: 'Bolivia', timezone: 'America/La_Paz' }, { name: 'Bosnia and Herzegovina', timezone: 'Europe/Sarajevo' },
    { name: 'Botswana', timezone: 'Africa/Gaborone' }, { name: 'Brazil', timezone: 'America/Sao_Paulo' },
    { name: 'Brunei', timezone: 'Asia/Brunei' }, { name: 'Bulgaria', timezone: 'Europe/Sofia' },
    { name: 'Burkina Faso', timezone: 'Africa/Ouagadougou' }, { name: 'Burundi', timezone: 'Africa/Bujumbura' },
    { name: 'Cabo Verde', timezone: 'Atlantic/Cape_Verde' }, { name: 'Cambodia', timezone: 'Asia/Phnom_Penh' },
    { name: 'Cameroon', timezone: 'Africa/Douala' }, { name: 'Canada', timezone: 'America/Toronto' },
    { name: 'Central African Republic', timezone: 'Africa/Bangui' }, { name: 'Chad', timezone: 'Africa/Ndjamena' },
    { name: 'Chile', timezone: 'America/Santiago' }, { name: 'China', timezone: 'Asia/Shanghai' },
    { name: 'Colombia', timezone: 'America/Bogota' }, { name: 'Comoros', timezone: 'Indian/Comoro' },
    { name: 'Congo, Democratic Republic of the', timezone: 'Africa/Kinshasa' }, { name: 'Congo, Republic of the', timezone: 'Africa/Brazzaville' },
    { name: 'Costa Rica', timezone: 'America/Costa_Rica' }, { name: 'Croatia', timezone: 'Europe/Zagreb' },
    { name: 'Cuba', timezone: 'America/Havana' }, { name: 'Cyprus', timezone: 'Asia/Nicosia' },
    { name: 'Czech Republic', timezone: 'Europe/Prague' }, { name: 'Denmark', timezone: 'Europe/Copenhagen' },
    { name: 'Djibouti', timezone: 'Africa/Djibouti' }, { name: 'Dominica', timezone: 'America/Dominica' },
    { name: 'Dominican Republic', timezone: 'America/Santo_Domingo' }, { name: 'Ecuador', timezone: 'America/Guayaquil' },
    { name: 'Egypt', timezone: 'Africa/Cairo' }, { name: 'El Salvador', timezone: 'America/El_Salvador' },
    { name: 'Equatorial Guinea', timezone: 'Africa/Malabo' }, { name: 'Eritrea', timezone: 'Africa/Asmara' },
    { name: 'Estonia', timezone: 'Europe/Tallinn' }, { name: 'Eswatini', timezone: 'Africa/Mbabane' },
    { name: 'Ethiopia', timezone: 'Africa/Addis_Ababa' }, { name: 'Fiji', timezone: 'Pacific/Fiji' },
    { name: 'Finland', timezone: 'Europe/Helsinki' }, { name: 'France', timezone: 'Europe/Paris' },
    { name: 'Gabon', timezone: 'Africa/Libreville' }, { name: 'Gambia', timezone: 'Africa/Banjul' },
    { name: 'Georgia', timezone: 'Asia/Tbilisi' }, { name: 'Germany', timezone: 'Europe/Berlin' },
    { name: 'Ghana', timezone: 'Africa/Accra' }, { name: 'Greece', timezone: 'Europe/Athens' },
    { name: 'Grenada', timezone: 'America/Grenada' }, { name: 'Guatemala', timezone: 'America/Guatemala' },
    { name: 'Guinea', timezone: 'Africa/Conakry' }, { name: 'Guinea-Bissau', timezone: 'Africa/Bissau' },
    { name: 'Guyana', timezone: 'America/Guyana' }, { name: 'Haiti', timezone: 'America/Port-au-Prince' },
    { name: 'Honduras', timezone: 'America/Tegucigalpa' }, { name: 'Hungary', timezone: 'Europe/Budapest' },
    { name: 'Iceland', timezone: 'Atlantic/Reykjavik' }, { name: 'India', timezone: 'Asia/Kolkata' },
    { name: 'Indonesia', timezone: 'Asia/Jakarta' }, { name: 'Iran', timezone: 'Asia/Tehran' },
    { name: 'Iraq', timezone: 'Asia/Baghdad' }, { name: 'Ireland', timezone: 'Europe/Dublin' },
    { name: 'Israel', timezone: 'Asia/Jerusalem' }, { name: 'Italy', timezone: 'Europe/Rome' },
    { name: 'Jamaica', timezone: 'America/Jamaica' }, { name: 'Japan', timezone: 'Asia/Tokyo' },
    { name: 'Jordan', timezone: 'Asia/Amman' }, { name: 'Kazakhstan', timezone: 'Asia/Almaty' },
    { name: 'Kenya', timezone: 'Africa/Nairobi' }, { name: 'Kiribati', timezone: 'Pacific/Tarawa' },
    { name: 'Korea, North', timezone: 'Asia/Pyongyang' }, { name: 'Korea, South', timezone: 'Asia/Seoul' },
    { name: 'Kuwait', timezone: 'Asia/Kuwait' }, { name: 'Kyrgyzstan', timezone: 'Asia/Bishkek' },
    { name: 'Laos', timezone: 'Asia/Vientiane' }, { name: 'Latvia', timezone: 'Europe/Riga' },
    { name: 'Lebanon', timezone: 'Asia/Beirut' }, { name: 'Lesotho', timezone: 'Africa/Maseru' },
    { name: 'Liberia', timezone: 'Africa/Monrovia' }, { name: 'Libya', timezone: 'Africa/Tripoli' },
    { name: 'Liechtenstein', timezone: 'Europe/Vaduz' }, { name: 'Lithuania', timezone: 'Europe/Vilnius' },
    { name: 'Luxembourg', timezone: 'Europe/Luxembourg' }, { name: 'Madagascar', timezone: 'Indian/Antananarivo' },
    { name: 'Malawi', timezone: 'Africa/Blantyre' }, { name: 'Malaysia', timezone: 'Asia/Kuala_Lumpur' },
    { name: 'Maldives', timezone: 'Indian/Maldives' }, { name: 'Mali', timezone: 'Africa/Bamako' },
    { name: 'Malta', timezone: 'Europe/Malta' }, { name: 'Marshall Islands', timezone: 'Pacific/Majuro' },
    { name: 'Mauritania', timezone: 'Africa/Nouakchott' }, { name: 'Mauritius', timezone: 'Indian/Mauritius' },
    { name: 'Mexico', timezone: 'America/Mexico_City' }, { name: 'Micronesia', timezone: 'Pacific/Pohnpei' },
    { name: 'Moldova', timezone: 'Europe/Chisinau' }, { name: 'Monaco', timezone: 'Europe/Monaco' },
    { name: 'Mongolia', timezone: 'Asia/Ulaanbaatar' }, { name: 'Montenegro', timezone: 'Europe/Podgorica' },
    { name: 'Morocco', timezone: 'Africa/Casablanca' }, { name: 'Mozambique', timezone: 'Africa/Maputo' },
    { name: 'Myanmar', timezone: 'Asia/Yangon' }, { name: 'Namibia', timezone: 'Africa/Windhoek' },
    { name: 'Nauru', timezone: 'Pacific/Nauru' }, { name: 'Nepal', timezone: 'Asia/Kathmandu' },
    { name: 'Netherlands', timezone: 'Europe/Amsterdam' }, { name: 'New Zealand', timezone: 'Pacific/Auckland' },
    { name: 'Nicaragua', timezone: 'America/Managua' }, { name: 'Niger', timezone: 'Africa/Niamey' },
    { name: 'Nigeria', timezone: 'Africa/Lagos' }, { name: 'North Macedonia', timezone: 'Europe/Skopje' },
    { name: 'Norway', timezone: 'Europe/Oslo' }, { name: 'Oman', timezone: 'Asia/Muscat' },
    { name: 'Pakistan', timezone: 'Asia/Karachi' }, { name: 'Palau', timezone: 'Pacific/Palau' },
    { name: 'Panama', timezone: 'America/Panama' }, { name: 'Papua New Guinea', timezone: 'Pacific/Port_Moresby' },
    { name: 'Paraguay', timezone: 'America/Asuncion' }, { name: 'Peru', timezone: 'America/Lima' },
    { name: 'Philippines', timezone: 'Asia/Manila' }, { name: 'Poland', timezone: 'Europe/Warsaw' },
    { name: 'Portugal', timezone: 'Europe/Lisbon' }, { name: 'Qatar', timezone: 'Asia/Qatar' },
    { name: 'Romania', timezone: 'Europe/Bucharest' }, { name: 'Russia', timezone: 'Europe/Moscow' },
    { name: 'Rwanda', timezone: 'Africa/Kigali' }, { name: 'Saint Kitts and Nevis', timezone: 'America/St_Kitts' },
    { name: 'Saint Lucia', timezone: 'America/St_Lucia' }, { name: 'Saint Vincent and the Grenadines', timezone: 'America/St_Vincent' },
    { name: 'Samoa', timezone: 'Pacific/Apia' }, { name: 'San Marino', timezone: 'Europe/San_Marino' },
    { name: 'Sao Tome and Principe', timezone: 'Africa/Sao_Tome' }, { name: 'Saudi Arabia', timezone: 'Asia/Riyadh' },
    { name: 'Senegal', timezone: 'Africa/Dakar' }, { name: 'Serbia', timezone: 'Europe/Belgrade' },
    { name: 'Seychelles', timezone: 'Indian/Mahe' }, { name: 'Sierra Leone', timezone: 'Africa/Freetown' },
    { name: 'Singapore', timezone: 'Asia/Singapore' }, { name: 'Slovakia', timezone: 'Europe/Bratislava' },
    { name: 'Slovenia', timezone: 'Europe/Ljubljana' }, { name: 'Solomon Islands', timezone: 'Pacific/Guadalcanal' },
    { name: 'Somalia', timezone: 'Africa/Mogadishu' }, { name: 'South Africa', timezone: 'Africa/Johannesburg' },
    { name: 'South Sudan', timezone: 'Africa/Juba' }, { name: 'Spain', timezone: 'Europe/Madrid' },
    { name: 'Sri Lanka', timezone: 'Asia/Colombo' }, { name: 'Sudan', timezone: 'Africa/Khartoum' },
    { name: 'Suriname', timezone: 'America/Paramaribo' }, { name: 'Sweden', timezone: 'Europe/Stockholm' },
    { name: 'Switzerland', timezone: 'Europe/Zurich' }, { name: 'Syria', timezone: 'Asia/Damascus' },
    { name: 'Taiwan', timezone: 'Asia/Taipei' }, { name: 'Tajikistan', timezone: 'Asia/Dushanbe' },
    { name: 'Tanzania', timezone: 'Africa/Dar_es_Salaam' }, { name: 'Thailand', timezone: 'Asia/Bangkok' },
    { name: 'Timor-Leste', timezone: 'Asia/Dili' }, { name: 'Togo', timezone: 'Africa/Lome' },
    { name: 'Tonga', timezone: 'Pacific/Tongatapu' }, { name: 'Trinidad and Tobago', timezone: 'America/Port_of_Spain' },
    { name: 'Tunisia', timezone: 'Africa/Tunis' }, { name: 'Turkey', timezone: 'Europe/Istanbul' },
    { name: 'Turkmenistan', timezone: 'Asia/Ashgabat' }, { name: 'Tuvalu', timezone: 'Pacific/Funafuti' },
    { name: 'Uganda', timezone: 'Africa/Kampala' }, { name: 'Ukraine', timezone: 'Europe/Kiev' },
    { name: 'United Arab Emirates', timezone: 'Asia/Dubai' }, { name: 'United Kingdom', timezone: 'Europe/London' },
    { name: 'United States', timezone: 'America/New_York' }, { name: 'Uruguay', timezone: 'America/Montevideo' },
    { name: 'Uzbekistan', timezone: 'Asia/Tashkent' }, { name: 'Vanuatu', timezone: 'Pacific/Efate' },
    { name: 'Vatican City', timezone: 'Europe/Vatican' }, { name: 'Venezuela', timezone: 'America/Caracas' },
    { name: 'Vietnam', timezone: 'Asia/Ho_Chi_Minh' }, { name: 'Yemen', timezone: 'Asia/Aden' },
    { name: 'Zambia', timezone: 'Africa/Lusaka' }, { name: 'Zimbabwe', timezone: 'Africa/Harare' }
];

/**
 * Populates the country selection dropdown with sorted country names and timezones.
 */
function populateDropdown() {
  countries.sort((a, b) => a.name.localeCompare(b.name));
  countries.forEach((country) => {
    const option = document.createElement('option');
    option.value = country.timezone;
    option.text = country.name;
    countrySelect.appendChild(option);
  });
}

/**
 * Fetches time data for a given timezone from TimeZoneDB API.
 * @param {string} timezone - The IANA timezone string (e.g., 'Asia/Kolkata').
 * @returns {Promise<Object|null>} - A promise that resolves to time data or null on error.
 */
async function fetchTimeForTimezone(timezone) {
  const apiKey = API_KEYS.timezoneDb; // Your TimeZoneDB API key
  const url = `https://api.timezonedb.com/v2.1/get-time-zone?key=${apiKey}&format=json&by=zone&zone=${timezone}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Network response was not ok: ${response.statusText}`);
    }
    const data = await response.json();
    if (data.status === 'FAILED') {
        console.error('TimeZoneDB API Error:', data.message);
        return null;
    }
    return data;
  } catch (error) {
    console.error('Error fetching time:', error);
    return null;
  }
}

/**
 * Fetches time for the selected timezone and updates both digital and analog clocks.
 * @param {string} timezone - The IANA timezone string.
 */
async function fetchAndDisplayTime(timezone) {
  const timeData = await fetchTimeForTimezone(timezone);
  if (timeData) {
    currentOffset = timeData.gmtOffset / 3600; // Store the offset for future updates
    const date = new Date(timeData.formatted); // Adjust based on TimeZoneDB response
    updateClock(date);
  }
}


// Update the digital and analog clock based on the selected timezone
countrySelect.addEventListener('change', async function () {
    const selectedTimezone = countrySelect.value;
    await fetchAndDisplayTime(selectedTimezone);
  });
  
  // Clock update every second using the stored UTC offset
  setInterval(() => {
    if (currentOffset) {
      const currentTime = new Date();
      const utc = currentTime.getTime() + currentTime.getTimezoneOffset() * 60000;
      const adjustedTime = new Date(utc + currentOffset * 3600000);
      updateClock(adjustedTime);
    }
  }, 1000);
  
  // Modified to accept the digitalClockElement as an argument
  function updateClock(date) {
    if (digitalClockElement) { // Safety check
      digitalClockElement.innerHTML = date.toLocaleTimeString(); 
    }
    updateAnalogClock(date);
  }
  


/**
 * Updates the digital and analog clocks.
 * @param {Date} date - The current Date object for the selected timezone.
 */
function updateClock(date) {
  if (digitalClockElement) { // Safety check to ensure the element exists
    digitalClockElement.innerHTML = date.toLocaleTimeString(); 
  }
  updateAnalogClock(date);
}

/**
 * Updates the rotation of the analog clock hands.
 * @param {Date} date - The current Date object.
 */
function updateAnalogClock(date) {
  const seconds = date.getSeconds();
  const minutes = date.getMinutes();
  let hours = date.getHours();

  const secondDegrees = (seconds / 60) * 360;
  const minuteDegrees = (minutes / 60) * 360 + (seconds / 60) * 6;
  if (hours >= 12) {
    hours -= 12;
  }
  const hourDegrees = (hours / 12) * 360 + (minutes / 60) * 30;

  document.getElementById('second-hand').style.transform = `rotateZ(${secondDegrees}deg)`;
  document.getElementById('minute-hand').style.transform = `rotateZ(${minuteDegrees}deg)`;
  document.getElementById('hour-hand').style.transform = `rotateZ(${hourDegrees}deg)`;
}


// --- Weather Integration ---
const weatherContainer = document.getElementById('weather-container');
const weatherCity = document.getElementById('weather-city');
const weatherTemp = document.getElementById('weather-temp');
const weatherConditions = document.getElementById('weather-conditions');
const weatherHumidity = document.getElementById('weather-humidity');
const weatherWindSpeed = document.getElementById('weather-wind-speed');

const citySearchInput = document.getElementById('city-search-input');
const searchWeatherBtn = document.getElementById('search-weather-btn');
const citySuggestionsDiv = document.getElementById('city-suggestions'); // Element for city search suggestions
const getLocationWeatherBtn = document.getElementById('get-location-weather-btn'); // Button for current location weather

// IMPORTANT: Replace 'YOUR_OPENWEATHERMAP_API_KEY' with your actual API key
const OPENWEATHER_API_KEY = API_KEYS.openWeather; 

let debounceTimer; // Timer for debouncing search input

/**
 * Fetches weather data either by city name or by latitude/longitude.
 * @param {string} query - City name.
 * @param {number} [lat=null] - Latitude for precise weather.
 * @param {number} [lon=null] - Longitude for precise weather.
 * @returns {Promise<Object|null>} - A promise that resolves to weather data or null on error.
 */
async function fetchWeather(query, lat = null, lon = null) {
    let weatherUrl;
    if (lat !== null && lon !== null) {
        weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`;
    } else if (query) {
        weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${OPENWEATHER_API_KEY}&units=metric`;
    } else {
        console.warn("No valid query or coordinates provided for weather fetch.");
        return null;
    }

    try {
        const response = await fetch(weatherUrl);
        if (!response.ok) {
            if (response.status === 404) {
                console.error(`Weather data not found for ${query || 'coordinates'}.`);
            } else {
                throw new Error(`Weather API error: ${response.statusText}`);
            }
            return null;
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching weather data:', error);
        return null;
    }
}

/**
 * Displays the fetched weather data in the weather container.
 * @param {Object|null} weatherData - The weather data object or null if not available.
 */
function displayWeather(weatherData) {
    if (weatherData) {
        weatherCity.textContent = weatherData.name;
        weatherTemp.textContent = `${weatherData.main.temp}°C`;
        weatherConditions.textContent = weatherData.weather[0].description;
        weatherHumidity.textContent = `${weatherData.main.humidity}%`;
        weatherWindSpeed.textContent = `${weatherData.wind.speed} m/s`;

                // NEW: Save the last successfully fetched city to local storage
                localStorage.setItem('lastWeatherCity', weatherData.name);


    } else {
        weatherCity.textContent = 'N/A';
        weatherTemp.textContent = 'N/A';
        weatherConditions.textContent = 'N/A';
        weatherHumidity.textContent = 'N/A';
        weatherWindSpeed.textContent = 'N/A';
    }
}

/**
 * Fetches city suggestions from OpenWeatherMap Geocoding API based on user input.
 * @param {string} query - The partial city name entered by the user.
 */
async function fetchCitySuggestions(query) {
    if (query.length < 3) { // Only fetch suggestions if query is at least 3 characters
        citySuggestionsDiv.innerHTML = ''; // Clear suggestions if query is too short
        return;
    }
    const geoApiUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${OPENWEATHER_API_KEY}`;
    try {
        const response = await fetch(geoApiUrl);
        if (!response.ok) {
            throw new Error(`Geocoding API error: ${response.statusText}`);
        }
        const data = await response.json();
        displaySuggestions(data);
    } catch (error) {
        console.error('Error fetching city suggestions:', error);
        citySuggestionsDiv.innerHTML = ''; // Clear suggestions on error
    }
}

/**
 * Displays the fetched city suggestions in the suggestions container.
 * @param {Array<Object>} suggestions - An array of city suggestion objects.
 */
function displaySuggestions(suggestions) {
    citySuggestionsDiv.innerHTML = ''; // Clear previous suggestions
    if (suggestions && suggestions.length > 0) {
        suggestions.forEach(place => {
            const suggestionItem = document.createElement('div');
            suggestionItem.classList.add('suggestion-item');
            let displayName = place.name;
            if (place.state) {
                displayName += `, ${place.state}`;
            }
            if (place.country) {
                displayName += `, ${place.country}`;
            }
            suggestionItem.textContent = displayName;
            // Store lat and lon in dataset for precise weather fetch
            suggestionItem.dataset.lat = place.lat;
            suggestionItem.dataset.lon = place.lon;
            suggestionItem.dataset.cityName = place.name; // Store city name for display

            suggestionItem.addEventListener('click', () => {
                citySearchInput.value = displayName; // Set input to full name
                // Use lat/lon from the selected suggestion for accurate weather
                searchWeatherByCity(place.name, place.lat, place.lon); 
                citySuggestionsDiv.innerHTML = ''; // Clear suggestions after selection
            });
            citySuggestionsDiv.appendChild(suggestionItem);
        });
    }
}

/**
 * Initiates a weather search based on city name or provided lat/lon.
 * @param {string} [cityToSearch=null] - The city name to search for.
 * @param {number} [lat=null] - Latitude.
 * @param {number} [lon=null] - Longitude.
 */
async function searchWeatherByCity(cityToSearch = null, lat = null, lon = null) {
    let weatherData;
    let cityName = cityToSearch; // Use the provided cityToSearch name if available
    if (lat !== null && lon !== null) {
        // If lat/lon are provided (from a suggestion click or geolocation), use them
        weatherData = await fetchWeather(cityToSearch, lat, lon);
    } else {
        // Otherwise, use the text from the input field
        const cityName = citySearchInput.value.trim();
        if (cityName) {
            weatherData = await fetchWeather(cityName);
        } else {
            weatherData = null;
        }
    }
    displayWeather(weatherData);
    citySuggestionsDiv.innerHTML = ''; // Clear suggestions after search
}

/**
 * Fetches the current device location using Geolocation API and displays its weather.
 */
function getCurrentLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                // Use reverse geocoding to get the city name for display purposes
                const geoApiUrl = `http://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${OPENWEATHER_API_KEY}`;
                try {
                    const response = await fetch(geoApiUrl);
                    const data = await response.json();
                    let cityNameForDisplay = "Your Location"; // Default display name
                    if (data && data.length > 0) {
                        cityNameForDisplay = data[0].name;
                        if (data[0].state) cityNameForDisplay += `, ${data[0].state}`;
                        if (data[0].country) cityNameForDisplay += `, ${data[0].country}`;
                    }
                    citySearchInput.value = cityNameForDisplay; // Update input with current location name
                    await searchWeatherByCity(cityNameForDisplay, lat, lon); // Fetch weather using lat/lon
                } catch (error) {
                    console.error('Error during reverse geocoding:', error);
                    // Fallback to displaying weather with just lat/lon if reverse geocoding fails
                    await searchWeatherByCity("Unknown Location", lat, lon);
                }
            },
            (error) => {
                console.error('Geolocation error:', error);
                let errorMessage = "Unable to retrieve your location.";
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = "Location access denied. Please allow location access in your browser settings.";
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = "Location information is unavailable.";
                        break;
                    case error.TIMEOUT:
                        errorMessage = "The request to get user location timed out.";
                        break;
                    case error.UNKNOWN_ERROR:
                        errorMessage = "An unknown error occurred while trying to get your location.";
                        break;
                }
                displayWeather(null); // Clear previous weather data
                weatherCity.textContent = errorMessage; // Display error message to user
            },
            {
                enableHighAccuracy: true, // Request high accuracy
                timeout: 10000, // 10 seconds timeout
                maximumAge: 0 // Don't use cached position
            }
        );
    } else {
        console.error("Geolocation is not supported by this browser.");
        displayWeather(null);
        weatherCity.textContent = "Geolocation not supported by your browser.";
    }
}

// Event Listeners for Weather Features
searchWeatherBtn.addEventListener('click', () => searchWeatherByCity());
citySearchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        fetchCitySuggestions(citySearchInput.value.trim());
    }, 500); // Debounce input to reduce API calls
});
document.addEventListener('click', (event) => {
    // Hide suggestions when clicking outside the weather container
    if (!weatherContainer.contains(event.target)) {
        citySuggestionsDiv.innerHTML = '';
    }
});
citySearchInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        searchWeatherByCity();
        citySuggestionsDiv.innerHTML = ''; // Clear suggestions on Enter
    }
});
getLocationWeatherBtn.addEventListener('click', getCurrentLocationWeather);


// --- Settings Panel Logic ---
const settingsIcon = document.getElementById('settings-icon');
const settingsPanel = document.getElementById('settings-panel');
const toggleDigitalClockCheckbox = document.getElementById('toggle-digital-clock');
const markingsColorRadios = document.querySelectorAll('input[name="markings-color"]');
const resetClockPositionBtn = document.getElementById('reset-clock-position-btn'); 


/**
 * Toggles the visibility of the settings panel.
 */
settingsIcon.addEventListener('click', () => {
    settingsPanel.classList.toggle('show');
});

/**
 * Closes the settings panel when a click occurs outside of it or the settings icon.
 */
document.addEventListener('click', (event) => {
    if (!settingsPanel.contains(event.target) && !settingsIcon.contains(event.target)) {
        settingsPanel.classList.remove('show');
    }
});

/**
 * Applies the digital clock visibility setting from local storage.
 * Defaults to visible if no setting is found.
 */
function applyDigitalClockSetting() {
    const isVisible = localStorage.getItem('digitalClockVisible') !== 'false'; 
    toggleDigitalClockCheckbox.checked = isVisible;
    if (digitalClockElement) { // Ensure element is defined before trying to access its style
        digitalClockElement.style.display = isVisible ? 'block' : 'none'; 
    }
}

/**
 * Event listener for the digital clock visibility checkbox.
 * Saves preference to local storage and applies the setting.
 */
toggleDigitalClockCheckbox.addEventListener('change', () => {
    const isVisible = toggleDigitalClockCheckbox.checked;
    localStorage.setItem('digitalClockVisible', isVisible);
    applyDigitalClockSetting();
});

/**
 * Dynamically creates and positions the hour numbers and minute/hour lines on the analog clock.
 * Clears existing markings before creating new ones.
 */
function createClockMarkings() {
    if (!analogClock) return; // Ensure analogClock is defined

    // Clear existing markings to prevent duplicates on resize/re-render
    const existingMarkings = analogClock.querySelectorAll('.number, .line');
    existingMarkings.forEach(mark => mark.remove());

    const clockSize = analogClock.offsetWidth; // Get the current size of the clock
    const numberRadius = clockSize / 2 * 0.75; // Radius for numbers, 75% from center
    const lineOuterRadius = clockSize / 2 * 0.9; // Outer radius for lines, 90% from center

    // Create and position hour numbers (1-12)
    for (let i = 1; i <= 12; i++) {
        const numberDiv = document.createElement('div');
        numberDiv.classList.add('number');
        numberDiv.textContent = i;
        
        // Calculate angle (adjusting for 12 at the top)
        const angle = (i * 30 - 90) * Math.PI / 180; 
        const x = numberRadius * Math.cos(angle);
        const y = numberRadius * Math.sin(angle);
        
        // Position and center the number
        numberDiv.style.left = `calc(50% + ${x}px)`;
        numberDiv.style.top = `calc(50% + ${y}px)`;
        numberDiv.style.transform = `translate(-50%, -50%)`; 

        analogClock.appendChild(numberDiv);
    }

    // Create 60 minute/second lines
    for (let j = 0; j < 60; j++) {
        const lineDiv = document.createElement('div');
        lineDiv.classList.add('line');
        
        // Calculate angle (adjusting for 0 minutes at the top)
        const lineAngle = (j * 6 - 90) * Math.PI / 180; 
        
        let lineHeight, lineWidth;
        if (j % 5 === 0) { // Thicker and longer lines for hour marks (every 5 minutes)
            lineHeight = clockSize * 0.05; // 5% of clock diameter
            lineWidth = clockSize * 0.01;  // 1% of clock diameter
        } else { // Thinner and shorter lines for minute marks
            lineHeight = clockSize * 0.025; // 2.5% of clock diameter
            lineWidth = clockSize * 0.005; // 0.5% of clock diameter
        }

        lineDiv.style.height = `${lineHeight}px`;
        lineDiv.style.width = `${lineWidth}px`;

        // Calculate position based on the outer edge of the clock
        const xOuter = lineOuterRadius * Math.cos(lineAngle);
        const yOuter = lineOuterRadius * Math.sin(lineAngle);
        
        // Position the line's top-left corner, then adjust by half its width/height for centering
        lineDiv.style.left = `calc(50% + ${xOuter}px - ${lineWidth / 2}px)`;
        lineDiv.style.top = `calc(50% + ${yOuter}px - ${lineHeight / 2}px)`;
        
        // Rotate the line around its center, adjusting for the initial 90-degree offset
        lineDiv.style.transform = `rotate(${j * 6 + 90}deg)`; 
        lineDiv.style.transformOrigin = `center center`; // Rotate from its own center
        
        analogClock.appendChild(lineDiv);
    }
    applyMarkingsColorSetting(); // Apply the selected color to the newly created markings
}

/**
 * Applies the selected color (white/black) to the clock markings.
 * Reads preference from local storage.
 */
function applyMarkingsColorSetting() {
    if (!analogClock) return; // Ensure analogClock is defined
    const savedColor = localStorage.getItem('markingsColor') || 'white'; // Default to white
    const numbers = analogClock.querySelectorAll('.number');
    const lines = analogClock.querySelectorAll('.line');

    numbers.forEach(num => {
        num.style.color = savedColor;
        num.style.textShadow = savedColor === 'white' ? '0 0 5px rgba(255, 255, 255, 0.7)' : '0 0 5px rgba(0, 0, 0, 0.7)';
    });
    lines.forEach(line => {
        line.style.backgroundColor = savedColor;
        line.style.boxShadow = savedColor === 'white' ? '0 0 5px rgba(255, 255, 255, 0.7)' : '0 0 5px rgba(0, 0, 0, 0.7)';
    });

    // Set the radio button state in the settings panel
    const selectedRadio = document.getElementById(`markings-${savedColor}`);
    if (selectedRadio) {
        selectedRadio.checked = true;
    }
}

/**
 * Event listeners for clock markings color radio buttons.
 * Saves preference to local storage and applies the setting.
 */
markingsColorRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        const selectedColor = radio.value;
        localStorage.setItem('markingsColor', selectedColor);
        applyMarkingsColorSetting();
    });
});

// --- Clock Dragging Logic ---
let isDragging = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0; // Stores the horizontal offset of the dragged element
let yOffset = 0; // Stores the vertical offset of the dragged element

// draggableClockGroup is assigned in window.onload

/**
 * Initiates the dragging process when the mouse button is pressed down on the draggable group.
 * @param {MouseEvent} e - The mouse event object.
 */
function dragStart(e) {
    // Prevent dragging if the click target is an interactive element or within the settings/weather panels
    const targetTagName = e.target.tagName;
    if (targetTagName === 'INPUT' || targetTagName === 'BUTTON' || targetTagName === 'SELECT' || e.target.closest('#settings-panel') || e.target.closest('#weather-container')) {
        return; 
    }

    if (draggableClockGroup && draggableClockGroup.contains(e.target)) { 
        isDragging = true;
        initialX = e.clientX - xOffset; // Calculate initial offset from mouse to element
        initialY = e.clientY - yOffset;
        draggableClockGroup.classList.add('dragging'); // Add class for visual feedback
    }
}

/**
 * Ends the dragging process when the mouse button is released.
 * Saves the final position to local storage.
 */
function dragEnd(e) {
    isDragging = false;
    if (draggableClockGroup) {
        draggableClockGroup.classList.remove('dragging');
    }
    localStorage.setItem('clockPositionX', xOffset);
    localStorage.setItem('clockPositionY', yOffset);
}

/**
 * Updates the position of the draggable element as the mouse moves.
 * @param {MouseEvent} e - The mouse event object.
 */
function drag(e) {
    if (!isDragging) return;
    e.preventDefault(); // Prevent default browser actions like text selection during drag

    currentX = e.clientX - initialX; // Calculate new X position
    currentY = e.clientY - initialY; // Calculate new Y position

    xOffset = currentX; // Update offsets
    yOffset = currentY;

    if (draggableClockGroup) {
        setTranslate(currentX, currentY, draggableClockGroup); // Apply new position
    }
}

/**
 * Applies CSS transform to an element to set its position.
 * Combines initial centering with dynamic offsets.
 * @param {number} xPos - X-axis offset.
 * @param {number} yPos - Y-axis offset.
 * @param {HTMLElement} el - The element to transform.
 */
function setTranslate(xPos, yPos, el) {
    // The translate(-50%, -50%) centers the element based on its own size.
    // The translate(${xPos}px, ${yPos}px) then applies the drag offset.
    el.style.transform = `translate(-50%, -50%) translate(${xPos}px, ${yPos}px)`;
}

/**
 * Applies the saved clock position from local storage on page load.
 * If no saved position, it centers the clock group.
 */
function applyClockPosition() {
    if (!draggableClockGroup) return; // Ensure draggableClockGroup is defined

    const savedX = localStorage.getItem('clockPositionX');
    const savedY = localStorage.getItem('clockPositionY');

    if (savedX !== null && savedY !== null) {
        xOffset = parseFloat(savedX);
        yOffset = parseFloat(savedY);
        setTranslate(xOffset, yOffset, draggableClockGroup);
    } else {
        // If no saved position, reset offsets to 0 for default centering
        xOffset = 0;
        yOffset = 0;
        setTranslate(xOffset, yOffset, draggableClockGroup); 
    }
}

/**
 * Resets the clock's position to the center by clearing local storage.
 */
function resetClockPosition() {
    localStorage.removeItem('clockPositionX');
    localStorage.removeItem('clockPositionY');
    xOffset = 0; // Reset current offsets in memory
    yOffset = 0;
    applyClockPosition(); // Apply the default centered position
    settingsPanel.classList.remove('show'); // Close settings panel after reset
}




/**
 * Applies the background image from local storage or sets the default grey background.
 */
function applyBackgroundPreference() {
    const savedImage = localStorage.getItem('backgroundImage');
    if (savedImage) {
        document.body.style.backgroundImage = `url('${savedImage}')`;
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundPosition = 'center';
        document.body.style.backgroundRepeat = 'no-repeat';
    } else {
        // If no image is saved, revert to the default grey background
        document.body.style.backgroundImage = 'none';
        document.body.style.backgroundColor = '#333333'; // Default grey color
    }
}

/**
 * Handles the change event for the background image file input.
 * Reads the selected file and stores its Data URL temporarily.
 */
function handleImageUpload(event) {
    const file = event.target.files[0]; // Get the first selected file
    if (file) {
        const reader = new FileReader(); // Create a new FileReader to read the file content
        reader.onload = function(e) {
            tempImageDataUrl = e.target.result; // Store the Data URL temporarily
            // Provide visual feedback that a file is ready to be set
            if (setBackgroundImageBtn) {
                setBackgroundImageBtn.textContent = 'Set Wallpaper (Ready)';
                setBackgroundImageBtn.style.backgroundColor = '#00aaff'; // Highlight color
            }
        };
        reader.readAsDataURL(file); // Read the file as a Data URL
    } else {
        tempImageDataUrl = null; // Clear temporary data if no file selected
        if (setBackgroundImageBtn) {
            setBackgroundImageBtn.textContent = 'Set as Wallpaper';
            setBackgroundImageBtn.style.backgroundColor = '#4CAF50'; // Reset color
        }
    }
}

/**
 * Sets the currently chosen image (from tempImageDataUrl) as the background wallpaper.
 * Saves it to local storage.
 */
function setAsWallpaper() {
    if (tempImageDataUrl) {
        localStorage.setItem('backgroundImage', tempImageDataUrl); // Save the Data URL to local storage
        applyBackgroundPreference(); // Apply the new background immediately
        tempImageDataUrl = null; // Clear temporary data after setting
        if (setBackgroundImageBtn) {
            setBackgroundImageBtn.textContent = 'Set as Wallpaper'; // Reset button text
            setBackgroundImageBtn.style.backgroundColor = '#4CAF50'; // Reset button color
        }
        // Optionally close settings panel after setting wallpaper
        // settingsPanel.classList.remove('show'); // Uncomment if you want it to close automatically
    } else {
        console.warn("No image selected to set as wallpaper.");
        // Optionally, display a message to the user that no file is chosen
    }
}

/**
 * Removes the custom background image and reverts to the default grey background.
 */
function removeBackgroundImage() {
    localStorage.removeItem('backgroundImage'); // Remove from local storage
    applyBackgroundPreference(); // Apply default background
    if (backgroundImageInput) {
        backgroundImageInput.value = ''; // Clear the file input visually
    }
    tempImageDataUrl = null; // Also clear temporary data
    if (setBackgroundImageBtn) {
        setBackgroundImageBtn.textContent = 'Set as Wallpaper'; // Reset button text
        setBackgroundImageBtn.style.backgroundColor = '#4CAF50'; // Reset button color
    }
    // settingsPanel.classList.remove('show'); // Uncomment if you want it to close automatically
}




/**
 * Recalculates clock markings and re-applies position on window resize.
 * Ensures responsiveness for dynamically created elements.
 */
window.addEventListener('resize', () => {
    applyClockPosition(); // Re-apply position to ensure it stays relative to new window size
    createClockMarkings();
});


// --- Initial Setup on Window Load ---
window.onload = async () => {
    // Assign DOM elements here to ensure they are available
    // These elements must exist in index.html before this script runs.
    digitalClockElement = document.getElementById('Dclock'); 
    analogClock = document.querySelector('.clock');
    draggableClockGroup = document.getElementById('draggable-clock-group');
    // Apply saved background image or default grey on load
    applyBackgroundPreference();
    new Promise((resolve, reject) => {
        resolve(applyClockPosition()); // Apply saved position or default center
    })
    .then(() => {
        analogClock.style.display = 'flex'; // Ensure analog clock is visible
        digitalClockElement.style.display = 'block'; // Ensure digital clock is visible
        // Apply saved settings preferences from localStorage
        applyDigitalClockSetting();
        createClockMarkings(); // Create markings initially
    });

        // Check for a saved weather city in local storage
        const savedWeatherCity = localStorage.getItem('lastWeatherCity');
        const defaultCity = savedWeatherCity || "Jalandhar punjab IN";
        
        // Set a default city for weather display on load
        citySearchInput.value = defaultCity; 
        await searchWeatherByCity(defaultCity); 
    // Populate the country dropdown
    populateDropdown();
    // Set the default country for the clock dropdown (if not already set)
    const defaultCountry = countries.find(country => country.name === 'India');
    if (defaultCountry) {
        countrySelect.value = defaultCountry.timezone;
        await fetchAndDisplayTime(defaultCountry.timezone); 
    }

    // Attach dragging event listeners to the draggable group
    if (draggableClockGroup) {
        draggableClockGroup.addEventListener('mousedown', dragStart);
        window.addEventListener('mouseup', dragEnd);
        window.addEventListener('mousemove', drag);
    } else {
        console.error("Error: Draggable clock group (#draggable-clock-group) not found in the DOM.");
    }

    // Attach event listener for the reset clock position button
    const resetClockPositionBtn = document.getElementById('reset-clock-position-btn'); 
    if (resetClockPositionBtn) {
        resetClockPositionBtn.addEventListener('click', resetClockPosition);
    } else {
        console.error("Error: Reset Clock Position button (#reset-clock-position-btn) not found in the DOM.");
    }

    // Assign background image related elements
    backgroundImageInput = document.getElementById('background-image-input');
    setBackgroundImageBtn = document.getElementById('set-background-image-btn'); 
    removeBackgroundImageBtn = document.getElementById('remove-background-image-btn');

    // Attach event listeners for background image feature
    if (backgroundImageInput) {
        backgroundImageInput.addEventListener('change', handleImageUpload);
    } else {
        console.error("Error: Background image input (#background-image-input) not found in the DOM.");
    }
    if (setBackgroundImageBtn) {
        setBackgroundImageBtn.addEventListener('click', setAsWallpaper); // Attach click listener for "Set as Wallpaper"
    } else {
        console.error("Error: Set Background Image button (#set-background-image-btn) not found in the DOM.");
    }
    if (removeBackgroundImageBtn) {
        removeBackgroundImageBtn.addEventListener('click', removeBackgroundImage);
    } else {
        console.error("Error: Remove background image button (#remove-background-image-btn) not found in the DOM.");
    }
};
