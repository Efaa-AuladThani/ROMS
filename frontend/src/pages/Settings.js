import { useState } from 'react';
import './Page.css';
import './Settings.css';

function Settings() {
  const [settings, setSettings] = useState({
    // Robot Settings
    defaultMode: 'auto',
    cleaningIntensity: 'low',
    batteryThreshold: '20',
    autoReturnCharging: true,
    nightModeEnabled: false,

    // Notifications
    notifyTaskStart: true,
    notifyTaskCompletion: true,
    notifyErrors: true,
    notifyLowBattery: true,
    notifyMaintenanceDue: false,
    notifyWeatherWarnings: true,
  });

  const maintenanceSchedule = [
    {
      id: 1,
      task: 'Filter Replacement',
      robot: 'Robot-01',
      daysUntil: 12,
      status: 'scheduled',
    },
    {
      id: 2,
      task: 'Brush Inspection',
      robot: 'Robot-04',
      daysUntil: 5,
      status: 'scheduled',
    },
    {
      id: 3,
      task: 'Battery Calibration',
      robot: 'Robot-02',
      daysUntil: 0,
      status: 'overdue',
    },
  ];

  const handleCheckboxChange = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleInputChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="page">
      <h1>Settings</h1>
      
      <div className="settings-grid-4">
        {/* Robot Settings */}
        <div className="settings-card">
          <h2 className="settings-card-title">Robots Settings</h2>
          <div className="settings-card-content">
            <div className="settings-form-group">
              <label className="settings-form-label">Default Mode</label>
              <select
                className="settings-form-input"
                value={settings.defaultMode}
                onChange={(e) => handleInputChange('defaultMode', e.target.value)}
              >
                <option value="auto">Auto</option>
                <option value="manual">Manual</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </div>

            <div className="settings-form-group">
              <label className="settings-form-label">Cleaning Intensity</label>
              <select
                className="settings-form-input"
                value={settings.cleaningIntensity}
                onChange={(e) => handleInputChange('cleaningIntensity', e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="settings-form-group">
              <label className="settings-form-label">Battery Threshold (%)</label>
              <input
                type="number"
                className="settings-form-input"
                min="5"
                max="50"
                value={settings.batteryThreshold}
                onChange={(e) => handleInputChange('batteryThreshold', e.target.value)}
              />
            </div>

            <div className="settings-checkbox-group">
              <input
                type="checkbox"
                id="autoReturnCharging"
                className="settings-checkbox"
                checked={settings.autoReturnCharging}
                onChange={() => handleCheckboxChange('autoReturnCharging')}
              />
              <label htmlFor="autoReturnCharging" className="settings-checkbox-label">
                Auto-return to charging station
              </label>
            </div>

            <div className="settings-checkbox-group">
              <input
                type="checkbox"
                id="nightModeEnabled"
                className="settings-checkbox"
                checked={settings.nightModeEnabled}
                onChange={() => handleCheckboxChange('nightModeEnabled')}
              />
              <label htmlFor="nightModeEnabled" className="settings-checkbox-label">
                Enable night mode operations
              </label>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-card">
          <h2 className="settings-card-title">Notifications</h2>
          <div className="settings-card-content">
            <div className="settings-checkbox-group">
              <input
                type="checkbox"
                id="notifyTaskStart"
                className="settings-checkbox"
                checked={settings.notifyTaskStart}
                onChange={() => handleCheckboxChange('notifyTaskStart')}
              />
              <label htmlFor="notifyTaskStart" className="settings-checkbox-label">
                Notify on task start
              </label>
            </div>

            <div className="settings-checkbox-group">
              <input
                type="checkbox"
                id="notifyTaskCompletion"
                className="settings-checkbox"
                checked={settings.notifyTaskCompletion}
                onChange={() => handleCheckboxChange('notifyTaskCompletion')}
              />
              <label htmlFor="notifyTaskCompletion" className="settings-checkbox-label">
                Notify on task completion
              </label>
            </div>

            <div className="settings-checkbox-group">
              <input
                type="checkbox"
                id="notifyErrors"
                className="settings-checkbox"
                checked={settings.notifyErrors}
                onChange={() => handleCheckboxChange('notifyErrors')}
              />
              <label htmlFor="notifyErrors" className="settings-checkbox-label">
                Notify on errors
              </label>
            </div>

            <div className="settings-checkbox-group">
              <input
                type="checkbox"
                id="notifyLowBattery"
                className="settings-checkbox"
                checked={settings.notifyLowBattery}
                onChange={() => handleCheckboxChange('notifyLowBattery')}
              />
              <label htmlFor="notifyLowBattery" className="settings-checkbox-label">
                Notify on low battery
              </label>
            </div>

            <div className="settings-checkbox-group">
              <input
                type="checkbox"
                id="notifyMaintenanceDue"
                className="settings-checkbox"
                checked={settings.notifyMaintenanceDue}
                onChange={() => handleCheckboxChange('notifyMaintenanceDue')}
              />
              <label htmlFor="notifyMaintenanceDue" className="settings-checkbox-label">
                Notify on maintenance due
              </label>
            </div>

            <div className="settings-checkbox-group">
              <input
                type="checkbox"
                id="notifyWeatherWarnings"
                className="settings-checkbox"
                checked={settings.notifyWeatherWarnings}
                onChange={() => handleCheckboxChange('notifyWeatherWarnings')}
              />
              <label htmlFor="notifyWeatherWarnings" className="settings-checkbox-label">
                Notify on weather warnings
              </label>
            </div>
          </div>
        </div>

        {/* System Information */}
        <div className="settings-card">
          <h2 className="settings-card-title">System Information</h2>
          <div className="settings-card-content">
            <div className="system-info-row">
              <span className="system-info-label">Software Version:</span>
              <span className="system-info-value">v1.4.1</span>
            </div>
            <div className="system-info-row">
              <span className="system-info-label">Firmware Version:</span>
              <span className="system-info-value">v1.8.3</span>
            </div>
            <div className="system-info-row">
              <span className="system-info-label">Last Update:</span>
              <span className="system-info-value">2026-04-15</span>
            </div>
            <div className="system-info-row">
              <span className="system-info-label">Total Runtime:</span>
              <span className="system-info-value">1,247 hours</span>
            </div>
            <button className="btn-check-updates">Check for Updates</button>
          </div>
        </div>

        {/* Maintenance Schedule */}
        <div className="settings-card">
          <h2 className="settings-card-title">Maintenance Schedule</h2>
          <div className="settings-card-content">
            <div className="maintenance-list">
              {maintenanceSchedule.map((item) => (
                <div
                  key={item.id}
                  className={`maintenance-item ${item.status}`}
                >
                  <div className="maintenance-info">
                    <div className="maintenance-task">{item.task}</div>
                    <div className="maintenance-robot">{item.robot}</div>
                  </div>
                  <div className="maintenance-due">
                    {item.status === 'overdue' ? 'Overdue' : `Due in ${item.daysUntil} days`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;