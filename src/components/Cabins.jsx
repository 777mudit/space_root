import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wifi, Coffee, ShieldCheck, Printer, Users } from 'lucide-react';

// Reusable 3D Flip Card Component
const FeatureCard = ({ title, icon, detail }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative h-56 w-full cursor-pointer group perspective-1000"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front of the Card */}
        <div 
          className="absolute w-full h-full bg-white rounded-2xl shadow-md border border-gray-100 flex flex-col items-center justify-center p-6 backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="text-[#a87b51] mb-4 transform group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
          <h4 className="text-xl font-bold text-[#3e2723] text-center">{title}</h4>
          <p className="text-sm text-gray-400 mt-2">Click to reveal</p>
        </div>

        {/* Back of the Card */}
        <div 
          className="absolute w-full h-full bg-[#a87b51] rounded-2xl shadow-lg flex flex-col items-center justify-center p-6 backface-hidden"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <p className="text-white text-center font-medium leading-relaxed">
            {detail}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const Cabins = () => {
  const features = [
    { title: "High-Speed WiFi", icon: <Wifi size={48} />, detail: "Enterprise-grade gigabit internet with seamless roaming and failover." },
    { title: "Meeting Rooms", icon: <Users size={48} />, detail: "Acoustically treated rooms with plug-and-play AV setups for your pitches." },
    { title: "Pantry & Coffee", icon: <Coffee size={48} />, detail: "Unlimited access to premium artisan coffee, tea, and healthy snacks." },
    { title: "Printing Services", icon: <Printer size={48} />, detail: "Secure, high-volume cloud printing and scanning facilities on every floor." },
    { title: "24/7 Security", icon: <ShieldCheck size={48} />, detail: "Round-the-clock CCTV and biometric access ensuring your space is always safe." }
  ];

  return (
    <section id="cabins" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-bold text-[#3e2723] mb-4"
          >
            Private <span className="text-[#a87b51]">Cabins</span>
          </motion.h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Elevate your team's focus in our sound-optimized, premium private enclosures.
          </p>
        </div>

        {/* Executive Cabin (Image Left, Text Right) */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="w-full md:w-1/2 h-[400px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img src="/Executive_Cabin.jpg" alt="Executive Cabin" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="w-full md:w-1/2 space-y-6"
          >
            <h3 className="text-3xl font-bold text-[#3e2723]">Executive Suites</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Designed for directors and specialized teams. These spacious cabins feature premium ergonomic furniture, personal climate control, and a distinguished aesthetic to impress your clients.
            </p>
          </motion.div>
        </div>

        {/* Regular Cabin (Image Right, Text Left) */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12 mb-32">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="w-full md:w-1/2 h-[400px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img src="/Standard_Cabin.jpg" alt="Regular Cabin" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="w-full md:w-1/2 space-y-6"
          >
            <h3 className="text-3xl font-bold text-[#3e2723]">Standard Cabins</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              The perfect hub for growing startups and tight-knit teams. Glass partitions ensure you remain connected to the vibrant energy of the community while maintaining your privacy and focus.
            </p>
          </motion.div>
        </div>

        {/* Interactive Features Grid */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-[#3e2723]">Space <span className="text-[#a87b51]">Features</span></h3>
            <p className="text-gray-500 mt-2">Click the cards to explore our amenities</p>
          </div>
          
          {/* Custom Grid for 5 items (2 on top, 3 on bottom for mobile, all 5 inline for wide screens) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }} // Staggered entrance
              >
                <FeatureCard 
                  title={feature.title} 
                  icon={feature.icon} 
                  detail={feature.detail} 
                />
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Cabins;