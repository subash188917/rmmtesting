import React, { useEffect, useState } from "react";
import { FiMapPin, FiHeart, FiSearch, FiEye } from "react-icons/fi";
import { FaHeart, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { userService } from "../services/userService";
import { actionService } from "../services/actionService";

const SearchPage = () => {
  const [filters, setFilters] = useState({
    age: "",
    location: "",
    religion: "",
    caste: "",
  });

  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [currentUserProfileType, setCurrentUserProfileType] = useState(false);

  const navigate = useNavigate();

  // Send interest function using service
  const sendInterest = async (receiverId) => {
    try {
      await actionService.sendInterest(receiverId);
      alert("Interest sent successfully!");
    } catch (error) {
      console.error("Error sending interest:", error);
      alert(
        error.response?.data?.message || "Failed to send interest. Please try again."
      );
    }
  };

  // Fetch current user ID using service
  const fetchCurrentUser = async () => {
    try {
      const userData = await userService.getCurrentUser();
      const userId = userData.id || userData._id || userData.profile?._id || null;
      setCurrentUserId(userId);
    } catch (error) {
      console.error("Error fetching current user ID", error);
      setCurrentUserId(null);
    }
  };

  // Fetch user profile type using service
  const fetchUserProfileType = async () => {
    try {
      const profileTypeData = await userService.getUserProfileType();
      console.log("Profile type response:", profileTypeData);
      
      const isPremium = profileTypeData.profileType?.toLowerCase() === 'premium';
      setCurrentUserProfileType(isPremium);
      console.log("Is Premium User:", isPremium);
      
    } catch (error) {
      console.error("Failed to fetch profile type:", error);
      setCurrentUserProfileType(false);
    }
  };

  // Fetch profiles using service
  const fetchProfiles = async () => {
    setLoading(true);
    try {
      const profilesData = await userService.getAllUsers(filters);
      setProfiles(profilesData.users || profilesData);
    } catch (error) {
      console.error("Error fetching profiles:", error);
      alert("Error fetching profiles");
    }
    setLoading(false);
  };

  // Initialize data
  useEffect(() => {
    const initialize = async () => {
      await fetchCurrentUser();
      await fetchUserProfileType();
    };
    initialize();
  }, []);

  // Fetch profiles when currentUserId is available
  useEffect(() => {
    if (currentUserId) {
      fetchProfiles();
    }
  }, [currentUserId]);

  // Handle filter changes
  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    fetchProfiles();
  };

  // Handle like/unlike using service
  const handleLike = async (profileId) => {
    try {
      const updatedLikes = await userService.toggleLike(profileId);

      // Update the likes array locally
      setProfiles((prevProfiles) =>
        prevProfiles.map((profile) =>
          profile._id === profileId
            ? { ...profile, likes: updatedLikes.likes }
            : profile
        )
      );
    } catch (error) {
      console.error("Error toggling like:", error);
      alert("Error toggling like");
    }
  };

  return (
    <div className="min-h-screen bg-white p-4">
      {/* Filters Section */}
      <form
        onSubmit={handleSearch}
        className="bg-orange-100 p-4 rounded-lg shadow mb-6"
      >
        <h2 className="text-xl font-semibold mb-4 text-red-600">Search Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["age", "location", "religion", "caste"].map((field) => (
            <input
              key={field}
              type="text"
              name={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={filters[field]}
              onChange={handleFilterChange}
              className="p-2 border border-orange-300 rounded"
            />
          ))}
        </div>
        <button
          type="submit"
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded flex items-center hover:bg-red-600 transition"
        >
          <FiSearch className="mr-2" />
          Search
        </button>
      </form>

      {/* Profiles Section */}
      {loading ? (
        <div className="text-center text-orange-600">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.length === 0 ? (
            <div className="col-span-full text-gray-600">No profiles found.</div>
          ) : (
            profiles.map((profile) => {
              const isLiked =
                Array.isArray(profile.likes) &&
                currentUserId &&
                profile.likes.some(
                  (id) => id.toString() === currentUserId.toString()
                );

              return (
                <div
                  key={profile._id}
                  className="bg-white rounded-xl shadow-md p-4 border-2 hover:shadow-lg transition border-orange-200"
                >
                  <div className="relative">
                    <img
                      src={`http://localhost:5000${profile.profilePhoto}`}
                      alt={profile.name || 'Profile'}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                      onError={(e) => {
                        e.target.src = '/default-profile.png';
                      }}
                    />
                  </div>

                  <h3 className="text-lg font-bold text-red-700">{profile.name}</h3>
                  <p className="text-gray-600">
                    {profile.age} yrs • {profile.religion}
                  </p>
                  <p className="text-gray-600 flex items-center">
                    <FiMapPin className="mr-1" /> {profile.location}
                  </p>
                  <p className="text-gray-600">{profile.occupation}</p>

                  <div className="mt-4 space-y-2">
                    {/* Like button */}
                    <div className="flex justify-end">
                      <button
                        onClick={() => handleLike(profile._id)}
                        className="flex items-center justify-center p-2 rounded-full focus:outline-none hover:bg-red-200 transition"
                      >
                        {isLiked ? (
                          <FaHeart className="text-red-500" />
                        ) : (
                          <FiHeart />
                        )}
                      </button>
                    </div>

                    {/* Action buttons */}
                    <div className="flex justify-between space-x-2">
                      {currentUserProfileType ? (
                        <button 
                          onClick={() => navigate(`/profile/${profile._id}`)}
                          className="flex items-center bg-red-100 text-red-600 px-3 py-2 rounded-lg hover:bg-red-200 transition text-sm"
                        >
                          <FiEye className="mr-1" /> View Full Profile
                        </button>
                      ) : (
                        <button 
                          onClick={() => alert("Upgrade to Premium to view full profiles!")}
                          className="flex items-center bg-gray-100 text-gray-500 px-3 py-2 rounded-lg cursor-not-allowed text-sm"
                          disabled
                        >
                          <FaLock className="mr-1" /> Premium Required
                        </button>
                      )}
                    </div>

                    {!currentUserProfileType && (
                      <div className="text-center pt-2">
                        <button 
                          onClick={() => alert("Upgrade to Premium for unlimited access!")}
                          className="bg-yellow-500 text-white px-4 py-1 rounded text-xs hover:bg-yellow-600 transition"
                        >
                          Upgrade Now
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default SearchPage;
