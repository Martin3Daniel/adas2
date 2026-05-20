import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Car, Battery, CircleDot, Shield, Crosshair, Hammer, 
  Gauge, Droplets, CheckCircle2, Star, MapPin, Phone, 
  Clock, ChevronUp, MessageCircle, Menu, X, Calendar,
  Sparkles, Wrench, Award, Users, ArrowRight, Zap,
  Fuel, Settings, Activity, ChevronRight
} from 'lucide-react';
const HERO_VIDEO_URL = '/uploads/hero-video.mp4';

// ============================================================
// WHATSAPP FLOATING BUTTON
// ============================================================
function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/14253502200?text=Hi%20Adas%20Concepts!%20I'm%20interested%20in%20your%20car%20services."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20BD5A] transition-all duration-300 group flex items-center gap-3 pr-6 neon-border"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle size={28} strokeWidth={2.5} />
      <span className="font-semibold text-sm hidden sm:block">Chat on WhatsApp</span>
    </motion.a>
  );
}

// ============================================================
// NAVIGATION — DASHBOARD STYLE
// ============================================================
function Navigation({ onBookClick }: { onBookClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#0a0a0a]/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.7)] border-b border-white/[0.06] py-3' 
          : 'bg-transparent py-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Subtle racing stripe on scroll */}
      {scrolled && (
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-60" />
      )}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-900 rounded-lg flex items-center justify-center relative overflow-hidden rpm-glow">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent)]" />
              <Car size={26} className="text-white relative z-10" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className={`font-bold tracking-[0.2em] transition-colors text-sm ${scrolled ? 'text-white' : 'text-white'}`}>
                ADAS CONCEPTS
              </h1>
              <p className={`text-[10px] tracking-[0.25em] uppercase transition-colors ${scrolled ? 'text-gray-500' : 'text-white/50'}`}>
                Auto Detailing & Repair
              </p>
            </div>
          </a>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-widest uppercase hover:text-red-500 transition-all duration-300 relative group ${
                  scrolled ? 'text-gray-400' : 'text-white/70'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-red-600 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <motion.button
              onClick={onBookClick}
              className="relative bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white px-6 py-2.5 rounded font-bold text-xs tracking-widest uppercase transition-all duration-300 overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Book Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </div>

          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-[#0a0a0a]/98 backdrop-blur-xl mt-4 rounded-xl p-6 space-y-4 border border-white/[0.06]"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-gray-400 hover:text-red-500 font-semibold uppercase tracking-wider py-2 text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => { setMobileOpen(false); onBookClick(); }}
                className="w-full bg-red-700 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-bold uppercase tracking-wider text-sm"
              >
                Book Now
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}

// ============================================================
// HERO SECTION — FULL THROTTLE
// ============================================================
function HeroSection({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60"
        poster="/uploads/hero-poster.jpg"
      >
        <source src={HERO_VIDEO_URL} type="video/mp4" />
      </video>
      
      {/* Dark Overlays — layered like car paint */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
      
      {/* Speed line decorations */}
      <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-900/30 to-transparent" />
      <div className="absolute top-3/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-900/30 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Top Badge — Like a model badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-3 bg-black/60 backdrop-blur-md border border-red-900/40 rounded-full px-6 py-2.5 mb-10"
          >
            <Zap size={14} className="text-red-500" fill="#EF4444" />
            <span className="text-red-400 text-xs font-bold tracking-[0.2em] uppercase">Trusted Since 2004</span>
            <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
            <span className="text-gray-500 text-xs tracking-wider">|</span>
            <span className="text-gray-400 text-xs tracking-wider uppercase">Renton, WA</span>
          </motion.div>
          
          {/* Main Headline — Chrome effect */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[1.05] mb-8 tracking-tight">
            <span className="block text-white">Car Maintenance &</span>
            <span className="block chrome-text mt-1">Detailing Services</span>
            <span className="block mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-red-500 via-red-400 to-red-600 bg-clip-text text-transparent neon-red">
              You Can Trust
            </span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
          >
            Over <span className="text-white font-semibold text-red-400">20 years</span> of precision craftsmanship.
            <br className="hidden sm:block" />
            Where engineering excellence meets automotive passion.
          </motion.p>
          
          {/* CTA Buttons — Racing style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
          >
            <motion.button
              onClick={onBookClick}
              className="group relative bg-gradient-to-r from-red-700 via-red-600 to-red-700 hover:from-red-600 hover:via-red-500 hover:to-red-600 text-white px-10 py-5 rounded font-black text-sm tracking-[0.15em] uppercase transition-all duration-300 shadow-[0_0_40px_rgba(220,38,38,0.3)] hover:shadow-[0_0_60px_rgba(220,38,38,0.45)] overflow-hidden"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Animated shine sweep */}
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              <span className="relative z-10 flex items-center gap-3">
                <Calendar size={18} />
                Book Your Appointment
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
            
            <motion.a
              href="https://wa.me/14253502200?text=Hi%20Adas%20Concepts!%20I'm%20interested%20in%20your%20car%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 border border-white/15 hover:border-[#25D366] hover:bg-[#25D366]/10 text-white px-8 py-5 rounded font-bold text-sm tracking-wide uppercase transition-all duration-300 backdrop-blur-sm"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle size={18} className="text-[#25D366]" />
              Chat on WhatsApp
            </motion.a>
          </motion.div>
          
          {/* Trust Badges — Spec Sheet Style */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-gray-500"
          >
            {[ 
              { icon: Award, label: 'Certified Experts' },
              { icon: Clock, label: '20+ Years' },
              { icon: Users, label: '10K+ Clients' },
              { icon: Gauge, label: 'Precision Work' },
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-2 text-xs uppercase tracking-wider">
                <badge.icon size={14} className="text-red-600" />
                <span>{badge.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
      
      {/* Scroll Indicator — Gear-like */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <div className="w-7 h-11 border-2 border-white/20 rounded-full flex justify-center pt-2.5">
          <div className="w-1.5 h-3 bg-red-600 rounded-full animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
}

// ============================================================
// ABOUT SECTION — SPEC SHEET STYLE
// ============================================================
function AboutSection() {
  const specs = [
    { value: '20+', label: 'Years Experience', sub: 'Since 2004', icon: Clock, stat: 'EST.' },
    { value: '10K+', label: 'Vehicles Serviced', sub: 'And counting', icon: Car, stat: 'TOTAL' },
    { value: '15+', label: 'Master Technicians', sub: 'ASE certified', icon: Wrench, stat: 'TEAM' },
    { value: '99.8%', label: 'Satisfaction Rate', sub: 'Client approved', icon: Gauge, stat: 'RATING' },
  ];

  return (
    <section id="about" className="py-28 lg:py-36 relative overflow-hidden carbon-bg">
      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-950/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-900/10 rounded-full blur-[100px] -z-10" />
      
      {/* Top racing stripe */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-800/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left — Brand Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-red-950/60 border border-red-900/30 text-red-400 rounded-full px-4 py-1.5 mb-7">
              <Activity size={14} />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase">About Us</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] mb-8">
              <span className="text-white">The Gold Standard in</span>
              <br />
              <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Automobile Care</span>
            </h2>
            
            <div className="space-y-5 text-gray-400 text-base leading-relaxed">
              <p>
                For over two decades, <strong className="text-white font-semibold">Adas Concepts</strong> has been the trusted name 
                in professional automobile detailing and repair in Renton, Washington.
              </p>
              <p>
                We take a <strong className="text-white font-semibold">holistic approach to car care</strong>, combining state-of-the-art 
                diagnostic technology with old-world mechanical engineering expertise.
              </p>
              <p>
                Every vehicle receives the same meticulous attention — whether it's a quick wash or a complete restoration.
              </p>
            </div>
            
            {/* Client avatars + rating */}
            <div className="mt-9 flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] inline-flex">
              <div className="flex -space-x-2.5">
                {['JD', 'MK', 'SR', 'AL'].map((initials, i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-red-800 to-red-950 border-2 border-[#0a0a0a] flex items-center justify-center text-white text-[10px] font-bold">
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-[11px] text-gray-500 mt-0.5"><span className="text-white font-semibold">4.9/5</span> from 2,400+ reviews</p>
              </div>
            </div>
          </motion.div>
          
          {/* Right — Spec Grid (Car Dashboard Style) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {specs.map((spec, index) => (
              <motion.div
                key={spec.label}
                className="dashboard-panel rounded-2xl p-6 group hover:border-red-900/30 transition-all duration-500 relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                whileHover={{ y: -5, borderColor: 'rgba(220,38,38,0.3)' }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 to-red-600/0 group-hover:from-red-600/5 group-hover:to-transparent transition-all duration-500 pointer-events-none" />
                
                {/* Stat badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-950 to-red-900/30 border border-red-900/20 flex items-center justify-center group-hover:from-red-700 group-hover:to-red-900 group-hover:border-red-700/50 transition-all duration-300">
                    <spec.icon size={20} className="text-red-500 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-[9px] font-bold tracking-[0.2em] text-gray-600 uppercase bg-white/[0.03] px-2 py-1 rounded">{spec.stat}</span>
                </div>
                
                <div className="text-3xl sm:text-4xl font-black text-white mb-1 tracking-tight">{spec.value}</div>
                <div className="text-sm text-gray-400 font-medium">{spec.label}</div>
                <div className="text-[11px] text-gray-600 mt-1 uppercase tracking-wider">{spec.sub}</div>
                
                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-red-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Bottom racing stripe */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-800/40 to-transparent" />
    </section>
  );
}

// ============================================================
// SERVICES DATA
// ============================================================
const services = [
  {
    icon: Battery,
    title: 'Battery Check & Repair',
    description: 'Comprehensive battery diagnostics, replacement, and maintenance for reliable engine starts.',
    color: 'from-blue-600 to-blue-800',
    tag: 'ELECTRICAL',
  },
  {
    icon: CircleDot,
    title: 'Tire & Disc Blade Changing',
    description: 'Professional tire mounting, balancing, disc blade replacement, and wheel alignment.',
    color: 'from-orange-500 to-orange-700',
    tag: 'WHEELS',
  },
  {
    icon: Shield,
    title: 'Ceramic Coating',
    description: 'Premium ceramic protection shielding paint from UV rays, scratches, and environmental damage.',
    color: 'from-purple-500 to-purple-700',
    tag: 'PROTECTION',
  },
  {
    icon: Crosshair,
    title: 'Alignment Fixing',
    description: 'Precision laser wheel alignment for optimal handling, tire longevity, and smooth driving.',
    color: 'from-green-500 to-green-700',
    tag: 'ALIGNMENT',
  },
  {
    icon: Hammer,
    title: 'Car Denting Repair',
    description: 'Paintless dent removal and expert bodywork restoration to factory-perfect condition.',
    color: 'from-red-500 to-red-700',
    tag: 'BODYWORK',
  },
  {
    icon: Gauge,
    title: 'Expert Engine Balancing',
    description: 'Advanced engine diagnostics and tuning for peak performance, efficiency, and longevity.',
    color: 'from-cyan-500 to-cyan-700',
    tag: 'ENGINE',
  },
  {
    icon: Droplets,
    title: 'Car Wash Facility',
    description: 'Full-service interior and exterior washing with premium products for showroom finish.',
    color: 'from-teal-500 to-teal-700',
    tag: 'DETAILING',
  },
  {
    icon: CheckCircle2,
    title: 'Fitness Checking Facility',
    description: 'Complete vehicle health inspection covering all critical systems for peace of mind.',
    color: 'from-indigo-500 to-indigo-700',
    tag: 'DIAGNOSTICS',
  },
];

// ============================================================
// SERVICES SECTION — DASHBOARD GRID
// ============================================================
function ServicesSection() {
  return (
    <section id="services" className="py-28 lg:py-36 relative overflow-hidden bg-[#030303]">
      {/* Background atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-950/15 via-[#030303] to-[#030303]" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-red-900/8 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-red-900/8 rounded-full blur-[120px]" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-red-950/50 border border-red-900/30 text-red-400 rounded-full px-4 py-1.5 mb-6">
            <Wrench size={14} />
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase">Our Services</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Comprehensive Auto Care
            <br />
            <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Under One Roof</span>
          </h2>
          <p className="text-gray-500 text-base max-w-2xl mx-auto leading-relaxed">
            From routine maintenance to complex repairs — every service delivered with precision engineering.
          </p>
        </motion.div>
        
        {/* Services Grid — Dashboard Panel Style */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="dashboard-panel rounded-2xl p-6 group cursor-default relative overflow-hidden hover:border-red-900/40 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={{ y: -8, boxShadow: '0 20px 50px rgba(185,28,28,0.1), 0 0 30px rgba(220,38,38,0.05)' }}
            >
              {/* Tag */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[9px] font-bold tracking-[0.2em] text-gray-600 uppercase bg-white/[0.03] px-2.5 py-1 rounded border border-white/[0.04]">
                  {service.tag}
                </span>
              </div>
              
              {/* Icon */}
              <div className={`w-13 h-13 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                <service.icon size={24} className="text-white" strokeWidth={2} />
              </div>
              
              <h3 className="text-base font-bold text-white mb-2.5 group-hover:text-red-400 transition-colors leading-snug">
                {service.title}
              </h3>
              
              <p className="text-gray-500 text-[13px] leading-relaxed">
                {service.description}
              </p>
              
              {/* Hover arrow indicator */}
              <div className="mt-5 flex items-center gap-2 text-red-600 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <span className="text-[11px] font-bold uppercase tracking-wider">Learn More</span>
                <ChevronRight size={14} />
              </div>
              
              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Corner glow */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-red-600/5 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// TESTIMONIAL CARD
// ============================================================
function TestimonialCard({ name, company, review, rating }: {
  name: string; company: string; review: string; rating: number;
}) {
  return (
    <div className="flex-shrink-0 w-[380px] sm:w-[420px] mx-3 dashboard-panel rounded-2xl p-7 relative overflow-hidden group hover:border-red-900/30 transition-all duration-500">
      {/* Subtle red glow on hover */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-red-600/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="flex items-start gap-4 mb-5 relative z-10">
        <div className="w-13 h-13 rounded-xl bg-gradient-to-br from-red-800 to-red-950 border border-red-900/30 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-white text-base">{name}</h4>
          <p className="text-[12px] text-gray-500 font-medium">{company}</p>
          <div className="flex items-center gap-0.5 mt-1.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={13}
                className={i < rating ? 'fill-yellow-500 text-yellow-500' : 'fill-gray-700 text-gray-700'}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-gray-400 text-[14px] leading-relaxed italic relative z-10">&ldquo;{review}&rdquo;</p>
      
      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-900/20 to-transparent" />
    </div>
  );
}

// ============================================================
// TESTIMONIALS MARQUEE
// ============================================================
function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<{
    id: number; name: string; company: string; review: string; rating: number;
  }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/testimonials')
      .then(res => res.json())
      .then(data => {
        setTestimonials(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const displayTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-28 lg:py-36 relative overflow-hidden carbon-bg">
      {/* Top stripe */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-800/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-red-950/60 border border-red-900/30 text-red-400 rounded-full px-4 py-1.5 mb-6">
            <Star size={14} />
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase">Testimonials</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6">
            What Our Clients Say
          </h2>
          <p className="text-gray-500 text-base max-w-2xl mx-auto leading-relaxed">
            Hear from thousands of satisfied customers who trust us with their vehicles.
          </p>
        </motion.div>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-10 h-10 border-3 border-red-900 border-t-red-600 rounded-full animate-spin" />
        </div>
      ) : (
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
          
          <motion.div
            className="flex gap-0"
            animate={{ x: [0, -(displayTestimonials.length * 444 / 2)] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: displayTestimonials.length * 8,
                ease: 'linear',
              },
            }}
          >
            {displayTestimonials.map((t, i) => (
              <TestimonialCard key={`${t.id}-${i}`} {...t} />
            ))}
          </motion.div>
        </div>
      )}
      
      {/* Company Logos Marquee */}
      <div className="mt-20 pt-14 border-t border-white/[0.05]">
        <p className="text-center text-[11px] text-gray-600 font-bold uppercase tracking-[0.25em] mb-10">
          Trusted by Professionals Across Industries
        </p>
        <CompanyLogosMarquee />
      </div>
      
      {/* Bottom stripe */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-800/40 to-transparent" />
    </section>
  );
}

// ============================================================
// COMPANY LOGOS DATA
// ============================================================
const partnerCompanies = [
  {
    name: 'Enterprise Motors',
    logo: '/uploads/logos/enterprise-motors.png',
    industry: 'Automotive Manufacturing',
    description: 'Leading manufacturer of commercial and passenger vehicles across the Pacific Northwest. Enterprise Motors has trusted Adas Concepts with their executive fleet detailing since 2015.',
    stats: { years: '9+', vehicles: '500+', services: 'Fleet Detailing, Ceramic Coating' },
    color: 'from-blue-600 to-blue-800',
  },
  {
    name: 'City Fleet Co.',
    logo: '/uploads/logos/city-fleet.png',
    industry: 'Fleet Management',
    description: 'Manages over 2,000 municipal and corporate vehicles throughout Washington State. Their partnership ensures every vehicle meets pristine presentation standards.',
    stats: { years: '7+', vehicles: '2000+', services: 'Full Service Maintenance' },
    color: 'from-teal-600 to-emerald-700',
  },
  {
    name: 'Premier Rentals',
    logo: '/uploads/logos/premier-rentals.png',
    industry: 'Luxury Car Rental',
    description: 'Premium luxury and exotic car rental serving Seattle-Tacoma area. Every vehicle in their showroom-condition fleet is maintained exclusively by Adas Concepts.',
    stats: { years: '6+', vehicles: '150+', services: 'Detailing, Engine Balancing' },
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Luxury Auto Group',
    logo: '/uploads/logos/luxury-auto-group.png',
    industry: 'Premium Dealership',
    description: 'High-end dealership specializing in European imports. They rely on Adas Concepts for pre-sale detailing, paint correction, and ceramic protection.',
    stats: { years: '11+', vehicles: '3000+', services: 'Ceramic Coating, Dent Repair' },
    color: 'from-red-700 to-red-900',
  },
  {
    name: 'Pacific Logistics',
    logo: '/uploads/logos/pacific-logistics.png',
    industry: 'Logistics & Transport',
    description: 'Regional logistics leader operating delivery vehicles across Western Washington. Adas Concepts keeps their branded fleet looking professional on every route.',
    stats: { years: '8+', vehicles: '400+', services: 'Fleet Washing, Alignment' },
    color: 'from-indigo-600 to-blue-700',
  },
];

// ============================================================
// COMPANY LOGO CARD WITH HOVER POPUP
// ============================================================
function CompanyLogoCard({ company }: { company: typeof partnerCompanies[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative flex-shrink-0 mx-3 group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className={`relative w-[180px] sm:w-[220px] dashboard-panel rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
          hovered ? 'shadow-2xl shadow-black/50 scale-105 z-20 border-red-900/30' : ''
        }`}
        whileHover={{ y: -5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${company.color} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none`} />
        
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-[#111] flex items-center justify-center p-2.5 border border-white/[0.05] mb-4">
            <img src={company.logo} alt={`${company.name} logo`} className="w-full h-full object-contain" loading="lazy" />
          </div>
          <h4 className="font-bold text-white text-sm sm:text-base tracking-tight">{company.name}</h4>
          <p className="text-[11px] text-gray-600 mt-1 font-medium uppercase tracking-wider">{company.industry}</p>
          <div className={`mt-3 w-8 h-[2px] rounded-full bg-gradient-to-r ${company.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
        </div>
      </motion.div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="absolute left-1/2 -translate-x-1/2 top-full mt-4 z-50 w-[340px] sm:w-[380px]"
          >
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#151515] rotate-45 border-t border-l border-white/[0.06]" />
            
            <div className="dashboard-panel rounded-2xl overflow-hidden border-red-900/20">
              <div className={`bg-gradient-to-r ${company.color} px-6 py-4`}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center p-1.5">
                    <img src={company.logo} alt="" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg leading-tight">{company.name}</h4>
                    <p className="text-white/60 text-[11px] font-bold uppercase tracking-[0.15em]">{company.industry}</p>
                  </div>
                </div>
              </div>
              
              <div className="px-6 py-5">
                <p className="text-gray-400 text-[13px] leading-relaxed mb-4">
                  {company.description}
                </p>
                
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/[0.03] rounded-xl p-3 text-center border border-white/[0.04]">
                    <div className={`text-lg font-bold bg-gradient-to-r ${company.color} bg-clip-text text-transparent`}>
                      {company.stats.years}
                    </div>
                    <div className="text-[9px] text-gray-600 font-bold uppercase tracking-wider mt-0.5">Years</div>
                  </div>
                  <div className="bg-white/[0.03] rounded-xl p-3 text-center border border-white/[0.04]">
                    <div className={`text-lg font-bold bg-gradient-to-r ${company.color} bg-clip-text text-transparent`}>
                      {company.stats.vehicles}
                    </div>
                    <div className="text-[9px] text-gray-600 font-bold uppercase tracking-wider mt-0.5">Vehicles</div>
                  </div>
                  <div className="bg-white/[0.03] rounded-xl p-3 text-center border border-white/[0.04] col-span-1">
                    <div className="text-[11px] font-semibold text-gray-300 leading-tight mt-1">
                      {company.stats.services.split(',')[0]}
                    </div>
                    <div className="text-[9px] text-gray-600 font-bold uppercase tracking-wider mt-1">Top Service</div>
                  </div>
                </div>
              </div>
              
              <div className="px-6 py-3 bg-white/[0.02] border-t border-white/[0.04] flex items-center justify-between">
                <span className="text-[11px] text-gray-600 font-bold uppercase tracking-wider">Trusted Partner</span>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11} className="fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================
// COMPANY LOGOS MARQUEE
// ============================================================
function CompanyLogosMarquee() {
  const displayCompanies = [...partnerCompanies, ...partnerCompanies];

  return (
    <div className="relative overflow-hidden py-8" onMouseEnter={(e) => {
      const marquee = e.currentTarget.querySelector('[data-marquee]');
      if (marquee) (marquee as HTMLElement).style.animationPlayState = 'paused';
    }} onMouseLeave={(e) => {
      const marquee = e.currentTarget.querySelector('[data-marquee]');
      if (marquee) (marquee as HTMLElement).style.animationPlayState = 'running';
    }}>
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

      <motion.div
        data-marquee
        className="flex gap-0"
        animate={{ x: [0, -(displayCompanies.length * 246 / 2)] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 20,
            ease: 'linear',
          },
        }}
      >
        {displayCompanies.map((company, i) => (
          <CompanyLogoCard key={`${company.name}-${i}`} company={company} />
        ))}
      </motion.div>
    </div>
  );
}

// ============================================================
// BOOKING FORM SECTION — SERVICE BAY STYLE
// ============================================================
function BookingSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date_time: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to submit booking');
      }
      
      setSubmitted(true);
      setFormData({ name: '', phone: '', service: '', date_time: '' });
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-28 lg:py-36 relative overflow-hidden bg-[#050505]">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-950/10 rounded-full blur-[150px] -z-10" />
      
      {/* Top stripe */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-800/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left — Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-red-950/60 border border-red-900/30 text-red-400 rounded-full px-4 py-1.5 mb-7">
              <Calendar size={14} />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase">Book Appointment</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
              Schedule Your
              <br />
              <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Visit Today</span>
            </h2>
            <p className="text-gray-500 text-base mb-10 leading-relaxed">
              Fill out the form below and we'll confirm within 30 minutes.
            </p>
            
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="dashboard-panel rounded-2xl p-10 text-center border-green-900/20"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-900/40 to-green-950/30 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-green-800/20">
                  <CheckCircle2 size={32} className="text-green-500" />
                </div>
                <h3 className="text-2xl font-black text-white mb-3">Booking Confirmed!</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Thank you, <strong className="text-white">{formData.name || 'Valued Customer'}</strong>! We've received your request and will contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-red-500 font-bold hover:text-red-400 underline text-sm uppercase tracking-wider"
                >
                  Book Another Appointment
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em] mb-2.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-5 py-4 bg-[#0c0c0c] border border-white/[0.07] rounded-xl text-white placeholder-gray-600 focus:border-red-900/50 focus:bg-[#0f0f0f] transition-all duration-300 text-sm"
                  />
                </div>
                
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em] mb-2.5">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(425) 555-0100"
                    className="w-full px-5 py-4 bg-[#0c0c0c] border border-white/[0.07] rounded-xl text-white placeholder-gray-600 focus:border-red-900/50 focus:bg-[#0f0f0f] transition-all duration-300 text-sm"
                  />
                </div>
                
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em] mb-2.5">Service Required *</label>
                  <select
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-5 py-4 bg-[#0c0c0c] border border-white/[0.07] rounded-xl text-white focus:border-red-900/50 focus:bg-[#0f0f0f] transition-all duration-300 appearance-none cursor-pointer text-sm"
                  >
                    <option value="" className="bg-[#0c0c0c]">Select a service...</option>
                    {services.map((s) => (
                      <option key={s.title} value={s.title} className="bg-[#0c0c0c]">{s.title}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-[0.15em] mb-2.5">Preferred Date & Time *</label>
                  <input
                    type="datetime-local"
                    required
                    value={formData.date_time}
                    onChange={(e) => setFormData({ ...formData, date_time: e.target.value })}
                    className="w-full px-5 py-4 bg-[#0c0c0c] border border-white/[0.07] rounded-xl text-white focus:border-red-900/50 focus:bg-[#0f0f0f] transition-all duration-300 text-sm [color-scheme:dark]"
                  />
                </div>
                
                {error && (
                  <div className="bg-red-950/40 border border-red-900/30 text-red-400 px-4 py-3.5 rounded-xl text-sm font-medium">
                    {error}
                  </div>
                )}
                
                <motion.button
                  type="submit"
                  disabled={submitting}
                  className="w-full relative bg-gradient-to-r from-red-700 via-red-600 to-red-700 hover:from-red-600 hover:via-red-500 hover:to-red-600 disabled:from-red-900 disabled:to-red-900 text-white py-4.5 rounded-xl font-black text-sm tracking-[0.15em] uppercase transition-all duration-300 shadow-[0_0_30px_rgba(220,38,38,0.2)] hover:shadow-[0_0_45px_rgba(220,38,38,0.35)] disabled:cursor-not-allowed disabled:shadow-none overflow-hidden"
                  whileHover={submitting ? {} : { scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    {submitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Calendar size={18} />
                        Confirm Booking
                      </>
                    )}
                  </span>
                </motion.button>
              </form>
            )}
          </motion.div>
          
          {/* Right — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-black text-white mb-8 tracking-tight">Get In Touch</h3>
              
              <div className="space-y-5">
                {[
                  {
                    icon: MapPin,
                    title: 'Our Location',
                    content: <>1234 Sunset Boulevard<br />Renton, WA 98057<br />United States</>,
                  },
                  {
                    icon: Phone,
                    title: 'Phone Number',
                    content: <><a href="tel:+14253502200" className="text-red-500 font-bold text-lg hover:text-red-400 transition-colors">(425) 350-2200</a><p className="text-gray-600 text-xs mt-1">Mon-Sat: 8AM – 7PM</p></>,
                  },
                  {
                    icon: Clock,
                    title: 'Business Hours',
                    content: <><div className="text-gray-400 space-y-1 text-sm"><p>Monday – Friday: <span className="text-white font-semibold">8:00 AM – 7:00 PM</span></p><p>Saturday: <span className="text-white font-semibold">9:00 AM – 5:00 PM</span></p><p>Sunday: <span className="text-red-500 font-semibold">Closed</span></p></div></>,
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5 group">
                    <div className="w-13 h-13 bg-gradient-to-br from-red-950 to-red-900/20 border border-red-900/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:from-red-800 group-hover:to-red-900 group-hover:border-red-700/40 transition-all duration-300">
                      <item.icon size={20} className="text-red-600 group-hover:text-red-400 transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm mb-1.5 uppercase tracking-wider text-[11px]">{item.title}</h4>
                      <div className="text-gray-400 leading-relaxed">{item.content}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-white/[0.06] h-[260px] shadow-2xl shadow-black/40">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d21554.68790939749!2d-122.23!3d47.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54906aa3b9f163c3%3A0x6cde2c5eb0aefbf2!2sRenton%2C%20WA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Adas Concepts Location"
              />
            </div>
            
            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/14253502200?text=Hi%20Adas%20Concepts!%20I'd%20like%20to%20inquire%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20BD5A] text-white py-4.5 rounded-xl font-black text-sm tracking-[0.1em] uppercase transition-all duration-300 shadow-[0_0_25px_rgba(37,211,102,0.2)] hover:shadow-[0_0_35px_rgba(37,211,102,0.35)]"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <MessageCircle size={20} />
              Quick Message on WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </div>
      
      {/* Bottom stripe */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-800/40 to-transparent" />
    </section>
  );
}

// ============================================================
// FOOTER — PIT STOP STYLE
// ============================================================
function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#020202] text-gray-500 relative overflow-hidden">
      {/* Top racing stripe */}
      <div className="h-[3px] bg-gradient-to-r from-transparent via-red-700 to-transparent" />
      
      {/* Carbon fiber subtle texture */}
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(135deg, #fff 25%, transparent 25%), linear-gradient(225deg, #fff 25%, transparent 25%), linear-gradient(45deg, #fff 25%, transparent 25%), linear-gradient(315deg, #fff 25%, transparent 25%)', backgroundSize: '4px 4px' }} />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-gradient-to-br from-red-700 to-red-900 rounded-lg flex items-center justify-center">
                <Car size={23} className="text-white" />
              </div>
              <div>
                <h3 className="text-white font-black text-base tracking-[0.15em]">ADAS CONCEPTS</h3>
                <p className="text-[10px] text-gray-600 tracking-[0.2em] uppercase">Auto Detailing & Repair</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Professional automobile detailing and repair since 2004. Your trusted partner for premium car care in Renton, Washington.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://wa.me/14253502200" target="_blank" rel="noopener noreferrer" 
                 className="w-10 h-10 bg-white/[0.03] hover:bg-[#25D366] border border-white/[0.06] hover:border-[#25D366]/50 rounded-lg flex items-center justify-center transition-all duration-300">
                <MessageCircle size={17} className="text-gray-500 hover:text-white" />
              </a>
              <a href="tel:+14253502200" 
                 className="w-10 h-10 bg-white/[0.03] hover:bg-red-900 border border-white/[0.06] hover:border-red-900/50 rounded-lg flex items-center justify-center transition-all duration-300">
                <Phone size={17} className="text-gray-500 hover:text-white" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black text-[11px] uppercase tracking-[0.2em] mb-5">Quick Links</h4>
            <ul className="space-y-3.5">
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Our Services', href: '#services' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'Book Appointment', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-gray-600 hover:text-red-500 transition-colors text-sm flex items-center gap-2 group">
                    <ChevronRight size={13} className="text-gray-700 group-hover:text-red-600 transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-white font-black text-[11px] uppercase tracking-[0.2em] mb-5">Contact Info</h4>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-red-700 mt-0.5 flex-shrink-0" />
                <span className="text-gray-600">1234 Sunset Boulevard, Renton, WA 98057</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-red-700 flex-shrink-0" />
                <a href="tel:+14253502200" className="text-gray-600 hover:text-red-500 transition-colors">(425) 350-2200</a>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={14} className="text-red-700 flex-shrink-0" />
                <span className="text-gray-600">Mon-Fri: 8AM–7PM | Sat: 9AM–5PM</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-700">
            © {new Date().getFullYear()} Adas Concepts. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-700">
            <a href="#" className="hover:text-red-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-red-500 transition-colors">Terms of Service</a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors font-bold uppercase tracking-wider text-[11px]"
            >
              Back to Top
              <ChevronUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// MAIN APP COMPONENT
// ============================================================
export default function App() {
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToBooking = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans antialiased bg-[#050505] min-h-screen">
      <Navigation onBookClick={scrollToBooking} />
      <HeroSection onBookClick={scrollToBooking} />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <div ref={contactRef}>
        <BookingSection />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}