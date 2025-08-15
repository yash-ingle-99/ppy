// src/components/charts/MonthlyMISChart.js
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function MonthlyMISChart({ data }) {
  return (
    <div className="h-80">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">MONTHLY MIS</h3>
        <button className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors">
          View Report
        </button>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 20, right: 20, bottom: 40, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="month" />
          <YAxis domain={[-0.2, 0.6]} ticks={[-0.2, 0, 0.2, 0.4, 0.6]} />
          <Tooltip />
          <Legend />
          <Area 
            type="monotone" 
            dataKey="inflow" 
            stackId="1"
            stroke="#DC2626" 
            fill="#DC2626" 
            fillOpacity={0.6}
            name="inflow"
          />
          <Area 
            type="monotone" 
            dataKey="outflow" 
            stackId="1"
            stroke="#10B981" 
            fill="#10B981" 
            fillOpacity={0.6}
            name="outflow"
          />
          <Area 
            type="monotone" 
            dataKey="netflow" 
            stackId="1"
            stroke="#3B82F6" 
            fill="#3B82F6" 
            fillOpacity={0.6}
            name="netflow"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}