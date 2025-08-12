import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaCrown, FaLock } from "react-icons/fa";

const NotificationPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [initialLoad, setInitialLoad] = useState(true);
  const [currentUserProfileType, setCurrentUserProfileType] = useState(false);

  const token = localStorage.getItem("token");

  // ✅ Ask permission for browser notifications on first load
  useEffect(() => {
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission().then((permission) => {
        console.log("Notification permission:", permission);
      });
    }
  }, []);

  // ✅ Fetch user profile type (premium check)
  const fetchUserProfileType = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/users/profile-type', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      console.log("Profile type response:", res.data);
      
      // Check for both 'premium' and 'Premium' (case-insensitive)
      const isPremium = res.data.profileType?.toLowerCase() === 'premium';
      setCurrentUserProfileType(isPremium);
      console.log("Is Premium User:", isPremium);
      
    } catch (error) {
      console.error("Failed to fetch profile type:", error);
      setCurrentUserProfileType(false); // Default to false on error
    }
  };

  // ✅ Fetch notifications (manually triggered or on refresh)
  const fetchNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const newNotifs = res.data.notifications.filter((n) => {
        return !notifications.some((old) => old._id === n._id);
      });

      if (!initialLoad && newNotifs.length > 0) {
        newNotifs.forEach((notif) => {
          showBrowserNotification(notif.message);
        });
      }

      setNotifications(res.data.notifications);
      setInitialLoad(false);
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    }
  };

  // ✅ Show browser notification
  const showBrowserNotification = (message) => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("🔔 New Notification", {
        body: message,
        icon: "/icon.png", // Optional
      });
    }
  };

  // ✅ Fetch profile type and notifications on first mount
  useEffect(() => {
    const initialize = async () => {
      if (token) {
        await fetchUserProfileType();
      }
      await fetchNotifications();
    };
    initialize();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Notifications</h1>
        
        {/* Premium status indicator */}
        {currentUserProfileType && (
          <div className="flex items-center bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
            <FaCrown className="mr-1" />
            Premium Member
          </div>
        )}
      </div>

      {/* Show upgrade banner for non-premium users */}
      {!currentUserProfileType && (
        <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-4 rounded-lg shadow-md mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg flex items-center">
                <FaCrown className="mr-2" /> Upgrade to Premium
              </h3>
              <p>View who liked your profile and get unlimited access</p>
            </div>
            <button 
              onClick={() => {
                alert("Upgrade to Premium for full access!");
                // You can redirect to upgrade page here
              }}
              className="bg-white text-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-red-50 transition"
            >
              Upgrade Now
            </button>
          </div>
        </div>
      )}

      {/* ✅ Refresh Button */}
      <button
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick={fetchNotifications}
      >
        Refresh Notifications
      </button>

      {notifications.length === 0 ? (
        <p className="text-gray-600">No notifications.</p>
      ) : (
        <ul className="space-y-4">
          {notifications.map((notif) => (
            <li
              key={notif._id}
              className="p-4 bg-white rounded-lg shadow border border-gray-200"
            >
              <div className="flex justify-between items-center">
                <div className="flex-grow">
                  {/* Premium check: Show different content based on user type */}
                  {currentUserProfileType ? (
                    // Premium users can see who liked them and view profiles
                    <Link
                      to={`/profile/${notif.sender._id}`}
                      className="text-blue-600 hover:underline block"
                    >
                      {notif.message}
                    </Link>
                  ) : (
                    // Non-premium users see generic message
                    <div className="space-y-2">
                      <p className="text-gray-700">Someone liked your profile</p>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => {
                            alert("Upgrade to Premium to see who liked you!");
                            // You can redirect to upgrade page here
                          }}
                          className="flex items-center bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600 transition"
                        >
                          <FaLock className="mr-1" />
                          Upgrade Now
                        </button>
                        <span className="text-xs text-gray-500">
                          Upgrade to see who liked you
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                
                <span className="text-sm text-gray-400 ml-4">
                  {new Date(notif.createdAt).toLocaleString()}
                </span>
              </div>

              {/* Show additional View Profile button for premium users */}
              {currentUserProfileType && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <Link
                    to={`/profile/${notif.sender._id}`}
                    className="inline-flex items-center bg-red-100 text-red-600 px-3 py-1 rounded-lg hover:bg-red-200 transition text-sm"
                  >
                    View Profile
                  </Link>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NotificationPage;
