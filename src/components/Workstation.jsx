import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

// Sub-component: Common Workspace
const CommonWorkspace = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5 }}
    className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
  >
    <div className="rounded-2xl overflow-hidden shadow-2xl h-80 md:h-[500px]">
      <img 
        src="/Common_Space.jpg" 
        alt="Common Workspace" 
        className="w-full h-full object-cover"
      />
    </div>
    <div className="space-y-6">
      <h3 className="text-3xl font-bold text-[#3e2723]">Flexible Common Area</h3>
      <p className="text-gray-600 leading-relaxed text-lg">
        Perfect for freelancers and dynamic teams. Drop in, grab a seat, and start working in our vibrant, beautifully designed open floor plan.
      </p>
      <ul className="space-y-4 pt-4">
        {['High-speed Wi-Fi', 'Access to lounge areas', 'Complimentary artisan coffee', 'First-come, first-served seating'].map((item, idx) => (
          <li key={idx} className="flex items-center text-[#3e2723]">
            <CheckCircle2 className="text-[#a87b51] mr-3 h-6 w-6 flex-shrink-0" />
            <span className="font-medium">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

// Sub-component: Dedicated Workspace
const DedicatedWorkspace = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5 }}
    className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
  >
    <div className="rounded-2xl overflow-hidden shadow-2xl h-80 md:h-[500px]">
      <img 
        src="/Dedicated_Space.jpg" 
        alt="Dedicated Workspace" 
        className="w-full h-full object-cover"
      />
    </div>
    <div className="space-y-6">
      <h3 className="text-3xl font-bold text-[#3e2723]">Your Personal Desk</h3>
      <p className="text-gray-600 leading-relaxed text-lg">
        Leave your monitors, set up your personal space, and lock your belongings. A dedicated desk that is exclusively yours, 24/7.
      </p>
      <ul className="space-y-4 pt-4">
        {['Personal lockable storage', '24/7 access to the building', 'Ergonomic chair included', 'Mail & package handling'].map((item, idx) => (
          <li key={idx} className="flex items-center text-[#3e2723]">
            <CheckCircle2 className="text-[#a87b51] mr-3 h-6 w-6 flex-shrink-0" />
            <span className="font-medium">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

// Main Workstation Component
const Workstation = () => {
  const [activeTab, setActiveTab] = useState('common');

  return (
    <section id="workstation" className="py-24 bg-[#fbf9f6] min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#3e2723] mb-4"
          >
            Choose Your <span className="text-[#a87b51]">Workstation</span>
          </motion.h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Find the perfect environment that suits your working style and business needs.
          </p>
        </div>

        {/* Animated Toggle Button */}
        <div className="flex justify-center mb-16">
          <div className="flex space-x-2 bg-white p-2 rounded-full shadow-md border border-gray-100">
            {['common', 'dedicated'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-8 py-3 text-sm md:text-base font-semibold rounded-full transition-colors duration-300 ${
                  activeTab === tab ? 'text-white' : 'text-[#3e2723] hover:text-[#a87b51]'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-[#a87b51] rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 capitalize">{tab} Space</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area with smooth transitions */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === 'common' ? (
              <CommonWorkspace key="common" />
            ) : (
              <DedicatedWorkspace key="dedicated" />
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Workstation;