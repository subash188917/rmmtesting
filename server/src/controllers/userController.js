const mongoose = require("mongoose");
const User = require("../models/User");
const UserGallery = require("../models/UserGallery");
const path = require("path");
const Notification = require("../models/Notification");

// Helper function for error responses
const handleError = (res, error, defaultMessage = "Server error") => {
  console.error(error);
  return res.status(500).json({ 
    success: false,
    message: error.message || defaultMessage 
  });
};

// Get mutual matches
const getMatches = async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId).select("likes");
    if (!currentUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const mutualMatches = await User.find({
      _id: { $in: currentUser.likes },
      likes: req.userId
    }).select("-password");

    res.status(200).json({ success: true, matches: mutualMatches });
  } catch (error) {
    handleError(res, error, "Failed to get matches");
  }
};

// Search profiles with filters
const searchProfiles = async (req, res) => {
  try {
    const { age, location, religion, caste } = req.query;
    const currentUser = await User.findById(req.userId).select("likes");
    
    if (!currentUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const query = {
      _id: { $ne: req.userId }, // Exclude current user
      isActive: true
    };

    if (age) query.age = { $lte: Number(age) };
    if (location) query.location = { $regex: location, $options: "i" };
    if (religion) query.religion = religion;
    if (caste) query.caste = caste;

    const profiles = await User.find(query).select("-password");

    const results = profiles.map(profile => ({
      ...profile.toObject(),
      isMutualLike: currentUser.likes.includes(profile._id) && 
                   profile.likes.includes(currentUser._id),
      photo: currentUser.likes.includes(profile._id) ? 
             profile.profilePhoto : "/blurred.png",
      about: currentUser.likes.includes(profile._id) ? 
             profile.about : "Like to unlock full details"
    }));

    res.status(200).json({ success: true, results });
  } catch (error) {
    handleError(res, error, "Search failed");
  }
};

// Like a user
const likeUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.userId === id) {
      return res.status(400).json({ success: false, message: "Cannot like yourself" });
    }

    const [currentUser, targetUser] = await Promise.all([
      User.findById(req.userId),
      User.findById(id)
    ]);

    if (!currentUser || !targetUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (currentUser.likes.includes(id)) {
      return res.status(400).json({ success: false, message: "Already liked" });
    }

    currentUser.likes.push(id);
    await currentUser.save();

    // Create notification if not already exists
    await Notification.findOneAndUpdate(
      { sender: req.userId, receiver: id, type: "like" },
      { 
        message: `${currentUser.name} liked your profile`,
        isRead: false 
      },
      { upsert: true, new: true }
    );

    res.status(200).json({ success: true, message: "Liked successfully" });
  } catch (error) {
    handleError(res, error, "Like action failed");
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const updateData = {
      ...req.body,
      ...(req.file && { profilePhoto: `/uploads/${req.file.filename}` })
    };

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      updateData,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, user: updatedUser });
  } catch (error) {
    handleError(res, error, "Profile update failed");
  }
};

// Admin update profile
const adminupdateProfile = async (req, res) => {
  try {
    const updateData = {
      ...req.body,
      ...(req.file && { profilePhoto: `/uploads/${req.file.filename}` })
    };

    const updatedUser = await User.findByIdAndUpdate(
      req.params.profileId,
      updateData,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, user: updatedUser });
  } catch (error) {
    handleError(res, error, "Admin update failed");
  }
};

// Get user profile
const getUserProfile = async (req, res) => {
  try {
    const [user, gallery] = await Promise.all([
      User.findById(req.userId).select("-password"),
      UserGallery.findOne({ userId: req.userId })
    ]);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ 
      success: true,
      profile: user,
      gallery: gallery?.photos || [] 
    });
  } catch (error) {
    handleError(res, error, "Failed to get profile");
  }
};

// Get all users (filtered)
const getAllUsers = async (req, res) => {
  try {
    const { age, location, religion, caste } = req.query;
    const filter = {
      _id: { $ne: req.userId },
      isActive: true
    };

    if (age) filter.age = Number(age);
    if (location) filter.location = { $regex: location, $options: "i" };
    if (religion) filter.religion = religion;
    if (caste) filter.caste = caste;

    const users = await User.find(filter).select("-password");
    res.status(200).json({ success: true, users });
  } catch (error) {
    handleError(res, error, "Failed to get users");
  }
};

