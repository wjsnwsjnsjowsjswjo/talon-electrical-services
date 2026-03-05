import React, { useState } from 'react';
import { 
  Zap, 
  Phone, 
  Clock, 
  MapPin, 
  Star, 
  ChevronRight, 
  Menu, 
  X,
  ShieldCheck,
  Mail,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { InteractiveGlobe } from './components/ui/interactive-globe';
import { FeaturesSectionWithHoverEffects } from './components/ui/feature-section-with-hover-effects';

const REVIEWS = [
  {
    name: "G H",
    role: "Residential Client",
    content: "Have used talon (Greg) a few times now. Always great pricing, on time and very tidy. Last visit was to fit a EV charger and wire the electric garage door into the mains supply. Suburb job and all done in a few hours. Would not hesitate to recommend Talon electrical and will continue to use them.",
    rating: 5,
    date: "5 months ago"
  },
  {
    name: "Sophie Buckthorpe",
    role: "Portfolio Manager",
    content: "Brilliant service as always. We use Talon for our busy city centre portfolio and couldn’t be happier with their efficiency & reliability. Thanks Sophie for always being great with communication",
    rating: 5,
    date: "A year ago"
  },
  {
    name: "Emelia Box",
    role: "Design Collaborator",
    content: "I recently worked alongside Talon on one of their properties to help them come up with the best space plan for the home they were renovating. They were great to work with, very professional and knowledgeable, and always made prompt payments.",
    rating: 5,
    date: "5 years ago"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Suggested New Hours: 
  // Weekdays: 8am - 6pm (Extended for better coverage)
  // Saturday: 9am - 1pm (For planned weekend maintenance)
  // Sunday: Emergency Only
  
  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-amber-500 p-1.5 rounded-lg">
                <Zap className="w-6 h-6 text-white fill-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                TALON <span className="text-amber-600">ELECTRICAL</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-sm font-medium text-slate-600 hover:text-amber-600 transition-colors">Services</a>
              <a href="#reviews" className="text-sm font-medium text-slate-600 hover:text-amber-600 transition-colors">Testimonials</a>
              <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-amber-600 transition-colors">Contact</a>
              <a 
                href="tel:01159816650" 
                className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                0115 981 6650
              </a>
            </div>

            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-4 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-2xl font-semibold">Services</a>
              <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="text-2xl font-semibold">Testimonials</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-2xl font-semibold">Contact</a>
              <a href="tel:01159816650" className="text-amber-600 text-2xl font-bold">0115 981 6650</a>
              <a href="mailto:office@talonelectrical.co.uk" className="text-slate-600 text-lg font-medium">office@talonelectrical.co.uk</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,rgba(245,158,11,0.08)_0%,transparent_100%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center lg:text-left"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wider mb-6">
                <ShieldCheck className="w-3 h-3" />
                Fully Qualified & Insured
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6 font-display">
                Reliable Electrical Services In <span className="text-amber-600">Nottinghamshire</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
                From EV charger installations to commercial portfolio maintenance, Talon Electrical Services provides professional, tidy, and efficient solutions for all your property needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a 
                  href="tel:01159816650"
                  className="w-full sm:w-auto bg-amber-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-amber-700 transition-all shadow-lg shadow-amber-600/20 flex items-center justify-center gap-2"
                >
                  Request a Quote
                  <ChevronRight className="w-5 h-5" />
                </a>
                <a 
                  href="#services"
                  className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center"
                >
                  Our Services
                </a>
              </div>
            </motion.div>

            {/* Globe Integration */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex justify-center items-center h-[400px] lg:h-[500px] w-full relative"
            >
              <div className="absolute inset-0 bg-radial from-amber-500/10 to-transparent blur-3xl -z-10" />
              <InteractiveGlobe size={450} className="max-w-full h-auto" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Trust Bar */}
      <div className="bg-slate-900 py-12 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { label: "Customer Rating", value: "5.0", icon: Star, sub: "Verified Reviews" },
              { label: "Response Time", value: "< 2hr", icon: Clock, sub: "Emergency Callouts" },
              { label: "Accreditation", value: "NICEIC", icon: ShieldCheck, sub: "Approved Contractor" },
              { label: "Projects Done", value: "2.5k+", icon: Users, sub: "Local Installations" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="mb-4 p-3 rounded-2xl bg-white/5 group-hover:bg-amber-500/10 transition-colors">
                  <stat.icon className="w-6 h-6 text-amber-500" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1 font-display tracking-tight">{stat.value}</div>
                <div className="text-amber-500/80 text-[10px] uppercase tracking-[0.2em] font-bold mb-1">{stat.label}</div>
                <div className="text-slate-500 text-xs">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Expert Electrical Solutions</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We handle everything from minor repairs to major commercial installations with the same level of precision and care.</p>
          </div>
          
          <FeaturesSectionWithHoverEffects />
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="reviews" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">What Our Clients Say</h2>
              <p className="text-slate-600">Real feedback from local residents and businesses in Nottingham.</p>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="font-bold text-slate-900">5.0 Rating</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 text-amber-500 fill-current" />)}
                </div>
                <p className="text-slate-600 italic mb-8 flex-grow">"{review.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{review.name}</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-medium">{review.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Info Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-8">Get In Touch</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 font-medium mb-1 uppercase tracking-wider">Call Us Directly</div>
                    <a href="tel:01159816650" className="text-2xl font-bold text-slate-900 hover:text-amber-600 transition-colors">0115 981 6650</a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 font-medium mb-1 uppercase tracking-wider">Email Us</div>
                    <a href="mailto:office@talonelectrical.co.uk" className="text-lg font-bold text-slate-900 hover:text-amber-600 transition-colors">office@talonelectrical.co.uk</a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 font-medium mb-1 uppercase tracking-wider">Areas Served</div>
                    <div className="text-lg font-bold text-slate-900">Derbyshire, Nottinghamshire, Leicestershire & Lincolnshire</div>
                    <p className="text-slate-600">Providing professional electrical services across the East Midlands.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="w-full">
                    <div className="text-sm text-slate-500 font-medium mb-1 uppercase tracking-wider">Operating Hours</div>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-2 mt-4">
                      <div className="flex justify-between border-b border-slate-100 pb-1">
                        <span className="text-slate-600">Mon - Fri</span>
                        <span className="font-bold text-slate-900">8am – 6pm</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-100 pb-1">
                        <span className="text-slate-600">Saturday</span>
                        <span className="font-bold text-slate-900">Closed</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-100 pb-1">
                        <span className="text-slate-600">Sunday</span>
                        <span className="font-bold text-slate-900">Closed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 lg:p-12 rounded-3xl border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all" placeholder="Your number" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Service Needed</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all bg-white">
                    <option>EV Charger Installation</option>
                    <option>Domestic Repair/Install</option>
                    <option>Commercial Maintenance</option>
                    <option>Safety Testing (EICR)</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all" placeholder="How can we help?"></textarea>
                </div>
                <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all">
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-amber-500 p-1.5 rounded-lg">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                TALON <span className="text-amber-500">ELECTRICAL</span>
              </span>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-2">
              <div className="text-slate-400 text-sm">
                © {new Date().getFullYear()} Talon Electrical Services Ltd.
              </div>
              <a href="mailto:office@talonelectrical.co.uk" className="text-amber-500 font-medium hover:text-amber-400 transition-colors">
                office@talonelectrical.co.uk
              </a>
            </div>

            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
