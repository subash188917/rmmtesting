import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaHeart, FaStar, FaUsers } from "react-icons/fa";
import heroImage from "../assets/hero-couple.png";

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8 } }
};

const HomePage = () => {
  const navigate = useNavigate();

  const handleJoinClick = () => {
    navigate("/register");
  };

  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      {/* Hero Section */}
      <motion.div 
        initial="hidden"
        animate="show"
        variants={fadeIn}
        className="bg-gradient-to-br from-red-500 to-orange-400 text-white py-16 px-6 md:px-20"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="md:w-1/2 space-y-5"
          >
            <motion.h1 variants={item} className="text-4xl md:text-5xl font-bold leading-tight">
              Find Your <span className="text-yellow-300">Perfect Partner</span>
            </motion.h1>
            <motion.p variants={item} className="text-lg">
              Join India's most trusted matrimony platform with verified profiles and advanced matching technology.
            </motion.p>
            <motion.div variants={item} className="flex gap-4 mt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleJoinClick}
                className="bg-white text-red-600 px-6 py-2 rounded-full font-semibold hover:bg-yellow-100"
              >
                Join Today
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/search")}
                className="border border-white px-6 py-2 rounded-full hover:bg-white hover:text-red-600"
              >
                Browse Profiles
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="md:w-1/2 mt-10 md:mt-0 flex justify-center"
          >
            <motion.img
              whileHover={{ scale: 1.02 }}
              src={heroImage}
              alt="Couple walking on the beach"
              className="rounded-xl shadow-lg max-w-md"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Stats Section */}
      <motion.div 
        initial="hidden"
        animate="show"
        variants={container}
        className="bg-white py-10 px-4 md:px-20 grid grid-cols-2 md:grid-cols-4 text-center gap-8"
      >
        {[
          ["1M+", "Active Members"],
          ["50K+", "Success Stories"],
          ["500+", "Daily Matches"],
          ["98%", "Satisfaction Rate"],
        ].map(([value, label], i) => (
          <motion.div key={i} variants={item}>
            <motion.h2 
              whileHover={{ scale: 1.1 }}
              className="text-3xl font-bold text-red-600"
            >
              {value}
            </motion.h2>
            <p className="text-sm mt-1">{label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Why Choose Us Section */}
      <div className="bg-gray-50 py-16 px-6 md:px-20 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-8"
        >
          Why Choose RM Matrimony?
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto text-gray-600 mb-10"
        >
          We provide the most secure, efficient, and successful platform for finding your life partner.
        </motion.p>
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={container}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <motion.div variants={item}>
            <FeatureCard 
              icon={<FaCheckCircle className="text-red-500 text-3xl" />} 
              title="Verified Profiles" 
              desc="Each profile is manually verified for authenticity and safety." 
            />
          </motion.div>
          <motion.div variants={item}>
            <FeatureCard 
              icon={<FaHeart className="text-red-500 text-3xl" />} 
              title="Smart Matching" 
              desc="AI-powered algorithm finds your compatible soulmate quickly." 
            />
          </motion.div>
          <motion.div variants={item}>
            <FeatureCard 
              icon={<FaStar className="text-red-500 text-3xl" />} 
              title="Success Stories" 
              desc="Over 50,000+ successful matches through our platform." 
            />
          </motion.div>
          <motion.div variants={item}>
            <FeatureCard 
              icon={<FaUsers className="text-red-500 text-3xl" />} 
              title="Premium Support" 
              desc="24/7 customer support to help you find your perfect match." 
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Success Stories */}
      <div className="bg-white py-16 px-6 md:px-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-8"
        >
          Success Stories
        </motion.h2>
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={container}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <motion.div variants={item}>
            <StoryCard name="Priya & Rajesh" content="Found my soulmate through RM Matrimony. The matching algorithm is incredible!" />
          </motion.div>
          <motion.div variants={item}>
            <StoryCard name="Sneha & Vikram" content="User-friendly interface, verified profiles and excellent customer service!" />
          </motion.div>
        </motion.div>
      </div>

      {/* CTA Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-br from-orange-500 to-red-500 text-white py-16 px-6 md:px-20 text-center"
      >
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Ready to Find Your Soulmate?
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          Join thousands of happy couples who found love through RM Matrimony
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleJoinClick}
          className="bg-white text-red-600 px-6 py-3 rounded-full font-semibold hover:bg-yellow-100"
        >
          Start Your Journey ❤️
        </motion.button>
      </motion.div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-xl shadow hover:shadow-md transition"
  >
    <div className="mb-3">{icon}</div>
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-sm text-gray-600 mt-2">{desc}</p>
  </motion.div>
);

const StoryCard = ({ name, content }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-yellow-50 p-6 rounded-xl shadow hover:shadow-md transition"
  >
    <h3 className="font-bold text-lg mb-2">{name}</h3>
    <p className="text-gray-700 text-sm">{content}</p>
  </motion.div>
);

export default HomePage;