const uploadPhoto = async (req, res) => {
  try {
    const photoPath = `/uploads/${req.file.filename}`;
    const user = await User.findByIdAndUpdate(
      req.userId, 
      { profilePhoto: photoPath },
      { new: true }
    );
    res.status(200).json({ success: true, photo: photoPath });
  } catch (err) {
    res.status(500).json({ success: false, message: "Photo upload failed" });
  }
};

// Upload to gallery
const uploadToGallery = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const imageUrl = `/uploads/${req.file.filename}`;
    const gallery = await UserGallery.findOneAndUpdate(
      { userId: req.userId },
      { $push: { photos: { url: imageUrl } } },
      { new: true, upsert: true }
    );

    res.status(200).json({ success: true, gallery });
  } catch (error) {
    handleError(res, error, "Upload failed");
  }
};

// Get recommendations with match scoring
const getRecommendations = async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId);
    if (!currentUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const users = await User.find({
      _id: { $ne: req.userId },
      gender: { $ne: currentUser.gender },
      isActive: true
    }).select("-password");

    const recommendations = users.map(user => {
      let score = 0;
      
      // Scoring logic
      if (Math.abs(user.age - currentUser.age) <= 3) score += 2;
      if (user.religion === currentUser.religion) score += 3;
      if (user.caste === currentUser.caste) score += 3;
      if (user.location === currentUser.location) score += 2;
      if (currentUser.likes.includes(user._id)) score += 1;
      if (user.likes.includes(currentUser._id)) score += 2;

      return {
        ...user.toObject(),
        matchScore: score,
        isMutualLike: currentUser.likes.includes(user._id) && 
                     user.likes.includes(currentUser._id)
      };
    });

    // Sort by match score
    recommendations.sort((a, b) => b.matchScore - a.matchScore);

    res.status(200).json({ success: true, recommendations });
  } catch (error) {
    handleError(res, error, "Failed to get recommendations");
  }
};

// Toggle like status
const toggleLike = async (req, res) => {
  try {
    const { profileId } = req.params;
    const currentUser = await User.findById(req.userId);
    const targetUser = await User.findById(profileId);

    if (!currentUser || !targetUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const alreadyLiked = targetUser.likes.includes(req.userId);
    
    if (alreadyLiked) {
      targetUser.likes = targetUser.likes.filter(id => !id.equals(req.userId));
    } else {
      targetUser.likes.push(req.userId);
      await Notification.create({
        receiver: profileId,
        sender: req.userId,
        type: "like",
        message: `${currentUser.name} liked your profile`
      });
    }

    await targetUser.save();
    res.status(200).json({ 
      success: true,
      liked: !alreadyLiked,
      message: alreadyLiked ? "Unliked successfully" : "Liked successfully"
    });
  } catch (error) {
    handleError(res, error, "Like toggle failed");
  }
};

// Get notifications
const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ receiver: req.userId })
      .sort("-createdAt")
      .populate("sender", "name profilePhoto");

    res.status(200).json({ success: true, notifications });
  } catch (error) {
    handleError(res, error, "Failed to get notifications");
  }
};

// Admin delete profile (soft delete)
const admindeleteprofile = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.profileId,
      { isActive: false },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, message: "User deactivated" });
  } catch (error) {
    handleError(res, error, "Deactivation failed");
  }
};

// Get profile type
const getUserProfileType = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("profileType");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, profileType: user.profileType || "free" });
  } catch (error) {
    handleError(res, error, "Failed to get profile type");
  }
};

// Get user profile by ID
const getUserProfileById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, profile: user });
  } catch (error) {
    handleError(res, error, "Failed to get profile");
  }
};

// Get user gallery
const getUserGallery = async (req, res) => {
  try {
    const gallery = await UserGallery.findOne({ userId: req.params.id });
    res.status(200).json({ 
      success: true,
      gallery: gallery?.photos || [] 
    });
  } catch (error) {
    handleError(res, error, "Failed to get gallery");
  }
};

module.exports = {
  getMatches,
  searchProfiles,
  likeUser,
  uploadPhoto,
  updateProfile,
  adminupdateProfile,
  getUserProfile,
  getAllUsers,
  uploadToGallery,
  getRecommendations,
  toggleLike,
  getNotifications,
  admindeleteprofile,
  getUserProfileType,
  getUserProfileById,
  getUserGallery
};