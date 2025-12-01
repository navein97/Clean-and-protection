import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sun, Car, Home, Phone, MapPin, Clock, Instagram, Star, CheckCircle, ArrowRight } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

function App() {
  const whatsappNumber = "96556666723";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const services = [
    {
      icon: <Shield className="w-8 h-8 text-brand-red" />,
      title: "Full Body Protection",
      description: "Premium protection for your vehicle's entire exterior against scratches and elements."
    },
    {
      icon: <Sun className="w-8 h-8 text-brand-red" />,
      title: "Heat Insulation Tint",
      description: "High-quality side and rear film to keep your car cool and protected from UV rays."
    },
    {
      icon: <Shield className="w-8 h-8 text-brand-red" />,
      title: "Front Windshield Protection",
      description: "Specialized protection to prevent chips and cracks on your windshield."
    },
    {
      icon: <Star className="w-8 h-8 text-brand-red" />,
      title: "Nano Ceramic Coating",
      description: "Long-lasting shine and hydrophobic protection for your car's paint."
    },
    {
      icon: <Car className="w-8 h-8 text-brand-red" />,
      title: "Polishing & Buffing",
      description: "Restore your car's showroom shine with our expert detailing services."
    },
    {
      icon: <Home className="w-8 h-8 text-brand-red" />,
      title: "Home Service",
      description: "We bring our premium car wash and detailing services directly to your doorstep."
    }
  ];

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-red selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 left-0 glass-panel border-b-0 border-white/5 bg-brand-dark/80">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center">
              <span className="font-bold text-white">C</span>
            </div>
            <span className="text-xl font-bold tracking-tight">Clean & Protection</span>
          </div>
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-brand-red hover:bg-red-700 text-white px-5 py-2 rounded-full font-medium transition-colors"
          >
            <Phone size={18} />
            <span>Book Now</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-car.png" 
            alt="Luxury Car Detailing" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 pt-20">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-brand-red/20 text-brand-red border border-brand-red/20 text-sm font-medium">
                Premium Car Care
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Our Work Is <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-red-400">Unique</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl text-gray-300 mb-8 max-w-xl">
              Experience the best types of protection. Quality and customer satisfaction are our top priorities.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-brand-red hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105"
              >
                <Phone size={20} />
                Book Appointment
              </a>
              <a 
                href="#services"
                className="flex items-center justify-center gap-2 glass-button text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10"
              >
                View Services
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Premium Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We offer the best types of protection and detailing for your vehicle.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel p-8 rounded-2xl hover:border-brand-red/30 transition-colors group"
              >
                <div className="mb-6 p-4 bg-brand-red/10 rounded-xl inline-block group-hover:bg-brand-red/20 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Banner */}
      <section className="py-12 bg-brand-red/5 border-y border-brand-red/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left w-full md:w-auto">
              <div className="p-3 bg-brand-red rounded-full flex-shrink-0">
                <CheckCircle className="text-white" size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold">Quality Guaranteed</h4>
                <p className="text-gray-400">Customer satisfaction is our priority</p>
              </div>
            </div>
            <div className="h-px w-full md:w-px md:h-12 bg-white/10" />
            <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left w-full md:w-auto">
              <div className="p-3 bg-brand-red rounded-full flex-shrink-0">
                <Clock className="text-white" size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold">Open Everyday</h4>
                <p className="text-gray-400">9:00 AM - 9:00 PM</p>
              </div>
            </div>
            <div className="h-px w-full md:w-px md:h-12 bg-white/10" />
            <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left w-full md:w-auto">
              <div className="p-3 bg-brand-red rounded-full flex-shrink-0">
                <MapPin className="text-white" size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold">Shuwaikh</h4>
                <p className="text-gray-400">Al-Fawzan Complex</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Visit Our Center</h2>
              <p className="text-gray-400 mb-8 text-lg">
                Located conveniently in Shuwaikh, Al-Fawzan Complex. Come visit us for a consultation or premium service.
              </p>
              
              <div className="space-y-6">
                <a href={whatsappLink} className="flex items-center gap-4 p-4 glass-panel rounded-xl hover:bg-white/5 transition-colors">
                  <Phone className="text-brand-red" />
                  <div>
                    <p className="text-sm text-gray-400">Call / WhatsApp</p>
                    <p className="text-lg font-bold">+965 5666 6723</p>
                  </div>
                </a>
                
                <a href="https://www.instagram.com/clean_and_protection" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 glass-panel rounded-xl hover:bg-white/5 transition-colors">
                  <Instagram className="text-brand-red" />
                  <div>
                    <p className="text-sm text-gray-400">Follow us on Instagram</p>
                    <p className="text-lg font-bold">@clean_and_protection</p>
                  </div>
                </a>
              </div>
            </div>
            
            <div className="h-[400px] w-full rounded-2xl overflow-hidden glass-panel p-2">
              <iframe 
                src="https://maps.google.com/maps?q=Shuwaikh%20Al-Fawzan%20Complex&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '12px' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 bg-black/20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-500">© {new Date().getFullYear()} Clean & Protection. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
        aria-label="Contact on WhatsApp"
      >
        <Phone size={28} />
      </a>
    </div>
  );
}

export default App;
