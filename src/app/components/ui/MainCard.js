import { TrendingUp, TrendingDown } from 'lucide-react';

export default function MainCard({ title, value, momChange, isPositive }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">Current {title}</p>
          <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        </div>
        <button className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors">
          View Report
        </button>
      </div>
      
      <div className="flex items-center space-x-2 mb-4">
        {isPositive ? (
          <TrendingUp className="h-4 w-4 text-green-500" />
        ) : (
          <TrendingDown className="h-4 w-4 text-red-500" />
        )}
        <span className={`text-sm font-medium ${
          isPositive ? 'text-green-500' : 'text-red-500'
        }`}>
          ▲ {momChange} MoM
        </span>
      </div>
      
      <div className="mt-auto">
        <span className="text-sm text-green-600 font-medium cursor-pointer">
          View Trend
        </span>
      </div>
    </div>
  );
}