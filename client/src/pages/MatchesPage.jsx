import React, { useState, useContext, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaHandshake, FaCrown, FaCheck, FaEye, FaLock, FaHeart } from 'react-icons/fa';
import { FiHeart } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { userService } from '../services/userService';

const MatchesPage = () => {
  const { user } = useContext(AuthContext); // Removed token since we're using cookies
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentUserProfileType, setCurrentUserProfileType] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    if (!user) {
      alert("Please login to view your matches.");
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch current user profile to get ID
        const userProfile = await userService.getProfile();
        const userId = userProfile.profile?._id || userProfile.id || userProfile._id;
        setCurrentUserId(userId);

        // Fetch matches using service
        const matchesData = await userService.getMatches();
        const matches = Array.isArray(matchesData?.recommendations) ? matchesData.recommendations : [];
        setMatches(matches);
        
      } catch (err) {
        console.error("Failed to fetch data:", err);
        setError(err.message || "Failed to load data");
        setMatches([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, navigate]);

  // Fetch user profile type
  useEffect(() => {
    const fetchUserProfileType = async () => {
      try {
        const profileTypeData = await userService.getProfileType();
        console.log("Profile type response:", profileTypeData);
        
        // Check for both 'premium' and 'Premium' (case-insensitive)
        const isPremium = profileTypeData.profileType?.toLowerCase() === 'premium';
        setCurrentUserProfileType(isPremium);
        console.log("Is Premium User:", isPremium);
        
      } catch (error) {
        console.error("Failed to fetch profile type:", error);
        setCurrentUserProfileType(false); // Default to false on error
      }
    };

    if (user) {
      fetchUserProfileType();
    }
  }, [user]);

  // Like/unlike profile toggle using service
  const handleLike = async (profileId) => {
    try {
      const result = await userService.toggleLike(profileId);

      // Update the likes array of the liked profile locally using backend response
      setMatches((prevMatches) =>
        prevMatches.map((match) =>
          match._id === profileId
            ? { ...match, likes: result.likes }
            : match
        )
      );
    } catch (error) {
      console.error("Error toggling like:", error);
      alert("Error toggling like");
    }
  };

  console.log("matches:", matches);
  console.log("currentUserProfileType:", currentUserProfileType);
  
  if (!user) return null;

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-orange-50 py-8 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-red-600">Loading your matches...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-orange-50 py-8 px-4 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-md max-w-md text-center">
          <h3 className="text-xl font-bold text-red-600 mb-2">Error loading matches</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // No matches state
  if (matches.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-orange-50 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-red-600 mb-2"
          >
            No Matches Found
          </motion.h1>
          <p className="text-orange-600 mb-6">We couldn't find any matches for you at this time.</p>
          <button 
            onClick={() => navigate('/search')}
            className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition"
          >
            Browse Profiles
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-orange-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-red-600 mb-2"
          >
            Your Matches
          </motion.h1>
          <p className="text-orange-600 mb-6">Discover your perfect life partner</p>

          {/* Show upgrade banner only for non-premium users */}
          {!currentUserProfileType && (
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-4 rounded-lg shadow-md mb-8"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg flex items-center">
                    <FaCrown className="mr-2" /> Upgrade to Premium
                  </h3>
                  <p>Get unlimited access to profiles and premium features</p>
                </div>
                <button className="bg-white text-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-red-50 transition">
                  Upgrade Now
                </button>
              </div>
            </motion.div>
          )}

          {/* Show premium status for premium users */}
          {currentUserProfileType && (
            <motion.div
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white p-4 rounded-lg shadow-md mb-8"
            >
              <div className="flex justify-center items-center">
                <FaCrown className="mr-2" />
                <span className="font-bold">Premium Member - Full Access Enabled</span>
              </div>
            </motion.div>
          )}
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-red-700 mb-4 border-b pb-2">
            Recommendations ({matches.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {matches.map((match) => {
              // Check if current user has liked this match
              const isLiked =
                Array.isArray(match.likes) &&
                currentUserId &&
                match.likes.some(
                  (id) => id.toString() === currentUserId.toString()
                );

              return (
                <motion.div
                  key={match._id || match.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`bg-white rounded-xl overflow-hidden shadow-md border-2 ${
                    match.isMutualLike ? 'border-green-400' : 'border-red-200'
                  }`}
                >
                  <div className="relative">
                    {!match.isMutualLike && (
                      <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                        <div className="absolute inset-0 backdrop-blur-sm"></div>
                        <div className="relative z-10 bg-white bg-opacity-80 p-2 rounded-full">
                          <FaHandshake className="text-red-500 text-2xl" />
                        </div>
                      </div>
                    )}

                    <img
                      src={`http://localhost:5000${match.profilePhoto || '/uploads/default-profile.png'}`}
                      alt={match.name || 'Profile'}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.src = '/default-profile.png';
                      }}
                    />

                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
                      {match.matchPercentage || 98}% Match
                    </div>

                    <div className="absolute top-2 right-2 flex space-x-1">
                      {match.isVerified && (
                        <span className="bg-blue-500 text-white p-1 rounded-full">
                          <FaCheck className="text-xs" />
                        </span>
                      )}
                      {match.isPremium && (
                        <span className="bg-yellow-500 text-white p-1 rounded-full">
                          <FaCrown className="text-xs" />
                        </span>
                      )}
                    </div>

                    {/* Like button positioned on the image */}
                    <div className="absolute bottom-2 right-2">
                      <button
                        onClick={() => handleLike(match._id || match.id)}
                        className="flex items-center justify-center p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition"
                      >
                        {isLiked ? (
                          <FaHeart className="text-red-500 text-lg" />
                        ) : (
                          <FiHeart className="text-gray-600 text-lg" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-red-700">
                          {match.name || 'Anonymous'}
                        </h3>
                        <p className="text-gray-600">{match.gender || 'Not specified'}</p>
                      </div>
                      <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-sm">
                        {match.age || 'N/A'} yrs
                      </span>
                    </div>

                    <p className="text-gray-600 mb-2">{match.location || 'Location not specified'}</p>

                    <div className="flex space-x-2 text-sm mb-3">
                      <span className="bg-gray-100 px-2 py-1 rounded">
                        {match.religion || 'Not specified'}
                      </span>
                      <span className="bg-gray-100 px-2 py-1 rounded">
                        {match.caste || 'Not specified'}
                      </span>
                    </div>

                    {/* Show qualification and occupation info only for mutual likes */}
                    {match.isMutualLike && (
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        <div>
                          <p className="text-sm text-gray-500">Qualification</p>
                          <p className="text-gray-700">{match.qualification || 'Not specified'}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Occupation</p>
                          <p className="text-gray-700">{match.occupation || 'Not specified'}</p>
                        </div>
                      </div>
                    )}

                    {/* Always show this section with View Profile button for premium users */}
                    <div className="flex justify-between items-center mt-4">
                      {/* Premium check: Show View Profile button for premium users regardless of mutual like */}
                      {currentUserProfileType ? (
                        <button 
                          onClick={() => navigate(`/profile/${match._id || match.id}`)}
                          className="flex items-center bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200 transition"
                        >
                          <FaEye className="mr-2" /> View Full Profile
                        </button>
                      ) : (
                        <button 
                          onClick={() => {
                            alert("Upgrade to Premium to view full profiles!");
                            // You can redirect to upgrade page here
                          }}
                          className="flex items-center bg-gray-100 text-gray-500 px-4 py-2 rounded-lg cursor-not-allowed"
                          disabled
                        >
                          <FaLock className="mr-2" /> Premium Required
                        </button>
                      )}

                      {/* Show mutual like indicator only if it's a mutual like */}
                      {match.isMutualLike && (
                        <div className="flex items-center text-green-600">
                          <FaHandshake className="mr-1" />
                          <span>Mutual Like</span>
                        </div>
                      )}

                      {/* Show upgrade prompt for non-premium users when no mutual like */}
                      {!currentUserProfileType && !match.isMutualLike && (
                        <div className="text-center">
                          <span className="text-sm text-gray-500 block mb-2">Premium required for full access</span>
                          <button 
                            onClick={() => {
                              alert("Upgrade to Premium for unlimited access!");
                              // You can redirect to upgrade page here
                            }}
                            className="bg-yellow-500 text-white px-3 py-1 rounded text-xs hover:bg-yellow-600 transition"
                          >
                            Upgrade Now
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchesPage;
