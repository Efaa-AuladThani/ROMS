import { useEffect, useState, useRef } from 'react';
import './ActivityLogs.css';

function ActivityLogs({ canExport = false }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const intervalRef = useRef(null);

  const fetchLogs = () => {
    fetch('http://localhost:3001/robot-logs')
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(data => {
        setLogs(data.slice().reverse());
        setLoading(false);
        setError('');
      })
      .catch(() => {
        setError('Unable to load activity logs.');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchLogs();
    intervalRef.current = setInterval(fetchLogs, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleExport = () => {
    const csv = logs.map(l =>
      `"${new Date(l.timestamp).toLocaleString()}","${l.message}"`
    ).join('\n');
    const blob = new Blob([`Timestamp,Message\n${csv}`], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'roms-activity-logs.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="activity-logs">
      <div className="logs-card">
        <div className="logs-header-row">
          <div>
            <h1>Activity Logs</h1>
            <p className="subtitle">Recent robot activities and events</p>
          </div>
          {canExport && (
            <button className="export-btn" onClick={handleExport}>
              Export CSV
            </button>
          )}
        </div>

        {loading && <p className="message">Loading activity logs...</p>}
        {error && <p className="message error">{error}</p>}

        {logs.length === 0 && !loading && !error ? (
          <p className="log-empty">No activity yet.</p>
        ) : (
          <div className="log-list">
            {logs.map((log, index) => (
              <div key={index} className="log-item">
                <span className="log-time">{new Date(log.timestamp).toLocaleString()}</span>
                <span className="log-message">{log.message}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ActivityLogs;