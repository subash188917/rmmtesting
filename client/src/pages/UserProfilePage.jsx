// src/pages/UserProfilePage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { userService } from '../services/userService';
import { FaUser, FaMapPin, FaHeart, FaBriefcase, FaUsers, FaArrowLeft, FaPhone, FaEnvelope, FaImages } from 'react-icons/fa';

const UserProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');

  // Fetch user profile and gallery by ID using services
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        
        // Fetch user profile using service
        const profileResponse = await userService.getUserById(id);
        setProfile(profileResponse.profile);

        // Fetch user gallery using service
        const galleryResponse = await userService.getUserGallery(id);
        setGallery(galleryResponse.gallery || []);
        
      } catch (error) {
        console.error('Error fetching user data:', error);
        setError('Failed to load profile. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchUserData();
    }
  }, [id]);

  // Like profile function using service
  const handleLikeProfile = async () => {
    try {
      await userService.toggleLike(id);
      alert('Like action completed!');
    } catch (error) {
      console.error('Error liking profile:', error);
      alert('Failed to like profile. Please try again.');
    }
  };

  // Send interest function using service
  const handleSendInterest = async () => {
    try {
      await userService.sendInterest(id);
      alert('Interest sent successfully!');
    } catch (error) {
      console.error('Error sending interest:', error);
      alert('Failed to send interest. Please try again.');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-orange-50 py-8 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-red-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-orange-50 py-8 px-4 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-md max-w-md text-center">
          <h3 className="text-xl font-bold text-red-600 mb-2">Error</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => navigate(-1)} 
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // No profile found
  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-50 to-orange-50 py-8 px-4 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-md max-w-md text-center">
          <h3 className="text-xl font-bold text-red-600 mb-2">Profile Not Found</h3>
          <p className="text-gray-600 mb-4">The profile you're looking for doesn't exist.</p>
          <button 
            onClick={() => navigate(-1)} 
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const renderProfileTab = () => (
    <div className="p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Personal Information */}
        <div>
          <h2 className="text-xl font-semibold text-red-700 mb-4 border-b pb-2">
            Personal Information
          </h2>
          <div className="space-y-3">
            <div className="flex items-center">
              <FaUser className="text-gray-500 mr-3 w-5" />
              <div>
                <span className="font-medium">Gender:</span>
                <span className="ml-2 text-gray-700">{profile.gender || 'Not specified'}</span>
              </div>
            </div>
            
            <div className="flex items-center">
              <FaEnvelope className="text-gray-500 mr-3 w-5" />
              <div>
                <span className="font-medium">Email:</span>
                <span className="ml-2 text-gray-700">{profile.email || 'Not specified'}</span>
              </div>
            </div>

            <div className="flex items-center">
              <FaPhone className="text-gray-500 mr-3 w-5" />
              <div>
                <span className="font-medium">Mobile:</span>
                <span className="ml-2 text-gray-700">{profile.mobile || 'Not specified'}</span>
              </div>
            </div>

            <div className="flex items-center">
              <span className="text-gray-500 mr-3 w-5 text-center">🏛️</span>
              <div>
                <span className="font-medium">Religion:</span>
                <span className="ml-2 text-gray-700">{profile.religion || 'Not specified'}</span>
              </div>
            </div>

            <div className="flex items-center">
              <span className="text-gray-500 mr-3 w-5 text-center">👥</span>
              <div>
                <span className="font-medium">Caste:</span>
                <span className="ml-2 text-gray-700">{profile.caste || 'Not specified'}</span>
              </div>
            </div>

            <div className="flex items-center">
              <span className="text-gray-500 mr-3 w-5 text-center">📏</span>
              <div>
                <span className="font-medium">Height:</span>
                <span className="ml-2 text-gray-700">{profile.height || 'Not specified'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Professional & Family Information */}
        <div>
          <h2 className="text-xl font-semibold text-red-700 mb-4 border-b pb-2">
            Professional & Family
          </h2>
          <div className="space-y-3">
            <div className="flex items-center">
              <FaBriefcase className="text-gray-500 mr-3 w-5" />
              <div>
                <span className="font-medium">Occupation:</span>
                <span className="ml-2 text-gray-700">{profile.occupation || 'Not specified'}</span>
              </div>
            </div>

            <div className="flex items-center">
              <span className="text-gray-500 mr-3 w-5 text-center">💰</span>
              <div>
                <span className="font-medium">Monthly Income:</span>
                <span className="ml-2 text-gray-700">{profile.monthlyIncome || 'Not specified'}</span>
              </div>
            </div>

            <div className="flex items-center">
              <span className="text-gray-500 mr-3 w-5 text-center">👨</span>
              <div>
                <span className="font-medium">Father's Name:</span>
                <span className="ml-2 text-gray-700">{profile.fatherName || 'Not specified'}</span>
              </div>
            </div>

            <div className="flex items-center">
              <span className="text-gray-500 mr-3 w-5 text-center">👩</span>
              <div>
                <span className="font-medium">Mother's Name:</span>
                <span className="ml-2 text-gray-700">{profile.motherName || 'Not specified'}</span>
              </div>
            </div>

            <div className="flex items-center">
              <FaUsers className="text-gray-500 mr-3 w-5" />
              <div>
                <span className="font-medium">No. of Siblings:</span>
                <span className="ml-2 text-gray-700">{profile.noOfSiblings || 'Not specified'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      {profile.about && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-red-700 mb-4 border-b pb-2">
            About
          </h2>
          <p className="text-gray-700 leading-relaxed">{profile.about}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          onClick={handleLikeProfile}
          className="flex items-center justify-center bg-red-100 text-red-600 px-6 py-3 rounded-lg hover:bg-red-200 transition"
        >
          <FaHeart className="mr-2" />
          Like Profile
        </button>
        
        <button 
          onClick={handleSendInterest}
          className="flex items-center justify-center bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition"
        >
          Send Interest
        </button>
      </div>
    </div>
  );

  const renderGalleryTab = () => (
    <div className="p-8">
      <h2 className="text-xl font-semibold text-red-700 mb-6">Photo Gallery</h2>
      
      {gallery.length === 0 ? (
        <div className="text-center py-12">
          <FaImages className="mx-auto text-gray-400 text-6xl mb-4" />
          <p className="text-gray-500 text-lg">No photos available</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((photo, index) => (
            <div key={index} className="relative group">
              <img
                src={`http://localhost:5000/${photo.url}`}
                alt={`Gallery ${index + 1}`}
                className="w-full h-64 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow"
                onError={(e) => {
                  e.target.src = '/default-image.png';
                }}
              />
              
              {/* Profile photo indicator */}
              {photo.isProfile && (
                <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
                  Profile Photo
                </div>
              )}
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-lg"></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-orange-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header with Back Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-red-600 hover:text-red-700 mb-4"
          >
            <FaArrowLeft className="mr-2" />
            Back
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Profile Header */}
          <div className="relative bg-gradient-to-r from-red-500 to-orange-500 text-white p-8">
            <div className="flex flex-col md:flex-row items-center">
              <div className="mb-4 md:mb-0 md:mr-6">
                <img
                  src={`http://localhost:5000${profile.profilePhoto || '/uploads/default-profile.png'}`}
                  alt={profile.name || 'Profile'}
                  className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                  onError={(e) => {
                    e.target.src = '/default-profile.png';
                  }}
                />
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2">{profile.name}</h1>
                <div className="flex flex-col md:flex-row gap-2 text-sm opacity-90">
                  <span>{profile.age} years old</span>
                  <span className="hidden md:inline">•</span>
                  <span className="flex items-center">
                    <FaMapPin className="mr-1" />
                    {profile.location}
                  </span>
                </div>
                <p className="mt-2 text-lg">{profile.occupation}</p>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center border-b bg-gray-50">
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'profile'
                  ? 'border-b-2 border-red-500 text-red-600 bg-white'
                  : 'text-gray-600 hover:text-red-600'
              }`}
            >
              Profile Details
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-6 py-4 font-semibold transition-colors ${
                activeTab === 'gallery'
                  ? 'border-b-2 border-red-500 text-red-600 bg-white'
                  : 'text-gray-600 hover:text-red-600'
              }`}
            >
              Gallery ({gallery.length})
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'profile' ? renderProfileTab() : renderGalleryTab()}
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
