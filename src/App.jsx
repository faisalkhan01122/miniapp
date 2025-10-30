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

// --- Utility Functions ---

/**
 * Helper to get random value within a range
 */
const getRandom = (min, max) => Math.random() * (max - min) + min;

// --- Data Mockups (Unchanged) ---

// Mock data for the two cameras
const cameraFeeds = [
  {
    id: 1,
    title: "Tropical Shoreline Camera",
    location: "Hawaii, USA",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    mockStreamUrl:
      "https://www.youtube.com/embed/E-m4B1xJ5bI?autoplay=1&mute=0",
  },
  {
    id: 2,
    title: "Sunset Surf Camera",
    location: "California Coast, USA",
    imageUrl:
      "https://images.unsplash.com/photo-1518638150340-f706e86654de?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    mockStreamUrl:
      "https://www.youtube.com/embed/QY4b4mQ2x30?autoplay=1&mute=0",
  },
];

// Mock data for features
const features = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-[#5C5C5C]" // Icon color adjusted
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
        className="h-8 w-8 text-[#5C5C5C]" // Icon color adjusted
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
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
        className="h-8 w-8 text-[#5C5C5C]" // Icon color adjusted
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
        className="h-8 w-8 text-[#5C5C5C]" // Icon color adjusted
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
    title: "Weather Overlays",
    description: "Integrated live surf and weather data.",
  },
];

const famousLogos = [
  "https://cdn.svgporn.com/logos/adidas.svg",
  "https://cdn.svgporn.com/logos/apple.svg",
  "https://cdn.svgporn.com/logos/google.svg",
  "https://cdn.svgporn.com/logos/nike.svg",
  "https://cdn.svgporn.com/logos/tesla.svg",
  "https://cdn.svgporn.com/logos/samsung.svg",
  "https://cdn.svgporn.com/logos/microsoft.svg",
  "https://cdn.svgporn.com/logos/amazon.svg",
  "https://cdn.svgporn.com/logos/ibm.svg",
  "https://cdn.svgporn.com/logos/sony.svg",
  "https://cdn.svgporn.com/logos/intel.svg",
  "https://cdn.svgporn.com/logos/bmw.svg",
  "https://cdn.svgporn.com/logos/starbucks.svg",
  "https://cdn.svgporn.com/logos/spacex.svg",
  "https://cdn.svgporn.com/logos/meta.svg",
  "https://cdn.svgporn.com/logos/discord.svg",
  "https://cdn.svgporn.com/logos/instagram.svg",
  "https://cdn.svgporn.com/logos/pinterest.svg",
  "https://cdn.svgporn.com/logos/slack.svg",
  "https://cdn.svgporn.com/logos/youtube.svg",
];

// const getRandom = (min, max) => Math.random() * (max - min) + min;

