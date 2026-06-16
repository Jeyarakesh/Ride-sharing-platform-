import React from 'react';
import { Sun, Moon } from 'lucide-react';
import './ShiftSelector.css';

const ShiftSelector = ({ activeShift, onShiftChange }) => {
  return (
    <div className="shift-selector">
      <button
        className={`shift-btn ${activeShift === 'morning' ? 'active morning' : ''}`}
        onClick={() => onShiftChange('morning')}
      >
        <Sun size={18} />
        <div className="shift-info">
          <span className="shift-label">Morning Shift</span>
          <span className="shift-time">6:00 – 10:00 AM</span>
        </div>
        <span className="shift-tag">Professionals</span>
      </button>

      <button
        className={`shift-btn ${activeShift === 'evening' ? 'active evening' : ''}`}
        onClick={() => onShiftChange('evening')}
      >
        <Moon size={18} />
        <div className="shift-info">
          <span className="shift-label">Evening Shift</span>
          <span className="shift-time">4:00 – 8:00 PM</span>
        </div>
        <span className="shift-tag">Students</span>
      </button>
    </div>
  );
};

export default ShiftSelector;
