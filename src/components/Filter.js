import React from 'react';

const Filter = ({ value, onChange, options }) => {
  return (
    <div className="filter">
      <select 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="filter-select"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;