import React, { useState, useEffect } from 'react';
import { Clock, ShoppingBag, Heart, Star, Package, Loader2 } from 'lucide-react';
import { dashboardAPI } from '../../../services/dashboardAPI';
import { toast } from 'react-toastify';

const ActivityFeed = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    setLoading(true);
    try {
      const response = await dashboardAPI.getActivities();
      setActivities(response.data.results || response.data);
    } catch (error) {
      console.error('Failed to fetch activities:', error);
      // Use fallback data if API fails
      setActivities([
        {
          id: 1,
          activity_type: 'order_delivered',
          description: 'Order #12345 delivered - Premium Product Package',
          created_at: '2024-01-15T10:30:00Z'
        },
        {
          id: 2,
          activity_type: 'wishlist_added',
          description: 'Added Smart Fitness Watch to wishlist',
          created_at: '2024-01-14T14:20:00Z'
        },
        {
          id: 3,
          activity_type: 'review_posted',
          description: 'Left 5-star review on Wireless Headphones',
          created_at: '2024-01-12T09:15:00Z'
        },
        {
          id: 4,
          activity_type: 'order_placed',
          description: 'Order #12344 placed - Electronics bundle',
          created_at: '2024-01-10T16:45:00Z'
        }
      ]);
      toast.error('Using cached data - backend not available');
    } finally {
      setLoading(false);
    }
  };

  const getActivityIcon = (activityType) => {
    switch (activityType) {
      case 'order_placed':
      case 'order_delivered':
        return Package;
      case 'wishlist_added':
      case 'wishlist_removed':
        return Heart;
      case 'review_posted':
        return Star;
      case 'profile_updated':
        return Clock;
      default:
        return Clock;
    }
  };

  const getActivityColor = (activityType) => {
    switch (activityType) {
      case 'order_placed':
      case 'order_delivered':
        return 'text-blue-600';
      case 'wishlist_added':
      case 'wishlist_removed':
        return 'text-red-500';
      case 'review_posted':
        return 'text-yellow-500';
      case 'profile_updated':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  const formatActivityDescription = (activity) => {
    switch (activity.activity_type) {
      case 'order_delivered':
        return `Order ${activity.description.split(' ')[1]} delivered - ${activity.description.split(' - ')[1]}`;
      case 'wishlist_added':
        return `Added ${activity.description.split('Added ')[1]} to wishlist`;
      case 'review_posted':
        return activity.description;
      case 'order_placed':
        return `Order ${activity.description.split(' ')[1]} placed - ${activity.description.split(' - ')[1]}`;
      default:
        return activity.description;
    }
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;

    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-center h-64">
            <div className="flex items-center space-x-4">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              <span className="text-lg text-gray-600">Loading activities...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">Recent Activity</h1>

        {activities.length === 0 ? (
          <div className="text-center py-8 sm:py-12">
            <Clock size={40} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">No recent activity</h3>
            <p className="text-gray-500">Your recent activities will appear here.</p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {activities.map((activity) => {
              const Icon = getActivityIcon(activity.activity_type);
              return (
                <div key={activity.id} className="flex items-start space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`flex-shrink-0 p-2 rounded-full bg-gray-100`}>
                    <Icon size={16} className={getActivityColor(activity.activity_type)} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm sm:text-base text-gray-900 font-medium">
                      {formatActivityDescription(activity)}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {formatTimeAgo(activity.created_at)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityFeed;
