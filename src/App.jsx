import { useState, useEffect } from "react";
import "./App.css";
import SmartAdvisory from "./SmartAdvisory";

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
  const [language, setLanguage] = useState("en");
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const translations = {
    en: {
      tagline: "AI Agriculture Intelligence",
      initiative: "BRICS AgriN Initiative",
      farmerDashboard: "Farmer Dashboard",
      smartAssistant: "Smart farming assistant",
      nav: {
        "Dashboard": "Dashboard",
        "Crop Advisor": "Crop Advisor",
        "Disease Doctor": "Disease Doctor",
        "Weather": "Weather",
        "Soil Health": "Soil Health",
        "Regenerative Plan": "Regenerative Plan",
      },
      heroBadge: "AI-POWERED FARMING",
      heroH1: "Better decisions.",
      heroH1Span: "Healthier crops.",
      heroDesc: "AgriSathi combines weather intelligence, soil health, crop insights and AI-powered recommendations to help farmers make smarter and more sustainable decisions.",
      heroBtn: "🌾 Get Crop Recommendation →",
      farmOverview: "Farm Overview",
      liveIntelligence: "Live intelligence for your farm",
      metrics: {
        temp: "Temperature",
        soilScore: "Soil Health Score",
        rainForecast: "Rain Forecast",
        activeCrop: "Active Crop",
      },
      aiAdviceTitle: "Today's Farm Advice",
      next5Days: "Next 5 Days",
      currentCropStatus: "Current Crop Status",
      detailedAnalysis: "Detailed Analysis →",
      shareBtn: "Share Advisory",
    },
    hi: {
      tagline: "एआई कृषि बुद्धिमत्ता",
      initiative: "ब्रिक्स एग्री-एन पहल",
      farmerDashboard: "किसान डैशबोर्ड",
      smartAssistant: "स्मार्ट कृषि सहायक",
      nav: {
        "Dashboard": "डैशबोर्ड",
        "Crop Advisor": "फसल सलाहकार",
        "Disease Doctor": "रोग निदान (AI डॉक्टर)",
        "Weather": "मौसम",
        "Soil Health": "मृदा स्वास्थ्य",
        "Regenerative Plan": "पुनर्योजी योजना",
      },
      heroBadge: "एआई-संचालित स्मार्ट खेती",
      heroH1: "बेहतर निर्णय।",
      heroH1Span: "स्वस्थ फसलें।",
      heroDesc: "एग्रीसाथी मौसम की जानकारी, मिट्टी का स्वास्थ्य और एआई सलाह को जोड़कर किसानों को अधिक पैदावार और टिकाऊ खेती में मदद करता है।",
      heroBtn: "🌾 फसल सिफारिश प्राप्त करें →",
      farmOverview: "खेत की संपूर्ण जानकारी",
      liveIntelligence: "आपके खेत के लिए लाइव जानकारी",
      metrics: {
        temp: "तापमान",
        soilScore: "मिट्टी स्वास्थ्य स्कोर",
        rainForecast: "बारिश का अनुमान",
        activeCrop: "वर्तमान फसल",
      },
      aiAdviceTitle: "आज की कृषि सलाह",
      next5Days: "अगले 5 दिनों का मौसम",
      currentCropStatus: "फसल स्वास्थ्य स्थिति",
      detailedAnalysis: "विस्तृत विश्लेषण →",
      shareBtn: "सलाह शेयर करें",
    },
    mr: {
      tagline: "एआय कृषी बुद्धिमत्ता",
      initiative: "ब्रिक्स ॲग्री-एन उपक्रम",
      farmerDashboard: "शेतकरी डॅशबोर्ड",
      smartAssistant: "स्मार्ट शेती सहाय्यक",
      nav: {
        "Dashboard": "डॅशबोर्ड",
        "Crop Advisor": "पीक सल्लागार",
        "Disease Doctor": "रोग निदान (AI डॉक्टर)",
        "Weather": "हवामान",
        "Soil Health": "मातीचे आरोग्य",
        "Regenerative Plan": "पुनरुत्पादक शेती",
      },
      heroBadge: "एआय-सक्षम स्मार्ट शेती",
      heroH1: "उत्कृष्ट निर्णय.",
      heroH1Span: "निरोगी पिके.",
      heroDesc: "अॅग्रीसाथी हवामान अंदाज, मातीचे आरोग्य आणि एआय शिफारशी एकत्र करून शेतकऱ्यांना अधिक उत्पादन आणि शाश्वत शेतीसाठी मदत करते.",
      heroBtn: "🌾 पीक शिफारस मिळवा →",
      farmOverview: "शेताचा आढावा",
      liveIntelligence: "तुमच्या शेतासाठी थेट माहिती",
      metrics: {
        temp: "तापमान",
        soilScore: "माती आरोग्य गुण",
        rainForecast: "पावसाचा अंदाज",
        activeCrop: "सध्याचे पीक",
      },
      aiAdviceTitle: "आजचा शेती सल्ला",
      next5Days: "पुढील ५ दिवसांचे हवामान",
      currentCropStatus: "सध्याची पीक स्थिती",
      detailedAnalysis: "सविस्तर विश्लेषण →",
      shareBtn: "सल्ला शेअर करा",
    },
  };

  const t = translations[language] || translations.en;

  const generateShareText = () => {
    const loc = weatherLocation?.name || "India • Maharashtra";
    const temp = weatherData?.current ? `${Math.round(weatherData.current.temperature_2m)}°C` : "28°C";
    const rain = weatherData?.daily?.precipitation_probability_max?.[0] !== undefined ? weatherData.daily.precipitation_probability_max[0] : 32;
    const soilScore = getSoilHealthAnalysis().score;
    const crop = selectedCrop || "Wheat";

    return `🌱 *AgriSathi AI Farm Advisory Report*
📍 *Location:* ${loc}
🌾 *Target Crop:* ${crop}
🌡️ *Temperature:* ${temp} | 🌧️ *Rain Forecast:* ${rain}%
🌍 *Soil Health Score:* ${soilScore}%
💡 *Today's Guidance:* ${getWeatherFarmAdvice()}

✨ Generated with AgriSathi — AI Agriculture Platform`;
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(generateShareText());
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  };

  const handleCopyReport = () => {
    navigator.clipboard.writeText(generateShareText());
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2500);
  };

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

      const apiUrl = import.meta.env.VITE_API_URL
        ? `${import.meta.env.VITE_API_URL}/api/analyze-crop`
        : window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
          ? "http://localhost:5000/api/analyze-crop"
          : "/api/analyze-crop";

      const response = await fetch(apiUrl, {
        method: "POST",
        body: formData,
      });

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

      let friendlyMessage = error.message || "Could not connect to the AgriSathi AI backend. Make sure the server is running on port 5000.";
      try {
        const parsed = JSON.parse(friendlyMessage);
        if (parsed?.error?.message) {
          friendlyMessage = parsed.error.message;
        }
      } catch {}

      setDiseaseResult({
        type: "error",
        message: friendlyMessage,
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

  useEffect(() => {
    let isMounted = true;
    const fetchInitialWeather = async () => {
      try {
        const url =
          "https://api.open-meteo.com/v1/forecast" +
          "?latitude=18.5204&longitude=73.8567" +
          "&current=temperature_2m,relative_humidity_2m,precipitation,rain,weather_code,wind_speed_10m" +
          "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum" +
          "&forecast_days=5&timezone=auto";

        const response = await fetch(url);
        if (!response.ok) return;
        const data = await response.json();
        if (isMounted) {
          setWeatherLocation({
            name: "Pune, Maharashtra",
            latitude: 18.5204,
            longitude: 73.8567,
          });
          setWeatherData(data);
        }
      } catch (err) {
        console.error("Initial weather load:", err);
      }
    };

    fetchInitialWeather();
    return () => {
      isMounted = false;
    };
  }, []);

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

  const getRegenerativePlan = () => {
    const currentCrop = selectedCrop || cropResult?.crop || "Wheat";
    const soil = getSoilHealthAnalysis();

    const cropPlans = {
      Wheat: [
        {
          stage: "Pre-Sowing & Soil Prep",
          title: "Zero-Tillage & Residue Retention",
          desc: "Retain previous crop residues using Happy Seeder / Super Seeder. Minimizing tillage conserves up to 25% soil moisture and builds topsoil organic carbon.",
          impact: "Moisture + Carbon",
        },
        {
          stage: "In-Crop Management",
          title: "Precision Micro-Irrigation & Neem-Coated Urea",
          desc: "Schedule irrigation based on weather forecasts, targeting critical root initiation. Split nitrogen application with neem-coated urea or bio-fertilizers to prevent leaching.",
          impact: "Nutrient Efficiency",
        },
        {
          stage: "Crop Rotation & Recovery",
          title: "Summer Legume Intercropping (Moong/Urad)",
          desc: "Introduce short-duration pulses (e.g. green gram) immediately after wheat harvest to naturally fix atmospheric nitrogen and enrich soil biodiversity.",
          impact: "Natural N-Fixation",
        },
      ],
      Rice: [
        {
          stage: "Pre-Sowing & Green Manuring",
          title: "Dhaincha (Sesbania) Pre-Puddling Integration",
          desc: "Incorporate 45-day-old green manure crop into soil before transplanting. Adds 60–80 kg/ha natural organic nitrogen and improves soil microbial activity.",
          impact: "Organic Nitrogen",
        },
        {
          stage: "Water Management",
          title: "Alternate Wetting and Drying (AWD)",
          desc: "Allow field water to drop naturally before re-flooding rather than continuous submergence. Reduces methane emissions by 40% and saves 30% irrigation water.",
          impact: "Water & Methane Cut",
        },
        {
          stage: "Bio-Fertilization",
          title: "Azolla & Blue-Green Algae Inoculation",
          desc: "Introduce Azolla bio-fertilizer in standing water to suppress weed growth while synthesizing supplemental nitrogen for the crop.",
          impact: "Weed & Nutrient Boost",
        },
      ],
      Maize: [
        {
          stage: "Field Preparation",
          title: "Permanent Bed Planting & Residue Mulching",
          desc: "Plant maize on raised beds with straw mulch. Reduces root waterlogging risks during heavy monsoon rains and minimizes soil erosion.",
          impact: "Erosion Control",
        },
        {
          stage: "Intercropping Strategy",
          title: "Maize + Cowpea / Soybean Relay Intercropping",
          desc: "Intercrop with legume rows (2:1 or 1:1 ratio) to provide ground canopy cover, suppress weeds, and supply auxiliary biological nitrogen.",
          impact: "Biomass & Pulses",
        },
        {
          stage: "Integrated Pest Management",
          title: "Biological Fall Armyworm Management",
          desc: "Deploy Trichogramma egg parasitoid cards and neem oil sprays instead of harsh synthetic pesticides to protect beneficial pollinators and soil fauna.",
          impact: "Ecological Balance",
        },
      ],
      Cotton: [
        {
          stage: "Pest Defense & Biodiversity",
          title: "Marigold & Castor Trap Cropping",
          desc: "Plant border rows of marigold and castor to attract bollworms and spodoptera away from the primary cotton crop, reducing chemical sprays by 40%.",
          impact: "Natural Pest Buffer",
        },
        {
          stage: "Soil & Water Conservation",
          title: "Subsurface Drip with Liquid Bio-Fertilizers",
          desc: "Implement targeted drip fertigation delivering organic jeevamrut and humic acids directly to the root zone, preventing soil crusting.",
          impact: "Root Health",
        },
        {
          stage: "Post-Harvest Care",
          title: "Cotton Stalk Biochar Conversion & Soil Amendment",
          desc: "Avoid open stalk burning. Convert stalks to biochar or compost back into the soil to lock stable carbon into the ground for decades.",
          impact: "Carbon Sequestration",
        },
      ],
      Potato: [
        {
          stage: "Soil Inoculation",
          title: "Trichoderma & Rhizosphere Bio-Priming",
          desc: "Treat seed tubers with Trichoderma viride and Pseudomonas fluorescens to prevent soil-borne fungal pathogens naturally.",
          impact: "Pathogen Defense",
        },
        {
          stage: "Moisture & Tuber Care",
          title: "Organic Straw Mulching",
          desc: "Apply straw mulch across furrows to maintain optimal soil temperature, conserve moisture, and prevent greening of developing tubers.",
          impact: "Tuber Quality",
        },
        {
          stage: "Post-Harvest Rotation",
          title: "Brassica Bio-Fumigation Rotation",
          desc: "Rotate with mustard or radish cover crops to naturally bio-fumigate the soil against nematodes and fungal spores.",
          impact: "Soil Rejuvenation",
        },
      ],
      Tomato: [
        {
          stage: "Nursery & Root Zone",
          title: "Arbuscular Mycorrhizal Fungi (AMF) Inoculation",
          desc: "Incorporate mycorrhizae into root zones to amplify root surface area and enhance phosphorus absorption from native soil reserves.",
          impact: "Phosphorus Uptake",
        },
        {
          stage: "Ground & Canopy Health",
          title: "Silver-Black Biodegradable Mulch with Drip",
          desc: "Conserves soil humidity, prevents soil-splash leaf diseases, and deters sucking pests with reflected light.",
          impact: "Disease Reduction",
        },
        {
          stage: "Soil Care",
          title: "Composted Farmyard Manure & Vermiwash Foliar",
          desc: "Apply vermicompost and fermented vermiwash foliar sprays for micronutrient supply and robust vegetative vigor.",
          impact: "Organic Vitality",
        },
      ],
      Millet: [
        {
          stage: "Dryland Water Prep",
          title: "Contour Bunding & Rainwater In-Situ Harvesting",
          desc: "Prepare fields with broad bed furrows and contour lines to catch and store every millimeter of rainfall in the root zone.",
          impact: "Rainwater Maximization",
        },
        {
          stage: "Bio-Inoculation",
          title: "Azospirillum & Phosphobacteria Seed Priming",
          desc: "Coat seeds with beneficial drought-tolerant bacterial strains to boost seedling emergence and drought resilience.",
          impact: "Drought Tolerance",
        },
        {
          stage: "Mixed Farming",
          title: "Millet + Pigeonpea Diversified Cropping",
          desc: "Cultivate mixed stands with deep-rooted pigeonpea to mine nutrients from deeper soil layers while millets feed shallow zones.",
          impact: "Dual Security",
        },
      ],
      Soybean: [
        {
          stage: "Seed Inoculation",
          title: "Bradyrhizobium Japonicum Nodulation Priming",
          desc: "Inoculate seeds with species-specific Bradyrhizobium to ensure rapid pink active root nodule formation for maximal atmospheric N-fixation.",
          impact: "High Nodulation",
        },
        {
          stage: "Soil Management",
          title: "Ridge & Furrow Planting System",
          desc: "Facilitates rapid drainage during excess rains while conserving moisture during dry spells, preventing root rot.",
          impact: "Drainage & Moisture",
        },
        {
          stage: "Crop Cycle",
          title: "Zero-Tillage Wheat / Chickpea Follow-up",
          desc: "Directly drill the subsequent rabi crop into standing soybean stubble to exploit residual biological nitrogen and moisture.",
          impact: "Residual Fertility",
        },
      ],
    };

    const specificPractices = cropPlans[currentCrop] || cropPlans.Wheat;
    const soilPractices = [];

    if (soil.ph < 6.0) {
      soilPractices.push({
        stage: "Soil Correction",
        title: "Agricultural Lime & Organic Compost Amendment",
        desc: "Soil is acidic (pH < 6.0). Apply agricultural lime or dolomite alongside well-decomposed compost to gently balance acidity and unlock tied-up phosphorus.",
        impact: "pH Neutralization",
      });
    } else if (soil.ph > 7.5) {
      soilPractices.push({
        stage: "Soil Correction",
        title: "Gypsum Application & Green Manuring",
        desc: "Soil is alkaline (pH > 7.5). Incorporate agricultural gypsum and Sesbania green manure to displace excess sodium and enhance micronutrient availability.",
        impact: "Alkalinity Relief",
      });
    }

    if (soil.n < 50 || soil.score < 80) {
      soilPractices.push({
        stage: "Organic Carbon",
        title: "Farmyard Manure / Vermicompost Enrichment",
        desc: "Enhance soil organic carbon with 4–5 tonnes/acre of seasoned farmyard manure or fortified vermicompost before the main season.",
        impact: "Microbial Boost",
      });
    }

    return {
      crop: currentCrop,
      practices: [...specificPractices, ...soilPractices],
    };
  };

  return (
    <div className="app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">🌱</div>

          <div>
            <h1>AgriSathi</h1>
            <p>{t.tagline}</p>
          </div>
        </div>

        <div className="farmer-card">
          <div className="farmer-avatar">👨‍🌾</div>

          <div>
            <strong>{t.farmerDashboard}</strong>
            <p>{t.smartAssistant}</p>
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

              {t.nav[item] || item}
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
            <p>{t.initiative}</p>
            <h2>{t.nav[activeTab] || activeTab}</h2>
          </div>

          <div className="topbar-right" style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            {/* Language Switcher */}
            <div className="lang-switcher">
              <button
                className={`lang-btn ${language === "en" ? "active" : ""}`}
                onClick={() => setLanguage("en")}
              >
                English
              </button>
              <button
                className={`lang-btn ${language === "hi" ? "active" : ""}`}
                onClick={() => setLanguage("hi")}
              >
                हिन्दी
              </button>
              <button
                className={`lang-btn ${language === "mr" ? "active" : ""}`}
                onClick={() => setLanguage("mr")}
              >
                मराठी
              </button>
            </div>

            {/* Share CTA */}
            <button
              className="share-trigger-btn"
              onClick={() => setShowShareModal(true)}
              title="Share Advisory Report"
            >
              📲 {t.shareBtn}
            </button>

            <div className="location-badge">
              📍 {weatherLocation?.name || "India • Maharashtra"}
            </div>
          </div>
        </header>

        {/* ================= DASHBOARD ================= */}
        {activeTab === "Dashboard" && (
          <>
            <section className="hero">
              <div className="hero-content">
                <span className="hero-badge">
                  {t.heroBadge}
                </span>

                <h1>
                  {t.heroH1}
                  <br />
                  <span>{t.heroH1Span}</span>
                </h1>

                <p>
                  {t.heroDesc}
                </p>

                <button
                  className="primary-btn"
                  onClick={() => setActiveTab("Crop Advisor")}
                >
                  {t.heroBtn}
                </button>
              </div>
            </section>

            <div className="section-heading">
              <div>
                <h3>{t.farmOverview}</h3>
                <p>{t.liveIntelligence} {weatherLocation ? `(${weatherLocation.name})` : ""}</p>
              </div>
            </div>

            <section className="metrics">
              <div className="metric-card">
                <div className="metric-icon">🌡️</div>
                <div className="metric-label">{t.metrics.temp}</div>
                <div className="metric-value">
                  {weatherData?.current
                    ? `${Math.round(weatherData.current.temperature_2m)}°C`
                    : "28°C"}
                </div>
                <div className="metric-status">
                  ● {weatherData?.current
                    ? getWeatherDescription(weatherData.current.weather_code).text
                    : "Ideal for current crop"}
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">💧</div>
                <div className="metric-label">{t.metrics.soilScore}</div>
                <div className="metric-value">{getSoilHealthAnalysis().score}%</div>
                <div className="metric-status">
                  ● {getSoilHealthAnalysis().score >= 80 ? "Optimal nutrient balance" : "Check recommendations"}
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">🌧️</div>
                <div className="metric-label">{t.metrics.rainForecast}</div>
                <div className="metric-value">
                  {weatherData?.daily?.precipitation_probability_max?.[0] !== undefined
                    ? `${weatherData.daily.precipitation_probability_max[0]}%`
                    : "32%"}
                </div>
                <div className="metric-status">
                  ● {weatherData?.current?.rain > 0 ? "Rain active now" : "Next 24 hours"}
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-icon">🌱</div>
                <div className="metric-label">{t.metrics.activeCrop} ({selectedCrop})</div>
                <div className="metric-value">
                  {cropResult?.score ? `${cropResult.score}%` : "88%"}
                </div>
                <div className="metric-status">
                  ● {cropResult?.crop ? `${cropResult.crop} suitability` : "Healthy condition"}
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
                    <h3>{t.aiAdviceTitle} ({selectedCrop})</h3>
                  </div>

                  <span>94% confidence</span>
                </div>

                <p>
                  {weatherData
                    ? getWeatherFarmAdvice()
                    : "Soil moisture is currently healthy. Based on current weather conditions, maintain balanced nutrition and monitor soil before irrigation."}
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
                    <h3>{t.next5Days} {weatherLocation ? `(${weatherLocation.name.split(',')[0]})` : ""}</h3>
                  </div>

                  <span>
                    {weatherData?.current
                      ? `${getWeatherDescription(weatherData.current.weather_code).icon} ${Math.round(weatherData.current.temperature_2m)}°C`
                      : "☀️ 28°C"}
                  </span>
                </div>

                <div className="weather-list">
                  {weatherData?.daily?.time ? (
                    weatherData.daily.time.slice(0, 5).map((date, index) => {
                      const desc = getWeatherDescription(
                        weatherData.daily.weather_code[index]
                      );
                      return (
                        <div className="weather-day" key={date}>
                          <strong>{getWeatherDayName(date, index)}</strong>
                          <div className="weather-icon">{desc.icon}</div>
                          <div className="weather-temp">
                            {Math.round(weatherData.daily.temperature_2m_max[index])}°
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <>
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
                    </>
                  )}
                </div>
              </div>
            </section>

            <div className="section-heading">
              <div>
                <h3>{t.currentCropStatus}</h3>
                <p>AI-monitored crop health</p>
              </div>

              <button
                className="primary-btn"
                onClick={() => setActiveTab("Crop Advisor")}
              >
                {t.detailedAnalysis}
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
<SmartAdvisory
  crop={selectedCrop}
  temperature={Number(weatherData.current.temperature_2m || 0)}
  humidity={Number(
    weatherData.current.relative_humidity_2m || 0
  )}
  rain={Number(weatherData.current.rain || 0)}
  rainForecast={Math.max(
    ...(weatherData.daily?.precipitation_probability_max || [0])
  )}
  wind={Number(
    weatherData.current.wind_speed_10m || 0
  )}
/>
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
              Targeted regenerative practices tailored for your current crop and soil profile to build organic matter, conserve water, and improve long-term crop resilience.
            </p>

            <div className="soil-source-note" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "20px" }}>
              <div>
                <span>Active Target Crop</span>
                <strong>🌾 {selectedCrop}</strong>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "12px", opacity: 0.8 }}>Switch crop:</span>
                <select
                  value={selectedCrop}
                  onChange={(e) => setSelectedCrop(e.target.value)}
                  style={{
                    padding: "8px 12px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.15)",
                    background: "#0b1d16",
                    color: "inherit",
                    fontSize: "13px",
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
            </div>

            {/* Impact Highlights Grid */}
            <div className="metrics" style={{ marginBottom: "25px" }}>
              <div className="metric-card">
                <div className="metric-icon">💧</div>
                <div className="metric-label">Water Conservation</div>
                <div className="metric-value">~25-30%</div>
                <div className="metric-status">● Via targeted scheduling</div>
              </div>
              <div className="metric-card">
                <div className="metric-icon">🌿</div>
                <div className="metric-label">Soil Organic Carbon</div>
                <div className="metric-value">+High</div>
                <div className="metric-status">● Residue & bio-enrichment</div>
              </div>
              <div className="metric-card">
                <div className="metric-icon">📉</div>
                <div className="metric-label">Input Cost Savings</div>
                <div className="metric-value">~15-20%</div>
                <div className="metric-status">● Reduced synthetic dependency</div>
              </div>
              <div className="metric-card">
                <div className="metric-icon">🛡️</div>
                <div className="metric-label">Soil Resilience</div>
                <div className="metric-value">92%</div>
                <div className="metric-status">● Climate shock buffer</div>
              </div>
            </div>

            <div className="section-heading">
              <div>
                <h3>Crop-Specific Regenerative Roadmap ({selectedCrop})</h3>
                <p>Actionable practices calibrated for your field</p>
              </div>
            </div>

            <div className="regenerative-list">
              {getRegenerativePlan().practices.map((item, index) => (
                <div key={index} style={{ display: "flex", flexDirection: "column", gap: "8px", position: "relative" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={{ fontSize: "16px", fontWeight: "800", color: "#35c77a" }}>
                        {index < 9 ? `0${index + 1}` : index + 1}
                      </span>
                      <span className="hero-badge" style={{ fontSize: "9px", padding: "4px 8px" }}>
                        {item.stage}
                      </span>
                    </div>
                    {item.impact && (
                      <span style={{ fontSize: "11px", color: "#f1d27a", background: "rgba(241, 210, 122, 0.1)", padding: "3px 8px", borderRadius: "6px" }}>
                        ✦ {item.impact}
                      </span>
                    )}
                  </div>
                  <h3 style={{ margin: "4px 0", fontSize: "16px", color: "#f4fff8" }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, color: "#9ab4a5", fontSize: "13px", lineHeight: 1.65 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* ================= SHARE ADVISORY MODAL ================= */}
      {showShareModal && (
        <div className="modal-overlay" onClick={() => setShowShareModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>🌱 AgriSathi Farm Advisory Report</h3>
              <button className="modal-close" onClick={() => setShowShareModal(false)}>✕</button>
            </div>

            <div className="advisory-preview-box">
              <div className="preview-row">
                <span>📍 Location:</span>
                <strong>{weatherLocation?.name || "India • Maharashtra"}</strong>
              </div>
              <div className="preview-row">
                <span>🌾 Target Crop:</span>
                <strong>{selectedCrop} {cropResult?.score ? `(${cropResult.score}% suitability)` : ""}</strong>
              </div>
              <div className="preview-row">
                <span>🌡️ Weather:</span>
                <strong>
                  {weatherData?.current ? `${Math.round(weatherData.current.temperature_2m)}°C · Humidity: ${weatherData.current.relative_humidity_2m}%` : "28°C"}
                </strong>
              </div>
              <div className="preview-row">
                <span>🌧️ Rain Forecast:</span>
                <strong>{weatherData?.daily?.precipitation_probability_max?.[0] !== undefined ? weatherData.daily.precipitation_probability_max[0] : 32}% (Next 24 hrs)</strong>
              </div>
              <div className="preview-row">
                <span>🌍 Soil Health Screening:</span>
                <strong>{getSoilHealthAnalysis().score}% (N:{getSoilHealthAnalysis().n}, P:{getSoilHealthAnalysis().p}, K:{getSoilHealthAnalysis().k})</strong>
              </div>
              <div className="preview-advice">
                <strong>💡 Farm Directive:</strong>
                <p>{getWeatherFarmAdvice()}</p>
              </div>
            </div>

            <div className="modal-actions">
              <button className="whatsapp-btn" onClick={handleWhatsAppShare}>
                💬 Share on WhatsApp
              </button>
              <button className="secondary-btn" onClick={handleCopyReport}>
                {copiedNotice ? "✓ Copied!" : "📋 Copy Summary"}
              </button>
              <button className="secondary-btn" onClick={() => window.print()}>
                🖨️ Print / PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;