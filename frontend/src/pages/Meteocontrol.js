import React, { useState, useEffect } from 'react';
import './Page.css';

function Meteocontrol() {
  const [weatherData, setWeatherData] = useState({
    temperature: 28,
    humidity: 65,
    windSpeed: 8,
    solarIrradiance: 920,
    dustLevel: 'High',
    uvIndex: 7.5,
    pressure: 1013,
    precipitation: 0
  });

  // Simulate live environmental data
  useEffect(() => {
    const interval = setInterval(() => {
      setWeatherData(prev => ({
        temperature: prev.temperature + (Math.random() - 0.5) * 2,
        humidity: Math.max(20, Math.min(100, prev.humidity + (Math.random() - 0.5) * 3)),
        windSpeed: Math.max(0, prev.windSpeed + (Math.random() - 0.5) * 1.5),
        solarIrradiance: Math.max(0, prev.solarIrradiance + (Math.random() - 0.5) * 50),
        dustLevel: ['Low', 'Moderate', 'High'][Math.floor(Math.random() * 3)],
        uvIndex: Math.max(0, prev.uvIndex + (Math.random() - 0.5) * 1),
        pressure: prev.pressure + (Math.random() - 0.5) * 2,
        precipitation: prev.precipitation + (Math.random() > 0.95 ? Math.random() * 5 : 0)
      }));
    }, 600000); // Update every 10 minutes

    return () => clearInterval(interval);
  }, []);

  const getCleaningRecommendation = () => {
    const temp = weatherData.temperature;
    const wind = weatherData.windSpeed;
    const humidity = weatherData.humidity;

    if (wind > 25) return { status: 'Not Safe', color: '#ef4444' };
    if (temp < 5 || temp > 50) return { status: 'Not Recommended', color: '#ff922b' };
    if (humidity > 90) return { status: 'Wait', color: '#ff922b' };
    return { status: 'Optimal', color: '#31a24c' };
  };

  const dustLevelColor = {
    'Low': '#31a24c',
    'Moderate': '#ff922b',
    'High': '#ef4444'
  };

  const recommendation = getCleaningRecommendation();

  return (
    <div className="page">
      <div className="page-card">
        <h1>Meteocontrol</h1>
        <p className="subtitle">Monitor weather conditions and environmental sensors</p>

        <div className="page-content">
          {/* Two-column layout for Weather Conditions and Environmental Impact */}
          <div className="meteo-main-grid">
            {/* Weather Conditions Section */}
            <div className="meteo-section">
              <h2 className="meteo-section-title">Weather Conditions</h2>
              <div className="meteo-metrics">
                <div className="meteo-metric-item">
                  <span className="meteo-metric-label">Temperature</span>
                  <div className="meteo-metric-value">{weatherData.temperature.toFixed(1)}°C</div>
                  <span className="meteo-metric-subtext">Optimal Range: 5°C - 50°C</span>
                </div>

                <div className="meteo-metric-item">
                  <span className="meteo-metric-label">Humidity</span>
                  <div className="meteo-metric-value">{weatherData.humidity.toFixed(0)}%</div>
                  <span className="meteo-metric-subtext">Comfortable</span>
                </div>

                <div className="meteo-metric-item">
                  <span className="meteo-metric-label">Wind Speed</span>
                  <div className="meteo-metric-value">{weatherData.windSpeed.toFixed(1)} km/h</div>
                  <span className="meteo-metric-subtext">Safe Limit: 25 km/h</span>
                </div>

                <div className="meteo-metric-item">
                  <span className="meteo-metric-label">Solar Irradiance</span>
                  <div className="meteo-metric-value">{weatherData.solarIrradiance.toFixed(0)} W/m²</div>
                  <span className="meteo-metric-subtext">Good Production</span>
                </div>
              </div>
            </div>

            {/* Environmental Impact Section */}
            <div className="meteo-section">
              <h2 className="meteo-section-title">Environmental Impact</h2>
              <div className="meteo-metrics">
                <div className="meteo-metric-item">
                  <span className="meteo-metric-label">Dust Level</span>
                  <div 
                    className="meteo-metric-value"
                    style={{ color: dustLevelColor[weatherData.dustLevel] }}
                  >
                    {weatherData.dustLevel}
                  </div>
                  <span className="meteo-metric-subtext">Panel Coverage: 35%</span>
                </div>

                <div className="meteo-metric-item">
                  <span className="meteo-metric-label">Cleaning Priority</span>
                  <div 
                    className="meteo-metric-value"
                    style={{ color: recommendation.color }}
                  >
                    {recommendation.status}
                  </div>
                  <span className="meteo-metric-subtext">Based on conditions</span>
                </div>

                <div className="meteo-metric-item">
                  <span className="meteo-metric-label">UV Index</span>
                  <div className="meteo-metric-value">{weatherData.uvIndex.toFixed(1)}</div>
                  <span className="meteo-metric-subtext">Very High</span>
                </div>

                <div className="meteo-metric-item">
                  <span className="meteo-metric-label">Optimal Cleaning Window</span>
                  <div className="meteo-metric-value">5:00 - 17:00</div>
                  <span className="meteo-metric-subtext">Today</span>
                </div>
              </div>
            </div>
          </div>

          {/* Cleaning Recommendation Banner */}
          <div 
            className="meteo-banner"
            style={{ borderLeftColor: recommendation.color }}
          >
            <div className="meteo-banner-content">
              <strong>Cleaning Status: {recommendation.status}</strong>
              <p>
                {recommendation.status === 'Optimal' 
                  ? 'Current weather conditions are ideal for solar panel cleaning operations.'
                  : recommendation.status === 'Not Safe'
                  ? 'Wind speed exceeds safe operating limits. Wait for calmer conditions.'
                  : 'Temperature or humidity levels are not ideal for cleaning. Check conditions before proceeding.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .meteo-main-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 32px;
        }

        .meteo-section {
          background: white;
          border: 1px solid #e8ecf3;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
        }

        .meteo-section-title {
          margin: 0 0 20px;
          font-size: 18px;
          font-weight: 700;
          color: #172b4d;
          letter-spacing: -0.3px;
        }

        .meteo-metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .meteo-metric-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 16px;
          background: #f8fafd;
          border-radius: 8px;
          border: 1px solid #e8ecf3;
          transition: all 0.2s ease;
        }

        .meteo-metric-item:hover {
          border-color: #d4dce8;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }

        .meteo-metric-label {
          font-size: 12px;
          font-weight: 600;
          color: #8590a2;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }

        .meteo-metric-value {
          font-size: 24px;
          font-weight: 700;
          color: #0052cc;
        }

        .meteo-metric-subtext {
          font-size: 12px;
          color: #8590a2;
        }

        .meteo-banner {
          display: flex;
          gap: 16px;
          padding: 16px 20px;
          background: #f0f4ff;
          border-radius: 8px;
          border-left: 4px solid #0052cc;
          align-items: flex-start;
        }

        .meteo-banner-content {
          flex: 1;
        }

        .meteo-banner-content strong {
          display: block;
          color: #172b4d;
          margin-bottom: 4px;
          font-weight: 600;
        }

        .meteo-banner-content p {
          margin: 0;
          font-size: 13px;
          color: #5e6c84;
          line-height: 1.5;
        }

        @media (max-width: 1024px) {
          .meteo-main-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .meteo-metrics {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .meteo-main-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .meteo-section {
            padding: 16px;
          }

          .meteo-metrics {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .meteo-metric-item {
            padding: 12px;
          }

          .meteo-banner {
            flex-direction: column;
            gap: 12px;
          }
        }
      `}</style>
    </div>
  );
}

export default Meteocontrol;
