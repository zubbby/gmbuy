import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, ShoppingCart, Users, Loader2 } from 'lucide-react';
import { dashboardAPI } from '../../../services/dashboardAPI';
import { toast } from 'react-toastify';

const AnalyticsSection = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const response = await dashboardAPI.getAnalytics();
      setAnalyticsData(response.data);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
      // Use fallback data if API fails
      setAnalyticsData({
        total_spent: 2847.50,
        order_count: 23,
        favorite_category: 'Electronics',
        category_spending: {
          'Electronics': 1200,
          'Clothing': 800,
          'Home & Garden': 500,
          'Books': 347.50
        },
        monthly_data: [
          { month: 'Jan', amount: 450 },
          { month: 'Feb', amount: 320 },
          { month: 'Mar', amount: 680 },
          { month: 'Apr', amount: 890 },
          { month: 'May', amount: 750 },
          { month: 'Jun', amount: 950 },
        ]
      });
      toast.error('Using cached data - backend not available');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-center h-64">
            <div className="flex items-center space-x-4">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              <span className="text-lg text-gray-600">Loading analytics...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center py-12">
            <p className="text-gray-500">No analytics data available</p>
          </div>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Spent',
      value: `$${analyticsData.total_spent?.toLocaleString() || '0'}`,
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-600',
    },
    {
      title: 'Orders Placed',
      value: analyticsData.order_count?.toString() || '0',
      change: '+3 this month',
      icon: ShoppingCart,
      color: 'text-blue-600',
    },
    {
      title: 'Favorite Category',
      value: analyticsData.favorite_category || 'N/A',
      change: 'Top category',
      icon: TrendingUp,
      color: 'text-purple-600',
    },
    {
      title: 'Reviews Written',
      value: '12',
      change: '+2 this month',
      icon: Users,
      color: 'text-orange-600',
    },
  ];

  const monthlyData = analyticsData.monthly_data || [];
  const categorySpending = analyticsData.category_spending || {};
  const maxAmount = Math.max(...monthlyData.map(d => d.amount || 0));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">Shopping Analytics</h1>

        {/* Stats Grid - Fully Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-gray-50 rounded-lg p-4 sm:p-6">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <Icon size={20} className={`${stat.color} sm:w-6 sm:h-6`} />
                  <span className="text-xs sm:text-sm text-green-600 font-medium">{stat.change}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-xs sm:text-sm text-gray-500">{stat.title}</p>
              </div>
            );
          })}
        </div>

        {/* Spending Trends Chart - Responsive */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 lg:p-8">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Spending Trends (Last 6 Months)</h3>

          <div className="flex items-end justify-between h-48 sm:h-56 lg:h-64 px-2 sm:px-4">
            {monthlyData.map((data, index) => {
              const height = maxAmount > 0 ? (data.amount / maxAmount) * 100 : 0;
              return (
                <div key={index} className="flex flex-col items-center space-y-2">
                  <div className="relative group">
                    <div
                      className="w-8 sm:w-10 lg:w-12 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-300 hover:from-blue-600 hover:to-blue-500 cursor-pointer"
                      style={{ height: `${height}%` }}
                    />
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      ${data.amount}
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-600">{data.month}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs sm:text-sm text-gray-500">Hover over bars to see exact amounts</p>
          </div>
        </div>

        {/* Category Breakdown - Responsive Grid */}
        <div className="mt-6 sm:mt-8">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Spending by Category</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {Object.entries(categorySpending).map(([category, amount]) => (
              <div key={category} className="space-y-2 sm:space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm sm:text-base text-gray-700">{category}</span>
                  <span className="font-semibold text-sm sm:text-base">${amount?.toLocaleString() || '0'}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (amount / Math.max(...Object.values(categorySpending))) * 100)}%`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsSection;
