# 🌱 AgriSathi AI — Climate & Agriculture Intelligence Platform

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://expressjs.com/)
[![Gemini AI](https://img.shields.io/badge/Google_Gemini-2.5_Flash-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

> **AgriSathi AI** is a climate-resilient agriculture intelligence platform empowering smallholder farmers with multimodal vision AI disease diagnosis, real-time weather-driven decision directives, NPK/pH soil health screening, crop-calibrated regenerative roadmaps, and 1-click WhatsApp advisory exports in regional languages (**English, हिन्दी, मराठी**).

---

## 🌟 Key Features

* 🩺 **AI Disease Doctor (Google Gemini 2.5 Flash)**: Upload crop leaf photos for real-time multimodal diagnosis detailing visible symptoms, root causes, transparent confidence scoring, and certified organic/chemical remedies.
* ☁️ **Smart Climate & Advisory Engine**: Converts real-time Open-Meteo weather forecasts and GPS geolocation into direct daily farm commands (*When to hold irrigation*, *Safe spraying safety windows*, *Heat stress warnings*).
* 🌾 **Soil Health & Crop Advisor**: NPK nutrient screening matching soil properties to optimal, high-yield crops.
* ♻️ **Crop-Specific Regenerative Roadmap**: Calibrated sustainable farming roadmaps for 8 crops (Wheat, Rice, Maize, Cotton, Tomato, Potato, Millet, Soybean) reducing water consumption by ~25-30% and rebuilding soil organic carbon.
* 🗣️ **Multilingual Accessibility**: Native 1-tap language switcher for **English, हिन्दी (Hindi), and मराठी (Marathi)**.
* 💬 **1-Click WhatsApp Advisory Export**: Converts daily farm directives into a clean WhatsApp message or printable PDF card for extension officers and peer farming groups.

---

## 🏗️ Technical Architecture & Tech Stack

```mermaid
graph TD
    User["👨‍🌾 Farmer / User (Browser UI)"] -->|Uploads Leaf Image / Enters Soil Data| ReactApp["💻 React 19 + Vite Frontend"]
    ReactApp -->|REST API POST /api/analyze-crop| ExpressServer["⚙️ Express 5 Backend"]
    ExpressServer -->|Base64 In-Memory Buffer| GeminiAI["🧠 Google Gemini 2.5 Flash Vision AI"]
    GeminiAI -->|Structured JSON Diagnosis| ExpressServer
    ExpressServer -->|Clean JSON Response| ReactApp
    ReactApp <-->|Direct REST Fetch| OpenMeteo["☁️ Open-Meteo Geocoding & Weather API"]
    ReactApp -->|1-Click Export| WhatsApp["💬 WhatsApp Share API / Print Engine"]
```

### Stack Components
- **Frontend**: React 19.2, Vite 8.2, Responsive Dark Emerald CSS System, HTML5 Geolocation.
- **Backend**: Node.js, Express 5, Multer (In-memory buffer processing for zero disk latency).
- **AI & APIs**: `@google/genai` SDK (`gemini-2.5-flash` model), Open-Meteo Forecast & Geocoding APIs.
- **Security**: In-memory multipart handling, zero persistent image storage, isolated environment secrets.

---

## ⚡ Quick Start & Local Installation

### Prerequisites
- Node.js (v18.x or higher)
- npm (v9.x or higher)
- Google Gemini API Key ([Get API Key](https://aistudio.google.com/))

### 1. Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/agrisathi-ai.git
cd agrisathi-ai
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the project root:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

### 4. Start Development Servers
* **Start Backend Server**:
  ```bash
  npm run server
  ```
  *(Backend runs at http://localhost:5000)*

* **Start Frontend App (New Terminal)**:
  ```bash
  npm run dev
  ```
  *(Frontend runs at http://localhost:5173)*

---

## 🧪 Verification & Linting

Run Oxlint code quality checks:
```bash
npm run lint
```

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Built with ❤️ for Smallholder Farmers & Climate Resilience | BRICS AgriN Hackathon 2026
</p>
