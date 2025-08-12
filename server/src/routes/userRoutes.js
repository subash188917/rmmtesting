const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");

const {
  likeUser,
  updateProfile,
  uploadPhoto,
  getUserProfile,
  getAllUsers,
  uploadToGallery,
  getRecommendations,
  toggleLike,
  getNotifications,
  adminupdateProfile,
  admindeleteprofile,
  getUserProfileType,
  getUserProfileById,
  getUserGallery
} = require("../controllers/userController");

// 1. Add preflight OPTIONS handling for all routes
router.options("*", (req, res) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:5173");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.header("Access-Control-Allow-Credentials", "true");
  res.sendStatus(200);
});

// 2. Profile routes
router.get("/profile", authMiddleware, getUserProfile)
  .get("/profile/:id", authMiddleware, getUserProfileById)
  .put("/profile", authMiddleware, upload.single("profilePhoto"), updateProfile)
  .get("/profile-type", authMiddleware, getUserProfileType);

// 3. Admin routes with additional privilege checks
router.put("/adminedit/:profileId", 
  authMiddleware, 
  upload.single("profilePhoto"), 
  adminupdateProfile
);
  
router.delete("/admindelete/:profileId", 
  authMiddleware, 
  admindeleteprofile
);

// 4. Gallery routes
router.get("/gallery/:id", authMiddleware, getUserGallery)
  .post("/upload-photo", 
    authMiddleware, 
    upload.single("photo"), 
    uploadToGallery
  );

// 5. Matching & Likes
router.get("/matches", authMiddleware, getRecommendations)
  .post("/like/:profileId", authMiddleware, toggleLike);

// 6. Notifications
router.get("/notifications", authMiddleware, getNotifications);

// 7. Public route - consider adding rate limiting
router.get("/allusers", getAllUsers);

module.exports = router;