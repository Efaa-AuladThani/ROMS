import './Page.css';
import './Schedule.css';
import { useState } from 'react';

const ROBOTS = ['Robot-01', 'Robot-02', 'Robot-03', 'Robot-04', 'Robot-05'];

const ROBOT_ROW_MAP = {
  'Robot-01': 'Row 1',
  'Robot-02': 'Row 2',
  'Robot-03': 'Row 3',
  'Robot-04': 'Row 4',
  'Robot-05': 'Row 5',
};

function Schedule() {
  const [tasks, setTasks] = useState([
    { id: 1, timeStart: '09:00', timeEnd: '11:00', robot: 'Robot-01', row: 'Row 1', status: 'Completed' },
    { id: 2, timeStart: '09:30', timeEnd: '11:30', robot: 'Robot-03', row: 'Row 3', status: 'Active' },
    { id: 3, timeStart: '13:00', timeEnd: '15:00', robot: 'Robot-02', row: 'Row 2', status: 'Pending' },
    { id: 4, timeStart: '14:00', timeEnd: '16:00', robot: 'Robot-04', row: 'Row 4', status: 'Pending' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ timeStart: '', timeEnd: '', robot: 'Robot-01' });
  const [error, setError] = useState('');

  const handleAddTask = () => {
    setForm({ timeStart: '', timeEnd: '', robot: 'Robot-01' });
    setError('');
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (!form.timeStart || !form.timeEnd) {
      setError('Please fill in both time fields.');
      return;
    }
    if (form.timeStart >= form.timeEnd) {
      setError('End time must be after start time.');
      return;
    }
    const newTask = {
      id: Date.now(),
      timeStart: form.timeStart,
      timeEnd: form.timeEnd,
      robot: form.robot,
      row: ROBOT_ROW_MAP[form.robot],
      status: 'Pending',
    };
    setTasks(prev => [...prev, newTask].sort((a, b) => a.timeStart.localeCompare(b.timeStart)));
    setShowModal(false);
  };

  const getStatusClass = (status) => `status-badge status-${status.toLowerCase()}`;

  return (
    <div className="page">
      <div className="page-card">
        <div className="schedule-header">
          <div className="header-top">
            <h1>Weekly Schedule</h1>
            <button className="btn-add-task" onClick={handleAddTask}>ADD TASK</button>
          </div>
        </div>

        <div className="tasks-container">
          {tasks.map((task) => (
            <div key={task.id} className="task-card">
              <div className="task-time">
                <span className="time-range">{task.timeStart} - {task.timeEnd}</span>
              </div>
              <div className="task-info">
                <span className="robot-name">{task.robot}</span>
                <span className="robot-row">{task.row}</span>
              </div>
              <div className="task-status">
                <span className={getStatusClass(task.status)}>{task.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Task</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>x</button>
            </div>

            <div className="modal-body">
              {error && <div className="modal-error">{error}</div>}

              <div className="modal-field">
                <label>Start Time</label>
                <input
                  type="time"
                  value={form.timeStart}
                  onChange={e => setForm({ ...form, timeStart: e.target.value })}
                />
              </div>
              <div className="modal-field">
                <label>End Time</label>
                <input
                  type="time"
                  value={form.timeEnd}
                  onChange={e => setForm({ ...form, timeEnd: e.target.value })}
                />
              </div>
              <div className="modal-field">
                <label>Robot</label>
                <select
                  value={form.robot}
                  onChange={e => setForm({ ...form, robot: e.target.value })}
                >
                  {ROBOTS.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-add-task" onClick={handleSubmit}>Add Task</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Schedule;