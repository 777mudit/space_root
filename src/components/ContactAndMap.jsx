import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';

const ContactAndMap = () => {
  const contactDetails = [
    {
      icon: <Phone className="text-[#a87b51]" size={24} />,
      label: "Call Us",
      value: "+91 9755597560",
      href: "tel:+919755597560"
    },
    {
      icon: <Mail className="text-[#a87b51]" size={24} />,
      label: "Email Us",
      value: "rootspaceofficial@gmail.com",
      href: "mailto:rootspaceofficial@gmail.com"
    },
    {
      icon: <MessageCircle className="text-[#a87b51]" size={24} />,
      label: "WhatsApp",
      value: "Chat with us",
      href: "https://wa.me/919755597560"
    },
    {
      icon: <MapPin className="text-[#a87b51]" size={24} />,
      label: "Visit Us",
      value: "A-46, Manipuram Colony, Char Imli, Bittan Market, Bhopal - 462016",
      href: "https://maps.google.com/?q=A-46,Manipuram+Colony,Char+Imli,Bhopal"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#3e2723]"
          >
            Get in <span className="text-[#a87b51]">Touch</span>
          </motion.h2>
          <p className="text-gray-600 mt-4 text-lg">
            Ready to secure your spot at Root Space? Reach out to us today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Contact Information Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#fbf9f6] p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between"
          >
            <div className="space-y-10">
              {contactDetails.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start group"
                >
                  <div className="p-4 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <div className="ml-6">
                    <p className="text-sm font-semibold text-[#a87b51] uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-xl font-medium text-[#3e2723] group-hover:text-[#a87b51] transition-colors duration-300">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="mt-12 p-6 bg-[#a87b51] rounded-2xl text-white">
              <h4 className="text-lg font-bold mb-2 flex items-center">
                <Send size={20} className="mr-2" /> Quick Inquiry
              </h4>
              <p className="text-sm text-white/80">
                Our team typically responds within 2 hours during business hours.
              </p>
            </div>
          </motion.div>

          {/* Map Integration */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full min-h-[450px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative"
          >
            {/* Using Google Maps Embed Iframe. 
                The 'q' parameter is set to your specific Bhopal address.
            */}
            <iframe
              title="Root Space Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.621748259461!2d77.43261907587756!3d23.220455908903517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c424075f8f533%3A0x67c514781775e53e!2sChar%20Imli%2C%20Bhopal%2C%20Madhya%20Pradesh%20462016!5e0!3m2!1sen!2sin!4v1714156000000!5m2!1sen!2sin"
            ></iframe>
            
            {/* Aesthetic overlay for the map edges */}
            <div className="absolute inset-0 pointer-events-none rounded-3xl ring-1 ring-black/5"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactAndMap;