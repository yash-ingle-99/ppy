import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function SIPBusinessChart({ data }) {
  return (
    <div className="h-80 bg-white rounded-lg">
      <div className="flex justify-between items-center mb-4 px-4 pt-4">
        <h3 className="text-lg font-semibold text-gray-800">SIP BUSINESS CHART</h3>
        <button className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors">
          View Report
        </button>
      </div>
      
      <div className="px-4 pb-4">
        <ResponsiveContainer width="100%" height={240}>
          <ComposedChart data={data} margin={{ top: 20, right: 30, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
            />
            <YAxis 
              yAxisId="left" 
              domain={[0, 2.4]} 
              ticks={[0, 0.8, 1.6, 2.4]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
            />
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              domain={[90, 120]} 
              ticks={[100, 110, 120]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6B7280' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="rect"
            />
            <Bar 
              yAxisId="left" 
              dataKey="amount" 
              fill="#3B82F6" 
              name="amount"
              radius={[2, 2, 0, 0]}
            />
            <Line 
              yAxisId="right" 
              type="monotone" 
              dataKey="count" 
              stroke="#DC2626" 
              strokeWidth={3}
              name="count"
              dot={{ fill: '#DC2626', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#DC2626' }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}