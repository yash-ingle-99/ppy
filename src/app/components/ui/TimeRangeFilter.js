'use client';

import { useState } from 'react';
import { timeRanges } from '../../data/mockData';

export default function TimeRangeFilter({ onFilterChange }) {
  const [activeFilter, setActiveFilter] = useState('3d');

  const handleFilterClick = (value) => {
    setActiveFilter(value);
    if (onFilterChange) {
      onFilterChange(value);
    }
  };

  return (
    <div className="flex justify-center mb-6">
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {timeRanges.map((range) => (
          <button
            key={range.value}
            onClick={() => handleFilterClick(range.value)}
            className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
              activeFilter === range.value
                ? 'bg-red-500 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-200'
            }`}
          >
            {range.label}
          </button>
        ))}
      </div>
    </div>
  );
}