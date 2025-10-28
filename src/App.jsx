// import React from "react"; // ✅ Add this
// import NotesPage from "./page/NotesPage";

// function App() {
//   return (
//     <div className="min-h-screen flex items-center text-red-500 justify-center bg-green-100">
//       <NotesPage />
//     </div>
//   );
// }

// export default App;

import React, { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Data Mockups ---

// Mock data for the two cameras
const cameraFeeds = [
  {
    id: 1,
    title: "Tropical Shoreline Camera",
    location: "Hawaii, USA",
    imageUrl:
      "https://d2j6dbq0eux0bg.cloudfront.net/images/66610504/2636936256.jpg", // Darkened placeholder for theme
    mockStreamUrl:
      "https://www.youtube.com/embed/E-m4B1xJ5bI?autoplay=1&mute=0",
  },
  {
    id: 2,
    title: "Sunset Surf Camera",
    location: "California Coast, USA",
    imageUrl:
      "https://cdn-imgix.headout.com/tour/7064/TOUR-IMAGE/b2c74200-8da7-439a-95b6-9cad1aa18742-4445-dubai-img-worlds-of-adventure-tickets-02.jpeg?w=1041.6000000000001&h=651&crop=faces&auto=compress%2Cformat&fit=min", // Darkened placeholder for theme
    mockStreamUrl:
      "https://www.youtube.com/embed/QY4b4mQ2x30?autoplay=1&mute=0",
  },
];

// Mock data for features (Updated colors for the new dark theme)
const features = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-cyan-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
    title: "24/7 Live Stream",
    description: "Continuous, uninterrupted coastal feeds.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-cyan-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
    title: "4K Resolution",
    description: "Ultra-high-definition, crystal-clear visuals.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-cyan-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: "Ultra-Low Latency",
    description: "Experience real-time feeds with minimal delay.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-cyan-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.75 17L9 20l-1 1h8l-1-1-1.25-3M15 10V5a3 3 0 00-3-3H9a3 3 0 00-3 3v5a3 3 0 003 3h3a3 3 0 003-3zm-1 4v2m-4 0v2"
        />
      </svg>
    ),
    title: "Custom Weather Overlays",
    description: "Integrated live surf and weather data.",
  },
];

// Mock Logo Data for Background Advertising (These are kept slightly visible as they are meant to be ads)
const logoData = [
  {
    id: 1,
    name: "AquaStream",
    color: "text-sky-300",
    size: "w-20 h-20",
    delay: 0.1,
  },
  {
    id: 2,
    name: "WaveTech",
    color: "text-emerald-300",
    size: "w-24 h-24",
    delay: 0.3,
  },
  {
    id: 3,
    name: "Oceanic Inc.",
    color: "text-indigo-300",
    size: "w-16 h-16",
    delay: 0.5,
  },
  {
    id: 4,
    name: "TideWatch",
    color: "text-fuchsia-300",
    size: "w-28 h-28",
    delay: 0.7,
  },
  {
    id: 5,
    name: "CoastGuard",
    color: "text-orange-300",
    size: "w-20 h-20",
    delay: 0.9,
  },
  {
    id: 6,
    name: "DeepBlue",
    color: "text-cyan-300",
    size: "w-22 h-22",
    delay: 1.1,
  },
  {
    id: 7,
    name: "SurfPro",
    color: "text-teal-300",
    size: "w-18 h-18",
    delay: 0.2,
  },
  {
    id: 8,
    name: "ReefSense",
    color: "text-blue-300",
    size: "w-26 h-26",
    delay: 0.4,
  },
];

// --- Components ---

/**
 * Generates randomized positions for the floating logos.
 */
const generateRandomPositions = (count) => {
  const positions = [];
  for (let i = 0; i < count; i++) {
    positions.push({
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      rotate: Math.random() * 360,
      scale: Math.random() * 0.5 + 0.5,
    });
  }
  return positions;
};

/**
 * Component for the Animated, Randomly Placed Background Logos.
 * Kept visible but subtle as they represent mock advertising.
 */
