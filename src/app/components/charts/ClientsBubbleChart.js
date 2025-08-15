import React from 'react';

export default function ClientsBubbleChart({ data }) {
  const getBubbleStyle = (item, index) => {

    const baseSize = Math.min(Math.max(Math.sqrt(item.value) * 12, 60), 200);
    
    const positions = [
      { top: '30%', left: '65%', zIndex: 4 }, 
      { top: '45%', left: '35%', zIndex: 3 }, 
      { top: '45%', left: '55%', zIndex: 2 }, 
      { top: '65%', left: '45%', zIndex: 1 }  
    ];

    return {
      position: 'absolute',
      width: `${baseSize}px`,
      height: `${baseSize}px`,
      backgroundColor: item.color,
      borderRadius: '50%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: 'bold',
      fontSize: baseSize > 120 ? '18px' : baseSize > 80 ? '16px' : '14px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      transform: 'translate(-50%, -50%)',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      border: '2px solid rgba(255,255,255,0.3)',
      ...positions[index]
    };
  };

  const getTextStyle = (item) => {
    const baseSize = Math.min(Math.max(Math.sqrt(item.value) * 12, 60), 200);
    return {
      fontSize: baseSize > 120 ? '14px' : '12px',
      marginBottom: '2px',
      opacity: 0.9
    };
  };

  const getValueStyle = (item) => {
    const baseSize = Math.min(Math.max(Math.sqrt(item.value) * 12, 60), 200);
    return {
      fontSize: baseSize > 120 ? '22px' : baseSize > 80 ? '18px' : '16px',
      fontWeight: 'bold',
      lineHeight: '1'
    };
  };

  return (
    <div className="h-80 bg-white rounded-lg">
      <div className="flex justify-between items-center mb-4 px-4 pt-4">
        <h3 className="text-lg font-semibold text-gray-800">CLIENTS</h3>
        <button className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors">
          Download Report
        </button>
      </div>
      <div className="relative h-56 mx-4 bg-gray-50 rounded-lg overflow-hidden">
        {data.map((item, index) => (
          <div
            key={index}
            style={getBubbleStyle(item, index)}
            className="hover:scale-105 select-none"
            title={`${item.name}: ${item.value}`}
          >
            <div className="text-center">
              {item.shortName && (
                <div style={getTextStyle(item)}>{item.shortName}</div>
              )}
              <div style={getValueStyle(item)}>{item.value}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex justify-center gap-6 mt-4 px-4 pb-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            ></div>
            <span className="text-sm text-gray-600">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}