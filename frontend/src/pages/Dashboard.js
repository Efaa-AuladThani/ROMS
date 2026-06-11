import { useEffect, useState, useRef } from 'react';
import './Dashboard.css';
import solarFarmMap from '../assets/solarFarmMap.svg';

function Dashboard() {
  const [robots, setRobots] = useState([]);
  const [fleetStats, setFleetStats] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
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

  const fetchLogs = () => {
    fetch('http://localhost:3001/robot-logs')
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(data => setLogs(data.slice().reverse()))
      .catch(() => {});
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active': return '#31a24c';
      case 'charging': return '#f59e0b';
      case 'idle': return '#6b7280';
      case 'fault': return '#ef4444';
      default: return '#6b7280';
    }
  };

  // Each row is a vertical solar panel column in the image.
  // x = horizontal center of that panel column (% of image width)
  // Robots move top-to-bottom along the panel, so position maps to Y.
  // Panel rows visible in image span roughly y: 15% (top) to 88% (bottom)
  const ROW_X = {
    1: 53,   // Row 1 - leftmost panel column
    2: 60,   // Row 2
    3: 67,   // Row 3 - center
    4: 74,   // Row 4
    5: 81,   // Row 5 - rightmost panel column
  };

  const PANEL_TOP = 12;    // % from top where panel starts
  const PANEL_BOTTOM = 68; // % from top where panel ends

  const getRobotPosition = (robotId, position) => {
    const num = parseInt(robotId.match(/\d+/)?.[0] || 1);
    const row = Math.min(5, Math.max(1, num));
    const x = ROW_X[row] || 57;
    // Map position 0-100 to panel Y range
    const y = PANEL_TOP + (position / 100) * (PANEL_BOTTOM - PANEL_TOP);
  return { x, y };
  };

  const total = robots.length || 1;
  const activeCount = fleetStats?.active || 0;
  const chargingCount = fleetStats?.charging || 0;
  const idleCount = fleetStats?.idle || 0;
  const faultCount = fleetStats?.fault || 0;

  const getDonutSegments = () => {
    const items = [
      { value: activeCount, color: '#31a24c' },
      { value: chargingCount, color: '#f59e0b' },
      { value: idleCount, color: '#6b7280' },
      { value: faultCount, color: '#ef4444' },
    ];
    const r = 40;
    const circ = 2 * Math.PI * r;
    let cumulative = 0;
    return items.map(seg => {
      const pct = seg.value / total;
      const dash = pct * circ;
      const offset = circ * (1 - cumulative / total);
      cumulative += seg.value;
      return { ...seg, dash, offset };
    });
  };

  const recentAlerts = logs.filter(l =>
    l.message?.toLowerCase().includes('warning') ||
    l.message?.toLowerCase().includes('fault') ||
    l.message?.toLowerCase().includes('low battery') ||
    l.message?.toLowerCase().includes('maintenance')
  ).slice(0, 3);

  const PositionGrid = ({ position, status }) => {
    const cell = Math.min(9, Math.floor((position / 100) * 10));
    const color = getStatusColor(status);
    return (
      <div className="db-position-grid">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className={`db-position-cell ${i === cell ? 'db-position-cell-active' : ''}`}
            style={i === cell ? { background: color } : {}}
          />
        ))}
      </div>
    );
  };

  useEffect(() => {
    fetchRobotsData();
    fetchFleetStats();
    fetchLogs();
    intervalRef.current = setInterval(() => {
      fetchRobotsData();
      fetchFleetStats();
      fetchLogs();
    }, 3000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const segments = getDonutSegments();

  return (
    <div className="dashboard">

      {loading && <p className="db-message">Loading fleet data...</p>}
      {error && <p className="db-message db-error">{error}</p>}

      {/* Main card: map left, stats right */}
      <div className="db-main-card">

        {/* Left: map */}
        <div className="db-map-col">
          <div>
            <div className="db-farm-name">GUtech Solar Farm</div>
            <div className="db-farm-status">
              <span className="db-status-dot"></span>
              All Systems Normal
            </div>
          </div>

          <div className="db-map-container">
            <img src={solarFarmMap} alt="Solar Farm Map" className="db-map-img" />
            <div className="db-robot-layer">
              {robots.map((robot) => {
                const { x, y } = getRobotPosition(robot.id, robot.position);
                return (
                  <div
                    key={robot.id}
                    className="db-robot-marker"
                    style={{ left: `${x}%`, top: `${y}%` }}
                    title={`${robot.id}: ${robot.status} — position ${robot.position}`}
                  >
                    <div
                      className="db-robot-dot"
                      style={{ background: getStatusColor(robot.status) }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="db-map-legend">
            {[
              { color: '#31a24c', label: 'Active' },
              { color: '#f59e0b', label: 'Charging' },
              { color: '#6b7280', label: 'Idle' },
              { color: '#ef4444', label: 'Fault' },
            ].map(item => (
              <div key={item.label} className="db-legend-item">
                <span className="db-legend-dot" style={{ background: item.color }}></span>
                {item.label}
              </div>
            ))}
          </div>
        </div>

        {/* Right: stats stacked */}
        <div className="db-stats-col">
          <div className="db-stat-cards">
            {[
              { label: 'Total Robots', value: robots.length },
              { label: 'Active', value: activeCount },
              { label: 'Charging', value: chargingCount },
              { label: 'Faults', value: faultCount },
            ].map(s => (
              <div key={s.label} className="db-stat">
                <div className="db-stat-label">{s.label}</div>
                <div className="db-stat-value">{s.value}</div>
              </div>
            ))}
          </div>

          <div className="db-fleet-card">
            <div className="db-card-title">Fleet Overview</div>
            <div className="db-donut-row">
              <svg width="90" height="90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="18" />
                {segments.map((seg, i) => (
                  seg.value > 0 && (
                    <circle
                      key={i}
                      cx="50" cy="50" r="40"
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="18"
                      strokeDasharray={`${seg.dash} ${2 * Math.PI * 40 - seg.dash}`}
                      strokeDashoffset={seg.offset}
                      style={{ transform: 'rotate(-90deg)', transformOrigin: '50px 50px' }}
                    />
                  )
                ))}
              </svg>
              <div className="db-donut-legend">
                {[
                  { label: 'Active', color: '#31a24c', count: activeCount },
                  { label: 'Charging', color: '#f59e0b', count: chargingCount },
                  { label: 'Idle', color: '#6b7280', count: idleCount },
                  { label: 'Fault', color: '#ef4444', count: faultCount },
                ].map(item => (
                  <div key={item.label} className="db-donut-legend-item">
                    <span className="db-legend-dot" style={{ background: item.color }}></span>
                    <span className="db-donut-label">{item.label}</span>
                    <span className="db-donut-pct">
                      {Math.round(item.count / total * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="db-alerts-card">
            <div className="db-card-title-row">
              <span className="db-card-title">Recent Alerts</span>
              <a href="/alerts" className="db-view-all">View All</a>
            </div>
            {recentAlerts.length === 0 ? (
              <div className="db-no-alerts">No recent alerts</div>
            ) : (
              recentAlerts.map((log, i) => (
                <div key={i} className="db-alert-item">
                  <span className="db-alert-msg">{log.message}</span>
                  <span className="db-alert-time">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Bottom card: Robots Status table */}
      {robots.length > 0 && (
        <div className="db-bottom-card">
          <div className="db-card-title" style={{ marginBottom: '16px' }}>Robots Status</div>
          <table className="db-table">
            <thead>
              <tr>
                <th>Robot ID</th>
                <th>Location (Row)</th>
                <th>Status</th>
                <th>Battery</th>
                <th>Progress</th>
                <th>Position</th>
              </tr>
            </thead>
            <tbody>
              {robots.map(robot => (
                <tr key={robot.id}>
                  <td>{robot.id}</td>
                  <td>Row {robot.row}</td>
                  <td>
                    <span style={{ color: getStatusColor(robot.status), fontWeight: 600 }}>
                      {robot.status}
                    </span>
                  </td>
                  <td>
                    <div className="db-battery">
                      <span>{robot.battery.toFixed(0)}%</span>
                      <div className="db-bar">
                        <div className="db-bar-fill" style={{
                          width: `${robot.battery}%`,
                          backgroundColor: robot.battery > 20 ? '#31a24c' : '#ef4444'
                        }} />
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="db-battery">
                      <span>{robot.progress.toFixed(0)}%</span>
                      <div className="db-bar">
                        <div className="db-bar-fill" style={{
                          width: `${robot.progress}%`,
                          backgroundColor: getStatusColor(robot.status)
                        }} />
                      </div>
                    </div>
                  </td>
                  <td>
                    <PositionGrid position={robot.position} status={robot.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Dashboard;