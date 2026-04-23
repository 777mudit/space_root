import { motion } from 'framer-motion';

const Hero = () => {
  // Animation variants for staggered text reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }, // Smooth easing
    },
  };

  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        {/* Replace src with your actual video path later */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full"
        >
          <source src="root-space_b.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16"
      >
        
        
        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-2xl text-gray-200 mb-8 font-light"
        >
          Elevate your productivity in a premium workspace designed for innovators, creators, and professionals.
        </motion.p>
        
        <motion.div variants={itemVariants}>
          <a 
            href="#workstation" 
            className="inline-block bg-[#a87b51] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#8e6540] transition-colors duration-300 shadow-lg"
          >
            Explore Workspaces
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;