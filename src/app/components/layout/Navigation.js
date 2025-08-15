import { Search, Filter, Bell, Star, Settings, User, HelpCircle, LogOut } from 'lucide-react';
import { navItems } from '../../data/mockData';

export default function Navigation() {
  return (
    <div>
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">W</span>
              </div>
              <span className="text-xl font-bold text-gray-800">Wealth Elite</span>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Live portfolio"
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900 w-48"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Filter className="h-5 w-5 text-gray-600 cursor-pointer hover:text-gray-800" />
            <Bell className="h-5 w-5 text-gray-600 cursor-pointer hover:text-gray-800" />
            <Star className="h-5 w-5 text-gray-600 cursor-pointer hover:text-gray-800" />
            <Settings className="h-5 w-5 text-gray-600 cursor-pointer hover:text-gray-800" />
            <User className="h-5 w-5 text-gray-600 cursor-pointer hover:text-gray-800" />
            <HelpCircle className="h-5 w-5 text-gray-600 cursor-pointer hover:text-gray-800" />
            <button className="text-sm text-red-600 font-medium hover:text-red-700">
              LOGOUT
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Menu - Red theme */}
      <div className="bg-red-600 text-white">
        <div className="overflow-x-auto">
          <div className="flex space-x-1 px-6 py-2 min-w-max">
            {navItems.map((item, index) => (
              <button
                key={index}
                className="px-4 py-2 text-sm font-medium text-white hover:bg-red-700 rounded-md transition-colors whitespace-nowrap"
              >
                {item}
                {(item === "INSURANCE" || item === "ASSETS" || item === "OTHER") && (
                  <span className="ml-1">▼</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}