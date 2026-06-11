import { useEffect, useState, useRef } from 'react';
import './Page.css';
import robot01 from '../assets/robot01.jpg';
import robot02 from '../assets/robot02.jpg';
import robot03 from '../assets/robot03.jpg';
import robot04 from '../assets/robot04.jpg';

function Robots({ readOnly = false }) {
  const [robots, setRobots] = useState([]);
  const [fleetStats, setFleetStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedRobotId, setSelectedRobotId] = useState(null);
  const intervalRef = useRef(null);

  const fetchRobotsData = () => {
    fetch('http://localhost:3001/robots')
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(data => { setRobots(data); setLoading(false); setError(''); })
      .catch(() => { setError('Unable to load robots data.'); setLoading(false); });
  };

  const fetchFleetStats = () => {
    fetch('http://localhost:3001/fleet/stats')
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(data => setFleetStats(data))
      .catch(() => {});
  };

  const sendCommand = (robotId, command) => {
    fetch(`http://localhost:3001/robots/${robotId}/command`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ command }),
    })
      .then(r => r.json())
      .then(() => fetchRobotsData())
      .catch(() => setError(`Failed to send command to ${robotId}`));
  };

  useEffect(() => {
    fetchRobotsData();
    fetchFleetStats();
    intervalRef.current = setInterval(() => {
      fetchRobotsData();
      fetchFleetStats();
    }, 3000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active': return '#31a24c';
      case 'charging': return '#f59e0b';
      case 'idle': return '#6b7280';
      case 'fault': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'robot-status-active';
      case 'charging': return 'robot-status-charging';
      case 'idle': return 'robot-status-idle';
      case 'fault': return 'robot-status-fault';
      default: return 'robot-status-idle';
    }
  };

  const getStatusLabel = (status) =>
    status?.charAt(0).toUpperCase() + status?.slice(1).toLowerCase();

  const getRobotImage = (robotId) => {
    switch (robotId) {
      case 'Robot-01': return robot01;
      case 'Robot-02': return robot02;
      case 'Robot-03': return robot03;
      case 'Robot-04': return robot04;
      case 'Robot-05': return robot04;
      default: return robot01;
    }
  };

  const selectedRobot = robots.find(r => r.id === selectedRobotId);

  if (selectedRobot) {
    return (
      <div className="page">
        <div className="page-card">
          <button className="robot-back-btn" onClick={() => setSelectedRobotId(null)}>
            ← Back to Fleet
          </button>

          <div className="robot-detail-header">
            <h1>{selectedRobot.id}</h1>
            <span
              className="robot-detail-status"
              style={{ backgroundColor: getStatusColor(selectedRobot.status) }}
            >
              {getStatusLabel(selectedRobot.status)}
            </span>
          </div>

          {/* Top 4 stat cards */}
          <div className="robot-detail-grid">
            <div className="robot-detail-card">
              <div className="robot-detail-label">Robot Status</div>
              <div className="robot-detail-value">{getStatusLabel(selectedRobot.status)}</div>
              <div className="robot-status-indicator"
                style={{ backgroundColor: getStatusColor(selectedRobot.status) }} />
            </div>
            <div className="robot-detail-card">
              <div className="robot-detail-label">Battery Level</div>
              <div className="robot-detail-value">{selectedRobot.battery.toFixed(0)}%</div>
              <div className="robot-detail-bar">
                <div className="robot-detail-bar-fill" style={{
                  width: `${selectedRobot.battery}%`,
                  backgroundColor: selectedRobot.battery > 20 ? '#31a24c' : '#ef4444',
                }} />
              </div>
            </div>
            <div className="robot-detail-card">
              <div className="robot-detail-label">Current Position</div>
              <div className="robot-detail-value">Row {selectedRobot.row}</div>
              <div className="robot-detail-subtext">Position: {selectedRobot.position}</div>
            </div>
            <div className="robot-detail-card">
              <div className="robot-detail-label">Cleaning Progress</div>
              <div className="robot-detail-value">{selectedRobot.progress}%</div>
              <div className="robot-detail-bar">
                <div className="robot-detail-bar-fill" style={{
                  width: `${selectedRobot.progress}%`,
                  backgroundColor: '#0052cc',
                }} />
              </div>
            </div>
          </div>

          {/* Middle section */}
          <div className="robot-middle-grid">

            {/* Col 1: Robot Info */}
            <div className="robot-section-box">
              <div className="robot-info-header">{selectedRobot.id}</div>
              <img
                src={getRobotImage(selectedRobot.id)}
                alt={selectedRobot.id}
                className="robot-image-large"
              />
              <div className="robot-info-rows">
                <div className="robot-info-row">
                  <span className="robot-info-label">Model:</span>
                  <span className="robot-info-value">Robot</span>
                </div>
                <div className="robot-info-row">
                  <span className="robot-info-label">Serial:</span>
                  <span className="robot-info-value">A340-RC</span>
                </div>
                <div className="robot-info-row">
                  <span className="robot-info-label">Status:</span>
                  <span className="robot-info-value"
                    style={{ color: getStatusColor(selectedRobot.status) }}>
                    {getStatusLabel(selectedRobot.status)}
                  </span>
                </div>
                <div className="robot-info-row">
                  <span className="robot-info-label">Battery:</span>
                  <span className="robot-info-value">{selectedRobot.battery.toFixed(0)}%</span>
                </div>
              </div>
            </div>

            {/* Col 2: Cleaning Progress */}
            <div className="robot-section-box robot-progress-box">
              <div className="robot-progress-legend-top">
                <span className="robot-legend-item">
                  <span className="robot-legend-color" style={{ backgroundColor: '#31a24c' }} />
                  Cleaned
                </span>
                <span className="robot-legend-item">
                  <span className="robot-legend-color" style={{ backgroundColor: '#e5e7eb' }} />
                  Pending
                </span>
              </div>
              <div className="robot-vertical-bar-wrap">
                <div className="robot-vertical-pending"
                  style={{ flex: 100 - selectedRobot.progress }} />
                <div className="robot-position-label">{selectedRobot.id}</div>
                <div className="robot-vertical-cleaned"
                  style={{ flex: selectedRobot.progress }} />
              </div>
              <div className="robot-progress-row-label">Row {selectedRobot.row}</div>
              <div className="robot-progress-pct-label">{selectedRobot.progress}%</div>
            </div>

            {/* Col 3: Robot Control — hidden for readOnly users */}
            <div className="robot-section-box">
              <h3>Robot Control</h3>
              {readOnly ? (
                <p style={{ fontSize: '0.85rem', color: '#8590a2', marginTop: '8px' }}>
                  Your role does not have permission to control robots.
                </p>
              ) : (
                <div className="robot-control-buttons">
                  <button
                    className="robot-control-btn robot-btn-start"
                    onClick={() => sendCommand(selectedRobot.id, 'start')}
                  >
                    Start
                  </button>
                  <button
                    className="robot-control-btn robot-btn-reset"
                    onClick={() => sendCommand(selectedRobot.id, 'reset')}
                  >
                    Reset
                  </button>
                  <button
                    className="robot-control-btn robot-btn-stop"
                    onClick={() => sendCommand(selectedRobot.id, 'stop')}
                  >
                    Stop
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="robot-section-box robot-activity-full">
            <h3>Recent Activity</h3>
            <div className="robot-activity-items">
              <div className="robot-activity-item">
                <span className="robot-activity-time">10:23</span>
                <span className="robot-activity-text">Robot started cleaning</span>
              </div>
              <div className="robot-activity-item">
                <span className="robot-activity-time">10:15</span>
                <span className="robot-activity-text">
                  Battery charged to {selectedRobot.battery.toFixed(0)}%
                </span>
              </div>
              <div className="robot-activity-item">
                <span className="robot-activity-time">09:58</span>
                <span className="robot-activity-text">Maintenance check completed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-card">
        <h1>Robot Management</h1>
        <p className="subtitle">Monitor and control all robots in the fleet</p>

        {loading && <p className="message">Loading fleet data...</p>}
        {error && <p className="message error">{error}</p>}

        {fleetStats && (
          <div className="robot-stats-bar">
            {[
              { label: 'Active', value: fleetStats.active || 0, color: '#31a24c' },
              { label: 'Charging', value: fleetStats.charging || 0, color: '#f59e0b' },
              { label: 'Idle', value: fleetStats.idle || 0, color: '#6b7280' },
              { label: 'Fault', value: fleetStats.fault || 0, color: '#ef4444' },
            ].map(s => (
              <div key={s.label} className="robot-stat-item">
                <div className="robot-stat-label">{s.label}</div>
                <div className="robot-stat-value" style={{ color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>
        )}

        <div className="robot-section">
          <h2 className="robot-section-title">All Robots</h2>
          {robots.length === 0 ? (
            <p className="robot-no-data">No robots available.</p>
          ) : (
            <div className="robot-list">
              {robots.map(robot => (
                <div
                  key={robot.id}
                  className="robot-row"
                  onClick={() => setSelectedRobotId(robot.id)}
                >
                  <div className="robot-image-col">
                    <img
                      src={getRobotImage(robot.id)}
                      alt={robot.id}
                      className="robot-image-thumb"
                    />
                  </div>
                  <div className="robot-info-col">
                    <div className="robot-name">{robot.id}</div>
                    <div className="robot-row-text">Row {robot.row}</div>
                  </div>
                  <div className="robot-status-col">
                    <span className={`robot-status-badge ${getStatusClass(robot.status)}`}>
                      {getStatusLabel(robot.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Robots;