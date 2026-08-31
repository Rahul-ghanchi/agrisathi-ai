import React from "react";

function SmartAdvisory({
  crop = "Wheat",
  temperature = 26,
  humidity = 70,
  rain = 0,
  rainForecast = 0,
  wind = 15,
}) {
  const getIrrigationAdvice = () => {
    if (rain > 2 || rainForecast >= 70) {
      return {
        status: "Delay",
        text: "Delay irrigation because rain is active or likely soon. Recheck soil moisture after the rain.",
      };
    }

    if (humidity >= 85) {
      return {
        status: "Monitor",
        text: "High humidity may reduce the need for immediate irrigation. Check soil moisture before watering.",
      };
    }

    if (temperature >= 32 && humidity < 70) {
      return {
        status: "Monitor closely",
        text: "Higher heat can increase crop water demand. Check soil moisture early in the morning before irrigating.",
      };
    }

    return {
      status: "Check first",
      text: "No strong weather signal to irrigate immediately. Check soil moisture before watering.",
    };
  };

  const getSprayingAdvice = () => {
    if (wind > 25) {
      return {
        status: "Avoid",
        text: "Avoid spraying now because wind is high. Wait for calmer conditions to reduce spray drift.",
      };
    }

    if (rain > 0 || rainForecast >= 70) {
      return {
        status: "Delay",
        text: "Avoid spraying before rain. Wait for a dry weather window and follow the product label.",
      };
    }

    if (humidity > 85) {
      return {
        status: "Caution",
        text: "Prefer a dry, well-ventilated window because very high humidity can increase disease risk.",
      };
    }

    return {
      status: "Suitable",
      text: "Weather is relatively suitable for spraying if the crop needs it. Follow the pesticide label and avoid strong wind.",
    };
  };

  const getFieldWorkAdvice = () => {
    if (rain > 2 || rainForecast >= 70) {
      return {
        status: "Plan carefully",
        text: "Prioritize drainage checks and crop inspection; postpone work that requires dry soil.",
      };
    }

    if (temperature > 35) {
      return {
        status: "Caution",
        text: "Avoid heavy field work during the hottest hours and monitor crops for heat stress.",
      };
    }

    return {
      status: "Plan",
      text: "Good time for routine crop inspection and suitable field maintenance.",
    };
  };

  const irrigation = getIrrigationAdvice();
  const spraying = getSprayingAdvice();
  const fieldWork = getFieldWorkAdvice();

  return (
    <section
      style={{
        width: "100%",
        marginTop: "22px",
        padding: "26px",
        boxSizing: "border-box",
        border: "1px solid rgba(45, 200, 125, 0.25)",
        borderLeft: "3px solid #2ed07d",
        borderRadius: "12px",
        background: "rgba(5, 35, 25, 0.65)",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "22px" }}>
        <h2
          style={{
            margin: "0 0 8px",
            color: "#2ed07d",
            fontSize: "20px",
          }}
        >
          🌾 Smart Farm Decision — {crop}
        </h2>

        <p
          style={{
            margin: 0,
            color: "#9fc8b8",
            fontSize: "14px",
          }}
        >
          Weather + soil screening combined for a quick farm-planning check.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "14px",
        }}
      >
        {/* Irrigation */}
        <div
          style={{
            padding: "22px 18px",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "12px",
            background: "rgba(10, 40, 30, 0.7)",
            textAlign: "center",
          }}
        >
          <h3 style={{ margin: "0 0 10px", color: "#2ed07d" }}>
            💧 Irrigation
          </h3>

          <strong
            style={{
              display: "block",
              marginBottom: "12px",
              color: "#f1d27a",
            }}
          >
            {irrigation.status}
          </strong>

          <p
            style={{
              margin: 0,
              color: "#f2f5f3",
              lineHeight: 1.7,
              fontSize: "14px",
            }}
          >
            {irrigation.text}
          </p>
        </div>

        {/* Spraying */}
        <div
          style={{
            padding: "22px 18px",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "12px",
            background: "rgba(10, 40, 30, 0.7)",
            textAlign: "center",
          }}
        >
          <h3 style={{ margin: "0 0 10px", color: "#2ed07d" }}>
            🧴 Spraying
          </h3>

          <strong
            style={{
              display: "block",
              marginBottom: "12px",
              color: "#f1d27a",
            }}
          >
            {spraying.status}
          </strong>

          <p
            style={{
              margin: 0,
              color: "#f2f5f3",
              lineHeight: 1.7,
              fontSize: "14px",
            }}
          >
            {spraying.text}
          </p>
        </div>

        {/* Field Work */}
        <div
          style={{
            padding: "22px 18px",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "12px",
            background: "rgba(10, 40, 30, 0.7)",
            textAlign: "center",
          }}
        >
          <h3 style={{ margin: "0 0 10px", color: "#2ed07d" }}>
            🚜 Field Work
          </h3>

          <strong
            style={{
              display: "block",
              marginBottom: "12px",
              color: "#f1d27a",
            }}
          >
            {fieldWork.status}
          </strong>

          <p
            style={{
              margin: 0,
              color: "#f2f5f3",
              lineHeight: 1.7,
              fontSize: "14px",
            }}
          >
            {fieldWork.text}
          </p>
        </div>
      </div>

      <p
        style={{
          margin: "20px 0 0",
          textAlign: "center",
          color: "#9fc8b8",
          fontSize: "13px",
        }}
      >
        Weather check: {temperature}°C · Humidity: {humidity}% · Rain now:{" "}
        {rain} mm · Forecast rain: {rainForecast}% · Wind: {wind} km/h
      </p>
    </section>
  );
}

export default SmartAdvisory;