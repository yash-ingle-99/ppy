'use client';

import { useState } from 'react';

import Navigation from './components/layout/Navigation';
import MainCard from './components/ui/MainCard';
import TimeRangeFilter from './components/ui/TimeRangeFilter';
import StatCard from './components/ui/StatCard';
import Card from './components/ui/Card';
import ClientsBubbleChart from './components/charts/ClientsBubbleChart';
import SIPBusinessChart from './components/charts/SIPBusinessChart';
import MonthlyMISChart from './components/charts/MonthlyMISChart';
import { dashboardData } from './data/mockData';

export default function Dashboard() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('3d');

  const handleTimeRangeChange = (range) => {
    setSelectedTimeRange(range);
    console.log('Time range changed to:', range);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="p-6 space-y-8">
        {/* Main Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MainCard
            title="AUM"
            value={dashboardData.aum.value}
            momChange={dashboardData.aum.momChange}
            isPositive={dashboardData.aum.isPositive}
          />
          <MainCard
            title="SIP"
            value={dashboardData.sip.value}
            momChange={dashboardData.sip.momChange}
            isPositive={dashboardData.sip.isPositive}
          />
        </div>

        {/* Time Range Filter */}
        <TimeRangeFilter onFilterChange={handleTimeRangeChange} />

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <StatCard
            title="Purchases"
            value={dashboardData.stats.purchases}
            color="green"
          />
          <StatCard
            title="Redemptions"
            value={dashboardData.stats.redemptions}
            color="blue"
          />
          <StatCard
            title="Rej. Transactions"
            value={dashboardData.stats.rejectedTransactions}
            color="red"
          />
          <StatCard
            title="SIP Rejections"
            value={dashboardData.stats.sipRejections}
            color="red"
          />
          <StatCard
            title="New SIP"
            value={dashboardData.stats.newSip}
            color="purple"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-1 bg-white shadow-sm border border-gray-200 rounded-lg p-6">
            <ClientsBubbleChart data={dashboardData.clientsData} />
          </Card>
          <Card className="lg:col-span-1 bg-white shadow-sm border border-gray-200 rounded-lg p-6">
            <SIPBusinessChart data={dashboardData.sipBusinessData} />
          </Card>

          <Card className="lg:col-span-1 bg-white shadow-sm border border-gray-200 rounded-lg p-6">
            <MonthlyMISChart data={dashboardData.monthlyMISData} />
          </Card>
        </div>
      </div>
    </div>
  );
}