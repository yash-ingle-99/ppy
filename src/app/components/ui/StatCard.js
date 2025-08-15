import { FileText, ArrowUpFromLine, XCircle, X, TrendingUp } from 'lucide-react';

export default function StatCard({ title, value, icon: Icon, color = "blue" }) {
  const getIcon = (title) => {
    switch (title) {
      case "Purchases":
        return <FileText className="h-6 w-6" />;
      case "Redemptions":
        return <ArrowUpFromLine className="h-6 w-6" />;
      case "Rej. Transactions":
        return <XCircle className="h-6 w-6" />;
      case "SIP Rejections":
        return <X className="h-6 w-6" />;
      case "New SIP":
        return <TrendingUp className="h-6 w-6" />;
      default:
        return <FileText className="h-6 w-6" />;
    }
  };

  const colorClasses = {
    blue: "text-blue-600 bg-blue-100",
    green: "text-green-600 bg-green-100",
    red: "text-red-600 bg-red-100",
    yellow: "text-yellow-600 bg-yellow-100",
    purple: "text-purple-600 bg-purple-100"
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-full ${colorClasses[color]}`}>
          {getIcon(title)}
        </div>
        <button className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors">
          View Report
        </button>
      </div>
      
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value.count}</p>
        <p className="text-sm text-gray-500">{value.amount}</p>
      </div>
    </div>
  );
}