import React, { useState, useEffect } from 'react';
import { Bell, X, Check, CheckCheck, AlertCircle, Info, Package, Heart } from 'lucide-react';
import { dashboardAPI } from '../../../services/dashboardAPI';
import { toast } from 'react-toastify';

const NotificationsSection = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const response = await dashboardAPI.getNotifications();
      setNotifications(response.data.results || response.data);
      setUnreadCount(response.data.results?.filter(n => !n.is_read).length || 0);
    } catch (error) {
      console.error('Failed to fetch notifications, using fallback data:', error);
      // Use fallback data for development
      setNotifications([
        {
          id: 1,
          title: 'Order Delivered',
          message: 'Your Premium Product Package has been delivered',
          type: 'order',
          is_read: false,
          created_at: '2024-01-15T10:30:00Z'
        },
        {
          id: 2,
          title: 'Added to Wishlist',
          message: 'Smart Fitness Watch',
          type: 'wishlist',
          is_read: true,
          created_at: '2024-01-14T14:20:00Z'
        }
      ]);
      setUnreadCount(1);
      toast.error('Using demo data - backend not available');
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      await dashboardAPI.markNotificationRead(id);
      setNotifications(notifications.map(n =>
        n.id === id ? { ...n, is_read: true } : n
      ));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      toast.error('Failed to mark notification as read');
    }
  };

  const markAllAsRead = async () => {
    try {
      await dashboardAPI.markAllNotificationsRead();
      setNotifications(notifications.map(n => ({ ...n, is_read: true })));
      setUnreadCount(0);
      toast.success('All notifications marked as read');
    } catch (error) {
      toast.error('Failed to mark all notifications as read');
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'order':
        return <Package className="text-blue-600" />;
      case 'promotion':
        return <AlertCircle className="text-green-600" />;
      case 'system':
        return <Info className="text-gray-600" />;
      case 'wishlist':
        return <Heart className="text-red-600" />;
      default:
        return <Bell className="text-gray-600" />;
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-16 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Notifications</h1>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
            >
              <CheckCheck size={18} />
              <span>Mark All Read</span>
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">No notifications</h3>
            <p className="text-gray-500 dark:text-gray-400">You're all caught up!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 rounded-lg border transition-colors ${
                  notification.is_read
                    ? 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                    : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                          {notification.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                          {new Date(notification.created_at).toLocaleString()}
                        </p>
                      </div>

                      {!notification.is_read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
                        >
                          <Check size={16} />
                          <span className="text-xs">Mark Read</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsSection;
