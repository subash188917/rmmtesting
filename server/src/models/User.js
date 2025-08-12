const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  mobile: String,
  gender:String, 
  profilePhoto: String, // optional
  // ✅ Matches/Search-related fields
  age: Number,
  location: String,
  religion: { type: String, required: false },
  caste: String,
  about: String,
  height: String,
  occupation: String,
  monthlyIncome: String,
  fatherName: String,
  motherName: String,
  noOfSiblings: String,
  isActive: { type: Boolean, default: true },
  userType: { type: String, enum: ['user', 'admin'], default: 'user' },
  profileStatus: { type: String,
     enum: ['Verified', 'Pending', 'Reported'], 
     default: 'Pending' },
     
  profileType: { type: String, enum: ['Free', 'Premium'], default: 'Free' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },

  // ✅ Important: likes field (for mutual match)
  likes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
});

const User = mongoose.model('User', userSchema);

module.exports = User;

