import { useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const [soilData, setSoilData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    ph: "",
  });

  const [cropResult, setCropResult] = useState(null);
  const [selectedCrop, setSelectedCrop] = useState("Wheat");

  const [diseaseImage, setDiseaseImage] = useState(null);
  const [diseasePreview, setDiseasePreview] = useState("");
  const [diseaseResult, setDiseaseResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [weatherCity, setWeatherCity] = useState("");
  const [weatherLocation, setWeatherLocation] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherLocationLoading, setWeatherLocationLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  const navItems = [
    "Dashboard",
    "Crop Advisor",
    "Disease Doctor",
    "Weather",
    "Soil Health",
    "Regenerative Plan",
  ];

  const generateCropRecommendation = () => {
    const n = Number(soilData.nitrogen);
    const p = Number(soilData.phosphorus);
    const k = Number(soilData.potassium);
    const ph = Number(soilData.ph);

    if (
      !soilData.nitrogen ||
      !soilData.phosphorus ||
      !soilData.potassium ||
      !soilData.ph
    ) {
      setCropResult({
        error:
          "Please enter all soil values before generating a recommendation.",
      });
      return;
    }

    let crop;
    let score;
    let reason;

    if (ph >= 6 && ph <= 7.5 && n >= 60 && p >= 40 && k >= 40) {
      crop = "Wheat";
      score = 94;
      reason =
        "Your nitrogen, phosphorus, potassium and soil pH are well balanced for wheat cultivation.";
    } else if (ph >= 5.5 && ph <= 7 && n >= 50 && k >= 35) {
      crop = "Rice";
      score = 89;
      reason =
        "The current soil profile and pH range provide suitable conditions for rice cultivation.";
    } else if (ph >= 6 && ph <= 7.5 && p >= 35 && k >= 40) {
      crop = "Maize";
      score = 86;
      reason =
        "Your soil nutrients and pH provide suitable conditions for maize cultivation.";
    } else {
      crop = "Millet";
      score = 78;
      reason =
        "Millets are resilient crops that can perform well across a wider range of soil conditions.";
    }

    setCropResult({
      crop,
      score,
      reason,
    });

    // Keep the farm decision engine aligned with the latest crop recommendation.
    setSelectedCrop(crop);
  };

  const handleDiseaseImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];

    if (!allowedTypes.includes(file.type)) {
      setDiseaseResult({
        type: "error",
        message: "Please select a JPG, JPEG or PNG image.",
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setDiseaseResult({
        type: "error",
        message: "Image size should be less than 5 MB.",
      });
      return;
    }

    setDiseaseImage(file);
    setDiseasePreview(URL.createObjectURL(file));
    setDiseaseResult(null);
  };

  const clearDiseaseImage = () => {
    setDiseaseImage(null);
    setDiseasePreview("");
    setDiseaseResult(null);
  };

  const analyzeDiseaseImage = async () => {
    if (!diseaseImage) {
      setDiseaseResult({
        type: "error",
        message: "Please choose a crop image first.",
      });
      return;
    }

    setIsAnalyzing(true);
    setDiseaseResult(null);

    try {
      const formData = new FormData();
      formData.append("image", diseaseImage);

      const response = await fetch(
        "http://localhost:5000/api/analyze-crop",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Crop image analysis failed."
        );
      }

      const analysis = data.analysis || {};

      setDiseaseResult({
        type: "success",
        title: "AI analysis completed",
        disease:
          analysis.disease ||
          analysis.problem ||
          "Crop problem detected",
        confidence:
          typeof analysis.confidence === "number"
            ? analysis.confidence
            : 0,
        problem:
          analysis.problem ||
          "The AI detected a possible crop health issue.",
        symptoms: Array.isArray(analysis.symptoms)
          ? analysis.symptoms
          : [],
        cause:
          analysis.cause ||
          "The exact cause could not be determined from the image alone.",
        treatment: Array.isArray(analysis.treatment)
          ? analysis.treatment
          : [],
        prevention: Array.isArray(analysis.prevention)
          ? analysis.prevention
          : [],
        uncertain: Boolean(analysis.uncertain),
      });
    } catch (error) {
      console.error("Disease analysis error:", error);

      setDiseaseResult({
        type: "error",
        message:
          error.message ||
          "Could not connect to the AgriSathi AI backend. Make sure the server is running on port 5000.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getWeatherDescription = (code) => {
    const weatherCodes = {
      0: { text: "Clear sky", icon: "☀️" },
      1: { text: "Mainly clear", icon: "🌤️" },
      2: { text: "Partly cloudy", icon: "⛅" },
      3: { text: "Overcast", icon: "☁️" },
      45: { text: "Foggy", icon: "🌫️" },
      48: { text: "Foggy", icon: "🌫️" },
      51: { text: "Light drizzle", icon: "🌦️" },
      53: { text: "Drizzle", icon: "🌦️" },
      55: { text: "Heavy drizzle", icon: "🌧️" },
      61: { text: "Light rain", icon: "🌦️" },
      63: { text: "Rain", icon: "🌧️" },
      65: { text: "Heavy rain", icon: "🌧️" },
      71: { text: "Light snowfall", icon: "🌨️" },
      73: { text: "Snowfall", icon: "❄️" },
      75: { text: "Heavy snowfall", icon: "❄️" },
      80: { text: "Rain showers", icon: "🌦️" },
      81: { text: "Rain showers", icon: "🌧️" },
      82: { text: "Heavy rain showers", icon: "⛈️" },
      95: { text: "Thunderstorm", icon: "⛈️" },
      96: { text: "Thunderstorm with hail", icon: "⛈️" },
      99: { text: "Heavy thunderstorm", icon: "⛈️" },
    };

    return (
      weatherCodes[code] || {
        text: "Unknown weather",
        icon: "🌤️",
      }
    );
  };

  const loadWeather = async (latitude, longitude, placeName) => {
    setWeatherLoading(true);
    setWeatherError("");

    try {
      const url =
        "https://api.open-meteo.com/v1/forecast" +
        `?latitude=${latitude}` +
        `&longitude=${longitude}` +
        "&current=temperature_2m,relative_humidity_2m,precipitation,rain,weather_code,wind_speed_10m" +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum" +
        "&forecast_days=5" +
        "&timezone=auto";

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Weather service is not responding.");
      }

      const data = await response.json();

      setWeatherLocation({
        name: placeName,
        latitude,
        longitude,
      });

      setWeatherData(data);
    } catch (error) {
      console.error("Weather error:", error);
      setWeatherData(null);
      setWeatherError(
        error.message || "Could not load weather information."
      );
    } finally {
      setWeatherLoading(false);
    }
  };

  const searchWeatherCity = async () => {
    const city = weatherCity.trim();

    if (!city) {
      setWeatherError("Please enter a city name.");
      return;
    }

    setWeatherLoading(true);
    setWeatherError("");

    try {
      const url =
        "https://geocoding-api.open-meteo.com/v1/search" +
        `?name=${encodeURIComponent(city)}` +
        "&count=1&language=en&format=json";

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Could not search this location.");
      }

      const data = await response.json();

      if (!data.results || data.results.length === 0) {
        throw new Error(
          "City not found. Please try another city name."
        );
      }

      const result = data.results[0];
      const placeName = `${result.name}${
        result.admin1 ? `, ${result.admin1}` : ""
      }`;

      await loadWeather(
        result.latitude,
        result.longitude,
        placeName
      );
    } catch (error) {
      console.error("Weather location error:", error);
      setWeatherData(null);
      setWeatherError(
        error.message || "Could not find this location."
      );
      setWeatherLoading(false);
    }
  };

  const useCurrentWeatherLocation = () => {
    if (!navigator.geolocation) {
      setWeatherError(
        "Your browser does not support location access. Please enter your city manually."
      );
      return;
    }

    setWeatherLocationLoading(true);
    setWeatherError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          await loadWeather(
            position.coords.latitude,
            position.coords.longitude,
            "My current location"
          );
        } finally {
          setWeatherLocationLoading(false);
        }
      },
      (error) => {
        console.error("Location permission error:", error);
        setWeatherError(
          "Location access was denied. Please enter your city manually."
        );
        setWeatherLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  };

  const getWeatherDayName = (dateString, index) => {
    if (index === 0) return "Today";

    const date = new Date(`${dateString}T12:00:00`);

    return date.toLocaleDateString("en-IN", {
      weekday: "short",
    });
  };

  const getWeatherFarmAdvice = () => {
    if (!weatherData?.current) return "";

    const rain = weatherData.current.rain || 0;
    const humidity =
      weatherData.current.relative_humidity_2m || 0;
    const wind = weatherData.current.wind_speed_10m || 0;
    const temperature = weatherData.current.temperature_2m || 0;

    if (rain > 2) {
      return "Rain is currently active. Avoid unnecessary irrigation and consider delaying spraying until foliage is dry.";
    }

    if (humidity > 80) {
      return "High humidity can increase fungal disease risk. Maintain good spacing and avoid unnecessary overhead irrigation.";
    }

    if (wind > 25) {
      return "Wind speed is high. Avoid pesticide or foliar spraying until wind conditions become safer.";
    }

    if (temperature > 35) {
      return "High temperature detected. Monitor soil moisture closely and avoid unnecessary water stress on crops.";
    }

    if (temperature < 10) {
      return "Low temperature detected. Protect sensitive crops and monitor for cold stress.";
    }

    return "Weather conditions look relatively stable. Continue monitoring soil moisture and crop health before irrigation.";
  };

  const getFarmDecision = () => {
    if (!weatherData?.current) return null;

    const rainNow = Number(weatherData.current.rain || 0);
    const humidity = Number(
      weatherData.current.relative_humidity_2m || 0
    );
    const wind = Number(weatherData.current.wind_speed_10m || 0);
    const temperature = Number(
      weatherData.current.temperature_2m || 0
    );

    const rainForecast = Math.max(
      ...(weatherData.daily?.precipitation_probability_max || [0])
    );

    const soil = getSoilHealthAnalysis();
    const cropName = selectedCrop || cropResult?.crop || "your crop";

    let irrigation = "Irrigate based on soil moisture and crop need.";
    let irrigationType = "Monitor";

    if (rainNow > 2 || rainForecast >= 70) {
      irrigation =
        "Delay irrigation because rain is active or likely soon. Recheck soil moisture after the rain.";
      irrigationType = "Delay";
    } else if (soil.score < 70) {
      irrigation =
        "Check soil moisture before irrigating and correct nutrient or pH issues identified in the soil screening.";
      irrigationType = "Check first";
    } else if (temperature >= 32 && humidity < 70) {
      irrigation =
        "Check soil moisture early in the morning. Higher heat can increase water demand.";
      irrigationType = "Monitor closely";
    } else {
      irrigation =
        "No strong weather signal to irrigate immediately. Check soil moisture before watering.";
      irrigationType = "Check first";
    }

    let spraying = "Suitable only when foliage is dry and local conditions remain stable.";
    let sprayingType = "Monitor";

    if (wind > 25) {
      spraying =
        "Avoid spraying now because wind is high. Wait for calmer conditions to reduce spray drift.";
      sprayingType = "Avoid";
    } else if (rainNow > 0 || rainForecast >= 70) {
      spraying =
        "Avoid spraying before rain. Wait for a dry weather window and follow the product label.";
      sprayingType = "Delay";
    } else if (humidity > 85) {
      spraying =
        "Prefer a dry, well-ventilated window because very high humidity can increase disease risk.";
      sprayingType = "Caution";
    } else {
      spraying =
        "Weather is relatively suitable for spraying if the crop needs it. Follow the pesticide label and avoid strong wind.";
      sprayingType = "Suitable";
    }

    let fieldWork =
      "Good time for routine crop inspection and field maintenance.";

    if (rainNow > 2 || rainForecast >= 70) {
      fieldWork =
        "Prioritize drainage checks and crop inspection; postpone work that requires dry soil.";
    } else if (temperature > 35) {
      fieldWork =
        "Avoid heavy field work during the hottest hours and monitor crops for heat stress.";
    }

    return {
      cropName,
      irrigation,
      irrigationType,
      spraying,
      sprayingType,
      fieldWork,
      rainForecast,
      temperature,
      humidity,
      wind,
    };
  };

  const getSoilHealthAnalysis = () => {
    const n = soilData.nitrogen ? Number(soilData.nitrogen) : 72;
    const p = soilData.phosphorus ? Number(soilData.phosphorus) : 48;
    const k = soilData.potassium ? Number(soilData.potassium) : 64;
    const ph = soilData.ph ? Number(soilData.ph) : 6.7;

    let score = 100;
    const recommendations = [];

    if (n < 40) {
      score -= 15;
      recommendations.push("Nitrogen appears low. Consider a soil-test-based nitrogen plan.");
    } else if (n > 100) {
      score -= 10;
      recommendations.push("Nitrogen appears high. Avoid unnecessary nitrogen application.");
    }

    if (p < 20) {
      score -= 15;
      recommendations.push("Phosphorus appears low. Confirm with a soil test before applying fertilizer.");
    } else if (p > 80) {
      score -= 10;
      recommendations.push("Phosphorus appears high. Avoid adding phosphorus unless a soil test recommends it.");
    }

    if (k < 20) {
      score -= 15;
      recommendations.push("Potassium appears low. Consider a soil-test-based potassium plan.");
    } else if (k > 100) {
      score -= 10;
      recommendations.push("Potassium appears high. Avoid unnecessary potassium application.");
    }

    if (ph < 6) {
      score -= 15;
      recommendations.push("Soil is on the acidic side. Check local soil-test guidance before applying amendments.");
    } else if (ph > 7.5) {
      score -= 15;
      recommendations.push("Soil is on the alkaline side. Check local soil-test guidance before applying amendments.");
    }

    if (recommendations.length === 0) {
      recommendations.push("Soil values are within the reference ranges. Maintain balanced nutrition and continue periodic soil testing.");
    }

    return {
      n,
      p,
      k,
      ph,
      score: Math.max(0, score),
      recommendations,
    };
  };

  const getSoilStatus = (value, min, max) => {
    if (value < min) return "Low";
    if (value > max) return "High";
    return "Good";
  };

  const updateSoilValue = (field, value) => {
    setSoilData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setCropResult(null);
  };

  return (
    <div className="app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">🌱</div>

          <div>
            <h1>AgriSathi</h1>
            <p>AI Agriculture Intelligence</p>
          </div>
        </div>

        <div className="farmer-card">
          <div className="farmer-avatar">👨‍🌾</div>

          <div>
            <strong>Farmer Dashboard</strong>
            <p>Smart farming assistant</p>
          </div>
        </div>

        <nav className="navigation">
          {navItems.map((item) => (
            <button
              key={item}
              className={`nav-item ${
                activeTab === item ? "active" : ""
              }`}
              onClick={() => setActiveTab(item)}
            >
              <span className="nav-icon">
                {item === "Dashboard" && "⌂"}
                {item === "Crop Advisor" && "🌾"}
                {item === "Disease Doctor" && "🩺"}
                {item === "Weather" && "☁️"}
                {item === "Soil Health" && "🌍"}
                {item === "Regenerative Plan" && "♻️"}
              </span>

              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>Connected Agriculture</p>
          <strong>🌐 BRICS AgriN</strong>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        {/* TOPBAR */}
        <header className="topbar">
          <div className="topbar-left">
            <p>BRICS AgriN Initiative</p>
            <h2>{activeTab}</h2>
          </div>

          <div className="location-badge">
            📍 India • Maharashtra
          </div>
        </header>

        {/* ================= DASHBOARD ================= */}
        {activeTab === "Dashboard" && (
          <>
            <section className="hero">
              <div className="hero-content">
                <span className="hero-badge">
                  AI-POWERED FARMING
                </span>

                <h1>
                  Better decisions.
                  <br />
                  <span>Healthier crops.</span>
                </h1>

                <p>
                  AgriSathi combines weather intelligence, soil
                  health, crop insights and AI-powered
                  recommendations to help farmers make smarter
                  and more sustainable decisions.
                </p>

                <button
                  className="primary-btn"
                  onClick={() => setActiveTab("Crop Advisor")}
                >
                  🌾 Get Crop Recommendation →
                </button>
              </div>
            </section>

            <div className="section-heading">
              <div>
                <h3>Farm Overview</h3>
                <p>Live intelligence for your farm</p>
              </div>
            </div>

            <section className="metrics">
              <div className="metric-card">
                <div className="metric-icon">🌡️</div>
                <div className="metric-label">Temperature</div>
                <div className="metric-value">28°C</div>
                <div className="metric-status">
                  ● Ideal for current crop
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">💧</div>
                <div className="metric-label">Soil Moisture</div>
                <div className="metric-value">64%</div>
                <div className="metric-status">
                  ● Good moisture level
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">🌧️</div>
                <div className="metric-label">Rain Forecast</div>
                <div className="metric-value">32%</div>
                <div className="metric-status">
                  ● Next 24 hours
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">🌱</div>
                <div className="metric-label">Crop Health</div>
                <div className="metric-value">86%</div>
                <div className="metric-status">
                  ● Healthy condition
                </div>
              </div>
            </section>

            <div className="section-heading">
              <div>
                <h3>AI & Weather Intelligence</h3>
                <p>Insights to help you make better decisions</p>
              </div>
            </div>

            <section className="content-grid">
              <div className="card ai-card">
                <div className="card-header">
                  <div>
                    <span className="ai-label">
                      ✦ AI RECOMMENDATION
                    </span>
                    <h3>Today's Farm Advice</h3>
                  </div>

                  <span>94% confidence</span>
                </div>

                <p>
                  Soil moisture is currently healthy. Based on the
                  current weather conditions, consider delaying
                  irrigation for a few hours to reduce unnecessary
                  water usage.
                </p>

                <div className="confidence">
                  <span>AI confidence</span>
                  <strong>94%</strong>
                </div>

                <div className="progress">
                  <span style={{ width: "94%" }}></span>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <div>
                    <span>WEATHER INTELLIGENCE</span>
                    <h3>Next 5 Days</h3>
                  </div>

                  <span>☀️ 28°C</span>
                </div>

                <div className="weather-list">
                  <div className="weather-day">
                    <strong>Today</strong>
                    <div className="weather-icon">☀️</div>
                    <div className="weather-temp">28°</div>
                  </div>

                  <div className="weather-day">
                    <strong>Tue</strong>
                    <div className="weather-icon">⛅</div>
                    <div className="weather-temp">27°</div>
                  </div>

                  <div className="weather-day">
                    <strong>Wed</strong>
                    <div className="weather-icon">🌧️</div>
                    <div className="weather-temp">25°</div>
                  </div>

                  <div className="weather-day">
                    <strong>Thu</strong>
                    <div className="weather-icon">🌦️</div>
                    <div className="weather-temp">26°</div>
                  </div>

                  <div className="weather-day">
                    <strong>Fri</strong>
                    <div className="weather-icon">☀️</div>
                    <div className="weather-temp">29°</div>
                  </div>
                </div>
              </div>
            </section>

            <div className="section-heading">
              <div>
                <h3>Current Crop Status</h3>
                <p>AI-monitored crop health</p>
              </div>

              <button
                className="primary-btn"
                onClick={() => setActiveTab("Crop Advisor")}
              >
                Detailed Analysis →
              </button>
            </div>

            <section className="crop-grid">
              <div className="crop-card">
                <h4>🌾 Wheat</h4>
                <span className="crop-stage">
                  Growth stage: Flowering
                </span>

                <div className="progress">
                  <span style={{ width: "88%" }}></span>
                </div>

                <div className="health-score">
                  <span>Health score</span>
                  <strong>88%</strong>
                </div>
              </div>

              <div className="crop-card">
                <h4>🌽 Maize</h4>
                <span className="crop-stage">
                  Growth stage: Vegetative
                </span>

                <div className="progress">
                  <span style={{ width: "82%" }}></span>
                </div>

                <div className="health-score">
                  <span>Health score</span>
                  <strong>82%</strong>
                </div>
              </div>

              <div className="crop-card">
                <h4>🥬 Vegetables</h4>
                <span className="crop-stage">
                  Growth stage: Maturity
                </span>

                <div className="progress">
                  <span style={{ width: "68%" }}></span>
                </div>

                <div className="health-score">
                  <span>Health score</span>
                  <strong>68%</strong>
                </div>
              </div>
            </section>

            <section className="brics-card">
              <h3>🌐 BRICS AgriN</h3>
              <p>
                A connected agriculture intelligence layer designed
                to support climate-resilient farming and knowledge
                sharing across regions.
              </p>

              <div className="brics-tags">
                <span>AI Agriculture</span>
                <span>Climate Intelligence</span>
                <span>Soil Health</span>
                <span>Regenerative Farming</span>
              </div>
            </section>
          </>
        )}

        {/* ================= CROP ADVISOR ================= */}
        {activeTab === "Crop Advisor" && (
          <>
            <section className="feature-hero">
              <span className="hero-badge">
                AI CROP ADVISOR
              </span>

              <h1>
                Find the right crop
                <br />
                <span>for your field.</span>
              </h1>

              <p>
                Enter your soil nutrient values and pH level.
                AgriSathi will analyze the values and generate a
                crop recommendation.
              </p>
            </section>

            <div className="section-heading">
              <div>
                <h3>Soil Parameters</h3>
                <p>
                  Enter values from your soil test report
                </p>
              </div>
            </div>

            <section className="input-grid">
              <div className="input-card">
                <label>Nitrogen (N)</label>

                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 70"
                  value={soilData.nitrogen}
                  onChange={(e) =>
                    updateSoilValue(
                      "nitrogen",
                      e.target.value
                    )
                  }
                />

                <span>
                  Typical range: 40–100 kg/ha
                </span>
              </div>

              <div className="input-card">
                <label>Phosphorus (P)</label>

                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 45"
                  value={soilData.phosphorus}
                  onChange={(e) =>
                    updateSoilValue(
                      "phosphorus",
                      e.target.value
                    )
                  }
                />

                <span>
                  Typical range: 20–80 kg/ha
                </span>
              </div>

              <div className="input-card">
                <label>Potassium (K)</label>

                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 50"
                  value={soilData.potassium}
                  onChange={(e) =>
                    updateSoilValue(
                      "potassium",
                      e.target.value
                    )
                  }
                />

                <span>
                  Typical range: 20–100 kg/ha
                </span>
              </div>

              <div className="input-card">
                <label>Soil pH</label>

                <input
                  type="number"
                  min="0"
                  max="14"
                  step="0.1"
                  placeholder="e.g. 6.5"
                  value={soilData.ph}
                  onChange={(e) =>
                    updateSoilValue(
                      "ph",
                      e.target.value
                    )
                  }
                />

                <span>
                  Most crops prefer 6.0–7.5
                </span>
              </div>
            </section>

            <button
              className="primary-btn large"
              onClick={generateCropRecommendation}
            >
              ✦ Generate AI Recommendation
            </button>

            {cropResult && (
              <section className="crop-result">
                {cropResult.error ? (
                  <div className="result-error">
                    ⚠️ {cropResult.error}
                  </div>
                ) : (
                  <>
                    <div className="result-header">
                      <div>
                        <span className="hero-badge">
                          RECOMMENDED CROP
                        </span>

                        <h2>🌾 {cropResult.crop}</h2>
                      </div>

                      <div className="result-score">
                        <strong>
                          {cropResult.score}%
                        </strong>

                        <span>Suitability</span>
                      </div>
                    </div>

                    <p className="result-reason">
                      {cropResult.reason}
                    </p>

                    <div className="result-advice">
                      <strong>
                        🌱 Recommended next step
                      </strong>

                      <p>
                        Continue monitoring soil moisture and
                        weather conditions before irrigation or
                        fertilizer application. Use local
                        agricultural guidance before making major
                        farming decisions.
                      </p>
                    </div>
                  </>
                )}
              </section>
            )}
          </>
        )}

        {/* ================= DISEASE DOCTOR ================= */}
        {activeTab === "Disease Doctor" && (
          <section className="feature-page">
            <span className="hero-badge">
              AI DISEASE DOCTOR
            </span>

            <h1>
              Detect crop diseases
              <br />
              <span>before they spread.</span>
            </h1>

            <p>
              Upload a crop image for AI-based disease detection
              and treatment guidance.
            </p>

            <div className="upload-box">
              {!diseasePreview ? (
                <>
                  <div className="upload-icon">📷</div>

                  <h3>Upload Crop Image</h3>

                  <p>
                    JPG, JPEG or PNG • Maximum 5 MB
                  </p>

                  <label className="secondary-btn upload-label">
                    Choose Image

                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/jpg"
                      onChange={handleDiseaseImage}
                    />
                  </label>
                </>
              ) : (
                <div className="disease-uploaded">
                  <div className="image-preview-wrap">
                    <img
                      src={diseasePreview}
                      alt="Selected crop"
                      className="disease-preview"
                    />
                  </div>

                  <div className="uploaded-file">
                    <strong>{diseaseImage?.name}</strong>

                    <span>
                      {(
                        diseaseImage?.size /
                        (1024 * 1024)
                      ).toFixed(2)}{" "}
                      MB
                    </span>
                  </div>

                  <div className="disease-actions">
                    <button
                      className="primary-btn"
                      onClick={analyzeDiseaseImage}
                      disabled={isAnalyzing}
                    >
                      {isAnalyzing
                        ? "Analyzing image..."
                        : "✦ Analyze Crop Image"}
                    </button>

                    <button
                      className="secondary-btn"
                      onClick={clearDiseaseImage}
                      disabled={isAnalyzing}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}

              {diseaseResult?.type === "error" && (
                <div className="result-error disease-message">
                  ⚠️ {diseaseResult.message}
                </div>
              )}
            </div>

            {/* ================= AI RESULT ================= */}
            {diseaseResult?.type === "success" && (
              <section className="disease-result">

                {/* RESULT HEADER */}
                <div className="result-header">
                  <div>
                    <span className="hero-badge">
                      IMAGE ANALYSIS
                    </span>

                    <h2>
                      🌿 {diseaseResult.disease}
                    </h2>
                  </div>

                  <div className="result-score">
                    <strong>
                      {diseaseResult.confidence}%
                    </strong>

                    <span>AI Confidence</span>
                  </div>
                </div>

                {/* UNCERTAINTY WARNING */}
                {diseaseResult.uncertain && (
                  <div className="result-warning">
                    ⚠️ The AI is not fully confident in this
                    assessment. Please verify the condition with
                    a qualified agricultural expert.
                  </div>
                )}

                {/* PROBLEM */}
                <div className="ai-result-card">
                  <div className="ai-result-icon">🔴</div>

                  <div>
                    <span className="ai-result-label">
                      PROBLEM DETECTED
                    </span>

                    <h3>{diseaseResult.problem}</h3>
                  </div>
                </div>

                {/* SYMPTOMS */}
                <div className="ai-result-card">
                  <div className="ai-result-icon">👀</div>

                  <div className="ai-result-content">
                    <span className="ai-result-label">
                      VISIBLE SYMPTOMS
                    </span>

                    {diseaseResult.symptoms.length > 0 ? (
                      <ul>
                        {diseaseResult.symptoms.map(
                          (symptom, index) => (
                            <li key={index}>
                              {symptom}
                            </li>
                          )
                        )}
                      </ul>
                    ) : (
                      <p>
                        No specific visible symptoms were
                        returned by the AI.
                      </p>
                    )}
                  </div>
                </div>

                {/* CAUSE */}
                <div className="ai-result-card">
                  <div className="ai-result-icon">🦠</div>

                  <div>
                    <span className="ai-result-label">
                      POSSIBLE CAUSE
                    </span>

                    <p className="ai-result-text">
                      {diseaseResult.cause}
                    </p>
                  </div>
                </div>

                {/* TREATMENT */}
                <div className="ai-result-card">
                  <div className="ai-result-icon">🛠️</div>

                  <div className="ai-result-content">
                    <span className="ai-result-label">
                      RECOMMENDED ACTION
                    </span>

                    {diseaseResult.treatment.length > 0 ? (
                      <ul>
                        {diseaseResult.treatment.map(
                          (item, index) => (
                            <li key={index}>
                              {item}
                            </li>
                          )
                        )}
                      </ul>
                    ) : (
                      <p>
                        No specific management steps were
                        returned.
                      </p>
                    )}
                  </div>
                </div>

                {/* PREVENTION */}
                <div className="ai-result-card">
                  <div className="ai-result-icon">🛡️</div>

                  <div className="ai-result-content">
                    <span className="ai-result-label">
                      PREVENTION
                    </span>

                    {diseaseResult.prevention.length > 0 ? (
                      <ul>
                        {diseaseResult.prevention.map(
                          (item, index) => (
                            <li key={index}>
                              {item}
                            </li>
                          )
                        )}
                      </ul>
                    ) : (
                      <p>
                        No specific prevention tips were
                        returned.
                      </p>
                    )}
                  </div>
                </div>

                {/* CONFIDENCE */}
                <div className="ai-confidence-box">
                  <div className="confidence">
                    <span>AI confidence</span>

                    <strong>
                      {diseaseResult.confidence}%
                    </strong>
                  </div>

                  <div className="progress">
                    <span
                      style={{
                        width: `${diseaseResult.confidence}%`,
                      }}
                    ></span>
                  </div>
                </div>

                {/* DISCLAIMER */}
                <div className="result-advice">
                  <strong>🌱 AI guidance</strong>

                  <p>
                    This is an AI-based visual assessment and
                    should not replace professional agricultural
                    advice. For serious crop damage or chemical
                    treatment decisions, consult a qualified local
                    agricultural expert or KVK.
                  </p>
                </div>
              </section>
            )}
          </section>
        )}

        {/* ================= WEATHER ================= */}
        {activeTab === "Weather" && (
          <section className="feature-page">
            <span className="hero-badge">
              LIVE WEATHER INTELLIGENCE
            </span>

            <h1>
              Weather-aware
              <br />
              <span>farming decisions.</span>
            </h1>

            <p>
              Get live weather conditions and a 5-day forecast to
              plan irrigation, spraying, harvesting and other farm
              activities.
            </p>

            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
                marginTop: "28px",
                marginBottom: "24px",
              }}
            >
              <input
                type="text"
                placeholder="Enter your city e.g. Pune"
                value={weatherCity}
                onChange={(event) =>
                  setWeatherCity(event.target.value)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    searchWeatherCity();
                  }
                }}
                style={{
                  flex: "1 1 280px",
                  minWidth: "240px",
                  padding: "15px 18px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  background: "rgba(255,255,255,0.04)",
                  color: "inherit",
                  fontSize: "16px",
                  outline: "none",
                }}
              />

              <button
                className="primary-btn"
                onClick={searchWeatherCity}
                disabled={weatherLoading}
              >
                {weatherLoading
                  ? "Loading..."
                  : "🔎 Search Weather"}
              </button>

              <button
                className="secondary-btn"
                onClick={useCurrentWeatherLocation}
                disabled={
                  weatherLocationLoading || weatherLoading
                }
              >
                {weatherLocationLoading
                  ? "Finding..."
                  : "📍 Use My Location"}
              </button>
            </div>

            {weatherError && (
              <div
                className="result-error disease-message"
                style={{ marginBottom: "24px" }}
              >
                ⚠️ {weatherError}
              </div>
            )}

            {weatherData && weatherLocation && (
              <>
                <div
                  className="soil-source-note"
                  style={{ marginBottom: "24px" }}
                >
                  <span>Weather location</span>
                  <strong>
                    📍 {weatherLocation.name}
                  </strong>
                </div>

                <div className="weather-main-card">
                  <div>
                    <span>Current condition</span>

                    <strong>
                      {getWeatherDescription(
                        weatherData.current.weather_code
                      ).icon}{" "}
                      {Math.round(
                        weatherData.current.temperature_2m
                      )}
                      °C
                    </strong>

                    <p>
                      {getWeatherDescription(
                        weatherData.current.weather_code
                      ).text}
                    </p>
                  </div>

                  <div className="weather-details">
                    <span>
                      Humidity{" "}
                      <b>
                        {weatherData.current.relative_humidity_2m}%
                      </b>
                    </span>

                    <span>
                      Rain now{" "}
                      <b>
                        {weatherData.current.rain} mm
                      </b>
                    </span>

                    <span>
                      Wind{" "}
                      <b>
                        {weatherData.current.wind_speed_10m}{" "}
                        km/h
                      </b>
                    </span>
                  </div>
                </div>

                <div
                  className="result-advice"
                  style={{ marginTop: "24px" }}
                >
                  <strong>
                    🌱 AI Farm Weather Advice
                  </strong>

                  <p>{getWeatherFarmAdvice()}</p>
                </div>

                <div
                  className="result-advice"
                  style={{ marginTop: "24px" }}
                >
                  <strong>🌾 Select your crop</strong>
                  <p style={{ margin: "8px 0 14px" }}>
                    Choose the crop you are currently growing so the farm decisions are personalized.
                  </p>
                  <select
                    value={selectedCrop}
                    onChange={(event) => setSelectedCrop(event.target.value)}
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      borderRadius: "12px",
                      border: "1px solid rgba(255,255,255,0.12)",
                      background: "#0b1d16",
                      color: "inherit",
                      fontSize: "16px",
                      outline: "none",
                    }}
                  >
                    <option value="Wheat">🌾 Wheat</option>
                    <option value="Rice">🌾 Rice</option>
                    <option value="Maize">🌽 Maize</option>
                    <option value="Cotton">🌿 Cotton</option>
                    <option value="Potato">🥔 Potato</option>
                    <option value="Tomato">🍅 Tomato</option>
                    <option value="Millet">🌱 Millet</option>
                    <option value="Soybean">🌱 Soybean</option>
                  </select>
                </div>

                {getFarmDecision() && (
                  <div
                    className="result-advice"
                    style={{ marginTop: "24px" }}
                  >
                    <strong>
                      🌾 Smart Farm Decision — {getFarmDecision().cropName}
                    </strong>

                    <p style={{ marginBottom: "18px" }}>
                      Weather + soil screening combined for a quick farm-planning check.
                    </p>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                        gap: "14px",
                      }}
                    >
                      <div className="weather-day" style={{ minHeight: "auto" }}>
                        <strong>💧 Irrigation</strong>
                        <p style={{ margin: "10px 0 8px" }}>
                          <b>{getFarmDecision().irrigationType}</b>
                        </p>
                        <small>{getFarmDecision().irrigation}</small>
                      </div>

                      <div className="weather-day" style={{ minHeight: "auto" }}>
                        <strong>🧴 Spraying</strong>
                        <p style={{ margin: "10px 0 8px" }}>
                          <b>{getFarmDecision().sprayingType}</b>
                        </p>
                        <small>{getFarmDecision().spraying}</small>
                      </div>

                      <div className="weather-day" style={{ minHeight: "auto" }}>
                        <strong>🚜 Field Work</strong>
                        <p style={{ margin: "10px 0 8px" }}>
                          <b>Plan</b>
                        </p>
                        <small>{getFarmDecision().fieldWork}</small>
                      </div>
                    </div>

                    <small
                      style={{
                        display: "block",
                        marginTop: "16px",
                        opacity: 0.7,
                      }}
                    >
                      Forecast rain probability checked: {getFarmDecision().rainForecast}% · Current humidity: {getFarmDecision().humidity}% · Wind: {getFarmDecision().wind} km/h
                    </small>
                  </div>
                )}

                <div
                  className="section-heading"
                  style={{ marginTop: "30px" }}
                >
                  <div>
                    <h3>5-Day Forecast</h3>
                    <p>
                      Plan farm activities using upcoming
                      weather conditions.
                    </p>
                  </div>
                </div>

                <div className="weather-list">
                  {weatherData.daily.time.map(
                    (date, index) => {
                      const description =
                        getWeatherDescription(
                          weatherData.daily.weather_code[index]
                        );

                      return (
                        <div
                          className="weather-day"
                          key={date}
                          style={{ minHeight: "150px" }}
                        >
                          <strong>
                            {getWeatherDayName(
                              date,
                              index
                            )}
                          </strong>

                          <div className="weather-icon">
                            {description.icon}
                          </div>

                          <div className="weather-temp">
                            {Math.round(
                              weatherData.daily
                                .temperature_2m_max[index]
                            )}
                            °
                          </div>

                          <small style={{ opacity: 0.7 }}>
                            Min{" "}
                            {Math.round(
                              weatherData.daily
                                .temperature_2m_min[index]
                            )}
                            °
                          </small>

                          <small
                            style={{
                              opacity: 0.8,
                              marginTop: "5px",
                            }}
                          >
                            🌧️{" "}
                            {weatherData.daily
                              .precipitation_probability_max[index]}
                            %
                          </small>
                        </div>
                      );
                    }
                  )}
                </div>
              </>
            )}

            {!weatherData &&
              !weatherLoading &&
              !weatherError && (
                <div
                  className="result-advice"
                  style={{ marginTop: "30px" }}
                >
                  <strong>
                    📍 Choose your farm location
                  </strong>

                  <p>
                    Enter your city above or allow location
                    access to see live weather and farming
                    guidance.
                  </p>
                </div>
              )}
          </section>
        )}

        {/* ================= SOIL HEALTH ================= */}
        {activeTab === "Soil Health" && (
          <section className="feature-page">
            <span className="hero-badge">
              SOIL HEALTH
            </span>

            <h1>
              Understand what
              <br />
              <span>your soil needs.</span>
            </h1>

            <p>
              Monitor important soil indicators and move toward
              healthier and more sustainable farming practices.
            </p>

            <div className="soil-source-note">
              {soilData.nitrogen &&
              soilData.phosphorus &&
              soilData.potassium &&
              soilData.ph ? (
                <>
                  <span>Latest Crop Advisor values</span>
                  <strong>
                    Using your entered soil test data
                  </strong>
                </>
              ) : (
                <>
                  <span>Soil test status</span>
                  <strong>
                    Enter values in Crop Advisor to connect your
                    latest test.
                  </strong>
                </>
              )}
            </div>

            {(() => {
              const soilAnalysis = getSoilHealthAnalysis();

              return (
                <>
                  <div className="soil-grid">
                    <div className="soil-card">
                      <span>Nitrogen</span>
                      <strong>{soilAnalysis.n}</strong>
                      <small>kg/ha • {getSoilStatus(soilAnalysis.n, 40, 100)}</small>
                    </div>

                    <div className="soil-card">
                      <span>Phosphorus</span>
                      <strong>{soilAnalysis.p}</strong>
                      <small>kg/ha • {getSoilStatus(soilAnalysis.p, 20, 80)}</small>
                    </div>

                    <div className="soil-card">
                      <span>Potassium</span>
                      <strong>{soilAnalysis.k}</strong>
                      <small>kg/ha • {getSoilStatus(soilAnalysis.k, 20, 100)}</small>
                    </div>

                    <div className="soil-card">
                      <span>pH Level</span>
                      <strong>{soilAnalysis.ph}</strong>
                      <small>pH • {getSoilStatus(soilAnalysis.ph, 6, 7.5)}</small>
                    </div>
                  </div>

                  <div className="result-advice" style={{ marginTop: "24px" }}>
                    <div className="confidence">
                      <span>🌱 Soil health screening score</span>
                      <strong>{soilAnalysis.score}%</strong>
                    </div>

                    <div className="progress" style={{ marginTop: "10px" }}>
                      <span style={{ width: `${soilAnalysis.score}%` }}></span>
                    </div>

                    <strong style={{ display: "block", marginTop: "20px" }}>
                      Practical soil guidance
                    </strong>

                    <ul>
                      {soilAnalysis.recommendations.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>

                    <p style={{ marginTop: "14px", opacity: 0.8 }}>
                      This is a simple screening based on the entered values, not a laboratory soil diagnosis.
                    </p>
                  </div>
                </>
              );
            })()}
          </section>
        )}

        {/* ================= REGENERATIVE ================= */}
        {activeTab === "Regenerative Plan" && (
          <section className="feature-page">
            <span className="hero-badge">
              REGENERATIVE AGRICULTURE
            </span>

            <h1>
              Build a healthier
              <br />
              <span>farm ecosystem.</span>
            </h1>

            <p>
              Follow practical recommendations that improve soil
              health, conserve resources and support sustainable
              food production.
            </p>

            <div className="regenerative-list">
              <div>
                <span>01</span>

                <div>
                  <h3>
                    Reduce unnecessary irrigation
                  </h3>

                  <p>
                    Use soil moisture and weather conditions
                    to avoid overwatering.
                  </p>
                </div>
              </div>

              <div>
                <span>02</span>

                <div>
                  <h3>
                    Improve soil organic matter
                  </h3>

                  <p>
                    Encourage composting, residue management
                    and soil-friendly practices.
                  </p>
                </div>
              </div>

              <div>
                <span>03</span>

                <div>
                  <h3>
                    Diversify crop planning
                  </h3>

                  <p>
                    Use crop rotation and diversified planting
                    to improve long-term soil resilience.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;