const FloatingLogos = () => {
  const positions = useMemo(() => generateRandomPositions(logoData.length), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[5] opacity-20">
      {" "}
      {/* Slightly lower opacity */}
      {logoData.map((logo, index) => (
        <motion.div
          key={logo.id}
          className={`absolute ${logo.color} ${logo.size} font-black uppercase flex items-center justify-center`}
          style={{
            top: `${positions[index].y}%`,
            left: `${positions[index].x}%`,
            filter: "blur(1px)",
          }}
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={{
            opacity: 1,
            scale: positions[index].scale,
            rotate: positions[index].rotate + 360,
            y: [0, 10, -10, 0],
            x: [0, -10, 10, 0],
          }}
          transition={{
            duration: 12 + Math.random() * 5,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
            delay: logo.delay,
          }}
        >
          <span className="text-xl sm:text-2xl font-extrabold opacity-60 select-none text-center leading-none">
            {logo.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

/**
 * NEW: Subtle, slow-moving atmospheric waves/orbs for depth.
 * This is designed to be highly attractive but NOT POP.
 */
const AtmosphericWaves = () => {
  const shapes = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      // Start positions further out to simulate drifting in
      x: Math.random() * 120 - 10,
      y: Math.random() * 120 - 10,
      size: Math.random() * 100 + 150, // Much larger for soft glow
      duration: Math.random() * 20 + 30, // Very slow motion: 30s to 50s
      delay: Math.random() * 10,
      // Very low opacity, capped at 0.05 max
      opacity: Math.random() * 0.03 + 0.01,
      offsetX: Math.random() > 0.5 ? 5 : -5, // Simple drift direction
      offsetY: Math.random() > 0.5 ? 5 : -5,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
      {/* Background gradient with subtle noise */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-indigo-950 opacity-90" />
      <div
        className="absolute inset-0 bg-white opacity-[0.03]"
        style={{
          // Subtle diagonal line texture pattern
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='6' height='6' viewBox='0 0 6 6' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.05' fill-rule='evenodd'%3E%3Cpath d='M5 0h1L0 6V5zm1 5v1H0z'/%3E%3C/g%3E%3C/svg%3E\")",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Floating abstract shapes (waves) - Deep Blue for subtlety */}
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          // Using a deep blue/indigo color to avoid the bright cyan "pop"
          className="absolute rounded-full bg-indigo-700"
          style={{
            width: shape.size,
            height: shape.size,
            top: `${shape.y}%`,
            left: `${shape.x}%`,
            opacity: shape.opacity,
            filter: "blur(50px)", // Extreme blur for pure glow effect
            zIndex: -1,
          }}
          initial={{ y: shape.y, x: shape.x }}
          animate={{
            // Very slow, gentle drift motion
            y: [shape.y, shape.y + shape.offsetY, shape.y],
            x: [shape.x, shape.x + shape.offsetX, shape.x],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: shape.delay,
          }}
        />
      ))}
    </div>
  );
};

/**
 * Component for the static camera preview card.
 * Dark, high-contrast card for the new theme.
 */
const CameraCard = ({ feed, onSelect }) => {
  return (
    <motion.div
      className="bg-slate-800/60 rounded-2xl shadow-2xl overflow-hidden cursor-pointer
               flex flex-col transform transition-all duration-300 ease-out border border-slate-700 backdrop-blur-sm"
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, type: "tween" }}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 0 40px rgba(56, 189, 248, 0.4)", // Neon blue glow on hover
        borderColor: "#38bdf8", // Cyan-400 border on hover
      }}
      onClick={() => onSelect(feed)}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={feed.imageUrl}
          alt={feed.title}
          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://d2j6dbq0eux0bg.cloudfront.net/images/66610504/2636936256.jpg";
          }}
        />
        {/* Play Icon Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition duration-300">
          <motion.div
            className="p-5 bg-cyan-500 rounded-full text-white shadow-xl shadow-cyan-500/50"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 fill-current"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                clipRule="evenodd"
              />
            </svg>
          </motion.div>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow text-white">
        <h3 className="text-2xl font-bold mb-1 leading-tight text-cyan-400">
          {feed.title}
        </h3>
        <p className="text-md text-slate-400 mb-4">{feed.location}</p>
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(feed);
          }}
          className="mt-auto w-full bg-cyan-600 text-white py-3 rounded-xl font-semibold text-lg
                     hover:bg-cyan-500 transition duration-200 shadow-lg shadow-cyan-600/40"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99, y: 0 }}
        >
          Access Live Feed
        </motion.button>
      </div>
    </motion.div>
  );
};

/**
 * Component for the Stream Modal (Now Dark Glass).
 */
const StreamModal = ({ selectedStream, onClose }) => {
  if (!selectedStream) return null;

  const backdropVariants = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  const modalVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: "0",
      opacity: 1,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    },
    exit: {
      y: "100%",
      opacity: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center p-0"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      onClick={onClose}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal Content - Dark, translucent panel */}
      <motion.div
        className="bg-slate-800/80 rounded-t-3xl shadow-2xl p-6 sm:p-10 w-full max-w-7xl relative border-t-8 border-cyan-500 text-white backdrop-blur-lg"
        variants={modalVariants}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <h2
          id="modal-title"
          className="text-4xl font-extrabold text-white mb-6 border-b-2 border-cyan-500 pb-3"
        >
          {selectedStream.title}{" "}
          <span className="text-xl text-cyan-400 font-normal ml-2">
            {selectedStream.location}
          </span>
        </h2>

        {/* Mock Video Player (RTSP/YouTube Embed Placeholder) */}
        <div className="aspect-video bg-slate-900 rounded-xl overflow-hidden relative shadow-inner shadow-cyan-900/50">
          <iframe
            className="absolute inset-0 w-full h-full"
            src={selectedStream.mockStreamUrl}
            title={`Live stream from ${selectedStream.title}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <p className="text-lg text-slate-300 mt-6">
          This stream is delivered using our **Ultra-Low Latency** proprietary
          protocol, ensuring you see the action as it happens.
        </p>

        {/* Close Button */}
        <button
          className="absolute top-5 right-5 p-3 text-slate-300 bg-slate-700/50 hover:bg-slate-700 rounded-full transition shadow-md"
          onClick={onClose}
          aria-label="Close Stream"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </motion.div>
    </motion.div>
  );
};

/**
 * Main Application Component (Deep Azure Glassmorphism)
 */
const App = () => {
  const [selectedStream, setSelectedStream] = useState(null);

  const handleOpenStream = useCallback((feed) => {
    setSelectedStream(feed);
  }, []);

  const handleCloseStream = useCallback(() => {
    setSelectedStream(null);
  }, []);

  return (
    // Base: Dark Background with subtle gradient
    <div className="min-h-screen bg-slate-900 font-[Inter] relative overflow-hidden text-white">
      {/* Z-0: Subtle atmospheric background waves/orbs */}
      <AtmosphericWaves />

      {/* Z-5: Floating, animated advertising logos (Still subtle, but slightly more visible than the waves) */}
      <FloatingLogos />

      {/* Z-10: Main Content Container */}
      <div className="relative z-10 container mx-auto p-4 sm:p-8 pt-16 pb-20">
        {/* Header Section - Clean and Professional Branding */}
        <motion.header
          className="text-center mb-16 relative z-10"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <div className="flex justify-center items-center mb-4">
            <div className="p-2 bg-cyan-500 rounded-full shadow-lg shadow-cyan-500/30">
              {/* Simplified logo icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-slate-900"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M5.5 10a.5.5 0 01.5-.5h8a.5.5 0 010 1H6a.5.5 0 01-.5-.5z" />
                <path
                  fillRule="evenodd"
                  d="M3.204 15.176a.5.5 0 01-.132-.387l-.094-.94c-.035-.353.111-.692.392-.883l7.98-5.32c.28-.187.643-.178.917.027l7.99 6.014c.25.188.35.485.267.76l-.16.541a.5.5 0 01-.476.368H3.204z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h1 className="text-5xl font-extrabold tracking-tighter ml-3">
              <span className="text-white">COAST</span>
              <span className="text-cyan-400">VIEW</span>
            </h1>
          </div>

          <h2 className="text-6xl sm:text-7xl font-extrabold text-white tracking-tight">
            High-Definition Coastal Feeds.
          </h2>
          <p className="text-xl sm:text-2xl text-slate-400 mt-4 font-normal max-w-4xl mx-auto">
            Experience the world's most beautiful shorelines in real-time 4K
            quality.
          </p>
        </motion.header>

        {/* Core Content Area: Dark Glass Panel */}
        <motion.div
          className="bg-slate-800/50 rounded-3xl shadow-2xl p-6 sm:p-10 lg:p-12 border border-cyan-800 max-w-6xl mx-auto backdrop-blur-xl"
          style={{ boxShadow: "0 0 50px rgba(44, 189, 248, 0.25)" }} // Custom blue shadow for glow
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.7,
            type: "spring",
            stiffness: 70,
          }}
        >
          <h3 className="text-3xl font-bold mb-10 text-center text-cyan-400">
            Choose Your Live Location
          </h3>

          {/* Camera Feeds */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cameraFeeds.map((feed) => (
              <CameraCard
                key={feed.id}
                feed={feed}
                onSelect={handleOpenStream}
              />
            ))}
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center pt-10 mt-10 border-t border-slate-700">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center p-4 bg-slate-700/50 rounded-lg border border-slate-600"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, backgroundColor: "#1e293b" }}
              >
                <div className="p-3 bg-cyan-900/50 text-cyan-400 rounded-full mb-3 shadow-inner shadow-cyan-900">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          className="mt-20 text-center text-slate-500 text-sm p-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
        >
          <p>
            COASTVIEW - Ocean Surveillance. All Rights Reserved &copy;{" "}
            {new Date().getFullYear()}.
          </p>
        </motion.footer>
      </div>

      {/* Stream Modal (on top of the current page) */}
      <AnimatePresence>
        {selectedStream && (
          <StreamModal
            selectedStream={selectedStream}
            onClose={handleCloseStream}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
