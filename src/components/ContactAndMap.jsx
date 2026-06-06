import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TableBooking = () => {
  const [formData, setFormData] = useState({
    guests: '2 Guests',
    date: '',
    time: '7:30 PM',
    name: '',
    phone: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate frontend validation and trigger animation
    if (formData.name && formData.phone && formData.date) {
      setIsSubmitted(true);
    }
  };

  return (
    <section id="booking" className="py-24 px-6 md:px-16 lg:px-24 bg-neutral-950 w-full relative overflow-hidden">
      
      {/* Decorative Blur Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#a87b51]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden shadow-2xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* LEFT COLUMN: MOOD IMAGE PANEL */}
          <div className="lg:col-span-5 relative min-h-[250px] lg:min-h-full overflow-hidden bg-neutral-950">
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800" 
              alt="An elegantly set dining table waiting for guests" 
              className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal hover:scale-105 transition-all duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-neutral-950/90 via-neutral-900/40 to-transparent"></div>
            
            {/* Ambient branding overlay */}
            <div className="absolute bottom-8 left-8 pr-8">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#a87b51] font-bold block mb-2">Reservations</span>
              <h3 className="text-2xl font-serif text-white leading-snug">Secure an extraordinary evening with us.</h3>
              <p className="text-neutral-400 text-xs font-light mt-2 leading-relaxed">For parties larger than 8, please contact our concierge line directly at details below.</p>
            </div>
          </div>

          {/* RIGHT COLUMN: SIMULATED FORM / CONVERSIONS PANEL */}
          <div className="lg:col-span-7 p-8 md:p-12 lg:p-16 relative min-h-[500px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="booking-form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mb-8">
                    <h2 className="text-3xl font-serif text-white tracking-wide mb-2">Request A Table</h2>
                    <p className="text-neutral-400 text-sm font-light">Select your preferences below. No payment or account setup required.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Guest & Date Selection Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-widest uppercase text-neutral-400 font-semibold mb-2">Party Size</label>
                        <select 
                          value={formData.guests}
                          onChange={(e) => setFormData({...formData, guests: e.target.value})}
                          className="w-full bg-neutral-950 text-neutral-200 text-sm border border-neutral-800 rounded-sm p-3.5 focus:outline-none focus:border-[#a87b51] transition-colors appearance-none cursor-pointer"
                        >
                          <option>1 Guest</option>
                          <option>2 Guests</option>
                          <option>4 Guests</option>
                          <option>6 Guests</option>
                          <option>8 Guests</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] tracking-widest uppercase text-neutral-400 font-semibold mb-2">Preferred Date</label>
                        <input 
                          type="date" 
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                          className="w-full bg-neutral-950 text-neutral-200 text-sm border border-neutral-800 rounded-sm p-3 focus:outline-none focus:border-[#a87b51] transition-colors cursor-pointer scheme-dark"
                        />
                      </div>
                    </div>

                    {/* Time Selection Cards Container */}
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase text-neutral-400 font-semibold mb-3">Available Time Slots</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['5:00 PM', '7:30 PM', '9:45 PM'].map((slot) => (
                          <button
                            type="button"
                            key={slot}
                            onClick={() => setFormData({...formData, time: slot})}
                            className={`p-3 text-xs tracking-wider rounded-sm border font-medium transition-all duration-300 ${
                              formData.time === slot
                                ? 'bg-[#a87b51] text-white border-[#a87b51]'
                                : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-700'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Personal Data Fields Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-[10px] tracking-widest uppercase text-neutral-400 font-semibold mb-2">Full Name</label>
                        <input 
                          type="text" 
                          required
                          placeholder="e.g., John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-neutral-950 text-neutral-300 placeholder-neutral-700 text-sm border border-neutral-800 rounded-sm p-3.5 focus:outline-none focus:border-[#a87b51] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-widest uppercase text-neutral-400 font-semibold mb-2">Contact Number</label>
                        <input 
                          type="tel" 
                          required
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-neutral-950 text-neutral-300 placeholder-neutral-700 text-sm border border-neutral-800 rounded-sm p-3.5 focus:outline-none focus:border-[#a87b51] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Form Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-[#a87b51] hover:bg-[#8e6540] text-white text-xs font-bold tracking-[0.2em] uppercase py-4 rounded-sm shadow-xl transition-all duration-300 mt-4 block"
                    >
                      Book Table Instantly
                    </button>
                  </form>
                </motion.div>
              ) : (
                /* SIMULATED SUCCESS MODAL COMPONENT */
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-12 flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 bg-[#a87b51]/10 rounded-full flex items-center justify-center mb-6 border border-[#a87b51]/30">
                    <svg className="w-6 h-6 text-[#a87b51]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  
                  <h3 className="text-2xl font-serif text-white tracking-wide mb-3">Reservation Requested!</h3>
                  <p className="text-neutral-400 text-sm font-light max-w-sm mb-8 leading-relaxed">
                    Thank you, <span className="text-white font-medium">{formData.name}</span>. A seating match for <span className="text-white font-medium">{formData.guests}</span> on <span className="text-white font-medium">{formData.date}</span> at <span className="text-white font-medium">{formData.time}</span> has been simulated.
                  </p>

                  <div className="bg-neutral-950 p-4 rounded border border-neutral-800/80 text-[11px] tracking-wider text-[#a87b51] uppercase font-mono max-w-xs mb-8">
                    Status: Frontend Mock Pass
                  </div>

                  <button
                    onClick={() => { setIsSubmitted(false); setFormData({ guests: '2 Guests', date: '', time: '7:30 PM', name: '', phone: '' }); }}
                    className="text-[10px] tracking-[0.25em] uppercase font-bold text-white/50 hover:text-white transition-colors underline underline-offset-4"
                  >
                    Make Another Request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TableBooking;