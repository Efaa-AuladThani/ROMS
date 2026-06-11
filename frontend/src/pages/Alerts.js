import { useEffect, useState, useRef } from 'react';
import './Page.css';
import './Alerts.css';

function Alerts({ canAcknowledge = false }) {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [acknowledgedAlerts, setAcknowledgedAlerts] = useState([]);
  const intervalRef = useRef(null);

  const generateRealisticAlerts = () => {
    const alertMessages = [
      {
        type: 'critical',
        robot: 'Robot-04',
        row: 4,
        message: 'Brush motor malfunction - immediate maintenance required',
      },
      {
        type: 'critical',
        robot: 'Robot-05',
        row: 5,
        message: 'Emergency stop activated - manual reset required',
      },
      {
        type: 'warning',
        robot: 'Robot-01',
        row: 1,
        message: 'Brush rotation slower than expected',
      },
      {
        type: 'warning',
        robot: 'Robot-02',
        row: 2,
        message: 'Low battery - returning to charging station',
      },
      {
        type: 'critical',
        robot: 'Robot-03',
        row: 3,
        message: 'Maintenance check overdue - inspection required',
      },
    ];

    const now = new Date();
    const generatedAlerts = [];
    const usedAlerts = new Set();
    const alertCount = 1;

    while (generatedAlerts.length < alertCount) {
      const randomIndex = Math.floor(Math.random() * alertMessages.length);
      if (!usedAlerts.has(randomIndex)) {
        usedAlerts.add(randomIndex);
        const alertMsg = alertMessages[randomIndex];
        const minutesAgo = Math.floor(Math.random() * 40) + 5;
        const timestamp = new Date(now.getTime() - minutesAgo * 60000);
        generatedAlerts.push({ ...alertMsg, timestamp: timestamp.toISOString() });
      }
    }

    return generatedAlerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  };

  useEffect(() => {
    setAlerts(generateRealisticAlerts());
    setLoading(false);
    intervalRef.current = setInterval(() => {
      setAlerts(generateRealisticAlerts());
    }, 300000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleAcknowledge = (index) => {
    setAcknowledgedAlerts(prev => [...prev, index]);
  };

  const activeAlerts = alerts.filter((_, index) => !acknowledgedAlerts.includes(index));

  return (
    <div className="page">
      <div className="alerts-container">
        <h1 className="alerts-title">System Alerts</h1>

        {loading ? (
          <p>Loading alerts...</p>
        ) : (
          <div className="active-alerts-section">
            <h2 className="active-alerts-title">Active Alerts</h2>

            {activeAlerts.length === 0 ? (
              <p className="no-active-alerts">No active alerts</p>
            ) : (
              <div className="alerts-list">
                {activeAlerts.map((alert, index) => {
                  const timeString = new Date(alert.timestamp).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <div key={index} className={`alert-card alert-${alert.type}`}>
                      <div className="alert-icon">⚠️</div>

                      <div className="alert-body">
                        <div className="alert-robot-and-title">
                          <span className="alert-robot-id">{alert.robot}</span>
                          <span className="alert-title">{alert.message}</span>
                        </div>
                        <div className="alert-description">
                          Robot requires immediate attention.
                        </div>
                        <div className="alert-meta-info">
                          <span className="alert-time">{timeString}</span>
                          <span className="alert-row">Row {alert.row}</span>
                        </div>
                      </div>

                      {canAcknowledge && (
                        <button
                          className="alert-acknowledge-btn"
                          onClick={() => handleAcknowledge(index)}
                        >
                          Acknowledge
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Alerts;