const ImmersiveLogoBackground = () => {
  const numLogos = 32; // More logos for density

  const logoInstances = useMemo(() => {
    const instances = [];
    for (let i = 0; i < numLogos; i++) {
      instances.push({
        id: i,
        url: famousLogos[i % famousLogos.length],
        // Logos placed closer (less spread)
        x: getRandom(10, 90),
        y: getRandom(10, 90),
        duration: getRandom(55, 80),
        delay: getRandom(0, 15),
        xOffset: getRandom(-6, 6),
        yOffset: getRandom(-6, 6),
        scale: getRandom(1.1, 1.6),
        rotation: getRandom(-25, 25),
      });
    }
    return instances;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a15] to-[#0a0a0a60] z-[2]" />

      {/* Soft radial glow for cinematic depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_75%)] z-[2]" />

      {logoInstances.map((instance) => (
        <motion.img
          key={instance.id}
          src={instance.url}
          alt="Brand Logo"
          className="absolute object-contain mix-blend-soft-light"
          style={{
            top: `${instance.y}%`,
            left: `${instance.x}%`,
            width: `${getRandom(8, 15)}rem`, // ⬅️ Larger logos
            height: `${getRandom(8, 15)}rem`,
            filter:
              "grayscale(80%) opacity(0.28) brightness(1.15) contrast(120%) blur(0.3px) drop-shadow(0 5px 12px rgba(0,0,0,0.1))",
            transformOrigin: "center",
          }}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/150x150/EEE/666?text=LOGO";
          }}
          initial={{
            x: 0,
            y: 0,
            scale: instance.scale,
            rotate: instance.rotation,
            opacity: 0,
          }}
          animate={{
            x: [0, instance.xOffset, 0],
            y: [0, instance.yOffset, 0],
            scale: [instance.scale, instance.scale + 0.1, instance.scale],
            rotate: [
              instance.rotation,
              instance.rotation + 10,
              instance.rotation,
            ],
            opacity: [0, 0.4, 0.4, 0.35, 0],
          }}
          transition={{
            duration: instance.duration,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
            delay: instance.delay,
          }}
        />
      ))}
    </div>
  );
};
/**
 * Component for the static camera preview card. (Refined for off-white theme)
 */
const CameraCard = ({ feed, onSelect }) => {
  return (
    <motion.div
      className="group bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer
                 flex flex-col transform transition-all duration-300 ease-out border border-[#E0D9CC] hover:border-[#CEC4B1]"
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, type: "tween" }}
      whileHover={{
        scale: 1.03,
        boxShadow: "0 18px 35px rgba(0, 0, 0, 0.12)", // More pronounced but soft shadow
        y: -5,
      }}
      onClick={() => onSelect(feed)}
    >
      <div className="relative aspect-video overflow-hidden">
        {/* Static Image Preview */}
        <img
          src={feed.imageUrl}
          alt={feed.title}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://placehold.co/1200x800/E0D9CC/4A4A4A?text=FEED+UNAVAILABLE";
          }}
        />
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        {/* Location Badge */}
        <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm text-[#5C5C5C] px-3 py-1 rounded-full text-sm font-medium border border-[#E0D9CC]">
          {feed.location}
        </div>

        {/* Play Icon Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 group-hover:opacity-100 transition duration-500">
          <motion.div
            className="p-5 bg-[#CEC4B1] rounded-full text-white shadow-lg" // Solid color, white icon
            whileHover={{ scale: 1.15 }}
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
      <div className="p-6 flex flex-col flex-grow text-[#5C5C5C]">
        <h3 className="text-2xl font-bold mb-2 leading-tight text-[#4A4A4A]">
          {feed.title}
        </h3>
        <p className="text-sm text-[#7D7A7A] mb-6 leading-relaxed">
          Live streaming from one of the world's most beautiful coastal
          locations
        </p>
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(feed);
          }}
          className="mt-auto w-full bg-[#CEC4B1] text-white py-4 rounded-xl font-semibold text-lg
                     hover:bg-[#B1A690] transition duration-300 shadow-md hover:shadow-lg"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98, y: 0 }}
        >
          <span className="flex items-center justify-center">
            Watch Live Stream
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
};

/**
 * Component for the Stream Modal (Refined for off-white theme)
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
        className="absolute inset-0 bg-black/30 backdrop-blur-sm" // Lighter backdrop
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal Content - Off-white, elegant panel */}
      <motion.div
        className="bg-white rounded-t-3xl shadow-2xl p-6 sm:p-10 lg:p-12 w-full max-w-7xl relative border-t-4 border-[#CEC4B1] text-[#4A4A4A] backdrop-blur-md"
        variants={modalVariants}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2
              id="modal-title"
              className="text-3xl sm:text-4xl font-extrabold text-[#4A4A4A]"
            >
              {selectedStream.title}
            </h2>
            <p className="text-lg sm:text-xl text-[#7D7A7A] font-normal mt-2">
              {selectedStream.location}
            </p>
          </div>

          {/* Close Button */}
          <motion.button
            className="p-3 text-[#5C5C5C] bg-[#F8F8F8] hover:bg-[#E0D9CC] rounded-full transition shadow-md"
            onClick={onClose}
            aria-label="Close Stream"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 sm:h-7 sm:w-7"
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
          </motion.button>
        </div>

        {/* Mock Video Player */}
        <div className="aspect-video bg-[#E0D9CC] rounded-2xl overflow-hidden relative shadow-xl border border-[#CEC4B1]">
          <iframe
            className="absolute inset-0 w-full h-full"
            src={selectedStream.mockStreamUrl}
            title={`Live stream from ${selectedStream.title}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="mt-6 p-4 bg-[#F8F8F8] rounded-xl border border-[#E0D9CC]">
          <p className="text-sm sm:text-lg text-[#5C5C5C]">
            <span className="text-[#4A4A4A] font-semibold">
              Ultra-Low Latency:
            </span>{" "}
            This stream is delivered using our proprietary protocol, ensuring
            you see the coastal action as it happens in near real-time.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Main Application Component (Off-white, minimalist theme)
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
    // Base: Off-White Background with subtle noise
    <div className="min-h-screen bg-[#F8F8F8] font-[Inter] relative overflow-hidden text-[#4A4A4A]">
      {/* Background with subtle grain texture matching light theme */}
      <div
        className="absolute inset-0 bg-white opacity-40 z-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='6' height='6' viewBox='0 0 6 6' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23BDBDBD' fill-opacity='0.1' fill-rule='evenodd'%3E%3Cpath d='M5 0h1L0 6V5zm1 5v1H0z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Immersive Logo Background (Subtle & Visible) */}
      <ImmersiveLogoBackground />

      {/* Main Content Wrapper */}
      <div className="relative z-10 min-h-screen">
        <div className="container mx-auto p-4 sm:p-8 pt-16 pb-20">
          {/* Header Section */}
          <motion.header
            className="text-center mb-12 sm:mb-16 relative z-10"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <motion.div
              className="flex justify-center items-center mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              {/* Logo Icon - Adjusted for off-white theme */}
              <div className="p-3 bg-[#CEC4B1] rounded-2xl shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-white" // White icon for contrast
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M2.5 3A1.5 1.5 0 001 4.5v4A1.5 1.5 0 002.5 10h6A1.5 1.5 0 0010 8.5v-4A1.5 1.5 0 008.5 3h-6zm11 2A1.5 1.5 0 0012 6.5v7a1.5 1.5 0 001.5 1.5h4a1.5 1.5 0 001.5-1.5v-7A1.5 1.5 0 0017.5 5h-4zm-10 7A1.5 1.5 0 002 13.5v2A1.5 1.5 0 003.5 17h6a1.5 1.5 0 001.5-1.5v-2A1.5 1.5 0 009.5 12h-6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              {/* Title Color Adjusted */}
              <h1
                className="text-5xl sm:text-6xl font-extrabold tracking-tighter ml-4 text-[#4A4A4A]"
                style={{ textShadow: "0 0 5px rgba(0, 0, 0, 0.05)" }}
              >
                <span className="text-[#5C5C5C]">OCEAN</span>
                <span className="text-[#B1A690]">WATCH</span>{" "}
                {/* Slightly darker accent for contrast */}
              </h1>
            </motion.div>

            <motion.h2
              className="text-4xl sm:text-6xl font-extrabold text-[#4A4A4A] tracking-tight leading-tight mb-6"
              style={{ textShadow: "0 0 5px rgba(0, 0, 0, 0.03)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Live Coastal Streams
            </motion.h2>
            <motion.p
              className="text-xl sm:text-2xl text-[#7D7A7A] mt-4 font-light max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Experience Coastal Views in Real-Time from Around the World
            </motion.p>
          </motion.header>

          {/* Core Content Area: Off-white, modern panel */}
          <motion.div
            className="bg-white rounded-3xl shadow-xl p-6 sm:p-10 lg:p-12 border border-[#E0D9CC] max-w-6xl mx-auto"
            style={{ boxShadow: "0 15px 45px rgba(0, 0, 0, 0.1)" }} // Stronger but soft shadow
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.7,
              type: "spring",
              stiffness: 70,
            }}
          >
            <motion.h3
              className="text-2xl sm:text-3xl font-bold mb-10 text-center text-[#4A4A4A]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Available Live Feeds
            </motion.h3>

            {/* Camera Feeds - Responsive Grid (Uses CameraCard) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {cameraFeeds.map((feed, index) => (
                <motion.div
                  key={feed.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                >
                  <CameraCard feed={feed} onSelect={handleOpenStream} />
                </motion.div>
              ))}
            </div>

            {/* Feature Highlights - Responsive Grid */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center pt-12 mt-12 border-t border-[#E0D9CC]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center p-6 bg-[#F8F8F8] rounded-xl border border-[#E0D9CC]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.1, duration: 0.5 }}
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "#FFFFFF", // Pure white on hover
                    borderColor: "#CEC4B1", // Darker border on hover
                    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.08)", // Subtle hover shadow
                  }}
                >
                  <div className="p-4 bg-[#CEC4B1] text-white rounded-2xl mb-4 shadow-inner shadow-[#B1A690] border border-[#B1A690]">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-[#4A4A4A] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#7D7A7A] leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Footer */}
          <motion.footer
            className="mt-16 sm:mt-20 text-center p-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.5 }}
          >
            <div className="bg-[#F8F8F8] rounded-2xl p-6 border border-[#E0D9CC]">
              <p className="text-[#7D7A7A] text-sm mb-2">
                Powered by OceanWatch Technology - Partners & Sponsors Worldwide
              </p>
              <p className="text-[#B1A690] text-xs">
                OceanWatch - Coastal Surveillance Network. All Rights Reserved
                &copy; {new Date().getFullYear()}.
              </p>
            </div>
          </motion.footer>
        </div>
      </div>

      {/* Stream Modal (Handles the overlay for the selected live stream) */}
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
