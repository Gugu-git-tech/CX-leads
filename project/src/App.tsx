import { useState, useEffect, FormEvent } from 'react';
import {
  Menu,
  X,
  Zap,
  Globe,
  PenTool,
  Target,
  CheckCircle,
  ArrowRight,
  Star,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  ChevronUp,
  Sparkles,
  TrendingUp,
  Users,
  Award,
  Send,
  Play,
  Monitor,
  Cpu,
  BarChart3,
  Brain,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Contact', href: '#contact' },
];

const serviceMonitors = [
  {
    id: 'brand-setup',
    icon: Zap,
    title: 'Brand Setup',
    tagline: 'AI-Powered Identity',
    color: 'from-sky-400 to-cyan-500',
    borderColor: 'border-sky-400/40',
    glowColor: 'rgba(14,165,233,0.4)',
    videoId: 'ScMzIvxBSi4',
    description:
      'Watch our AI craft compelling brand identities — logos, colour palettes, typography and guidelines generated in real-time.',
    tech: ['Neural Branding', 'Color AI', 'Logo Gen', 'Style Transfer'],
    features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Strategy'],
  },
  {
    id: 'website-creation',
    icon: Globe,
    title: 'Website Creation',
    tagline: 'Generative Web Dev',
    color: 'from-purple-400 to-violet-500',
    borderColor: 'border-purple-400/40',
    glowColor: 'rgba(139,92,246,0.4)',
    videoId: 'B-ytMSuwbf8',
    description:
      'See AI build full, responsive websites from a brief — design, code and deploy in minutes, not months.',
    tech: ['Auto-Layout', 'Code Gen', 'SEO AI', 'Responsive'],
    features: ['Custom Design', 'Responsive Layout', 'SEO Optimized', 'Fast Loading'],
  },
  {
    id: 'content-creation',
    icon: PenTool,
    title: 'Content Creation',
    tagline: 'AI Content Engine',
    color: 'from-emerald-400 to-teal-500',
    borderColor: 'border-emerald-400/40',
    glowColor: 'rgba(52,211,153,0.4)',
    videoId: 'PhhC_N6Bm_s',
    description:
      'Live demo of our AI writing engine producing blog posts, ad copy, social captions and video scripts at scale.',
    tech: ['GPT Copy', 'Visual AI', 'Scheduler', 'Analytics'],
    features: ['Copywriting', 'Blog Posts', 'Social Media', 'Video Scripts'],
  },
  {
    id: 'lead-capture',
    icon: Target,
    title: 'Lead Capture',
    tagline: 'Predictive Pipeline',
    color: 'from-rose-400 to-pink-500',
    borderColor: 'border-rose-400/40',
    glowColor: 'rgba(251,113,133,0.4)',
    videoId: 'sJqaRb0C6wY',
    description:
      'Real-time walkthrough of AI-driven funnels, smart forms and CRM integrations that turn visitors into qualified leads automatically.',
    tech: ['Smart Forms', 'CRM Sync', 'Lead Score', 'Auto-Nurture'],
    features: ['Landing Pages', 'Email Campaigns', 'CRM Integration', 'Analytics'],
  },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CEO, TechFlow Solutions',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    content:
      'CX Leads transformed our brand identity completely. Their attention to detail and strategic approach helped us stand out in a crowded market.',
    rating: 5,
  },
  {
    name: 'James Rodriguez',
    role: 'Founder, GreenLeaf Organics',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    content:
      'Our website redesign exceeded all expectations. The team delivered a stunning site that converts visitors into customers. Sales doubled since launch.',
    rating: 5,
  },
  {
    name: 'Emily Chen',
    role: 'Marketing Director, FinanceHub',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    content:
      'The lead generation system they built for us is incredible. Steady stream of qualified prospects. Best investment we ever made.',
    rating: 5,
  },
];

const stats = [
  { number: '150+', label: 'Clients Served' },
  { number: '98%', label: 'Client Satisfaction' },
  { number: '500K+', label: 'Leads Generated' },
  { number: '5M+', label: 'Revenue Driven' },
];

const whyChooseUs = [
  { icon: TrendingUp, title: 'Proven Results', description: 'Data-driven strategies that deliver measurable growth.' },
  { icon: Users, title: 'Dedicated Team', description: 'Experts committed to your success every step of the way.' },
  { icon: Award, title: 'Industry Expertise', description: 'Years of experience across diverse market segments.' },
  { icon: Brain, title: 'AI-First Approach', description: 'Cutting-edge AI solutions that outpace the competition.' },
];

const portfolioItems = [
  {
    title: 'TechFlow Solutions',
    category: 'Brand Setup',
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800',
    result: '300% brand recognition increase',
  },
  {
    title: 'GreenLeaf Organics',
    category: 'Website Creation',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
    result: '150% conversion boost',
  },
  {
    title: 'FinanceHub Pro',
    category: 'Lead Capture',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
    result: '500+ leads per month',
  },
  {
    title: 'Creative Studio X',
    category: 'Content Creation',
    image: 'https://images.pexels.com/photos/3183154/pexels-photo-3183154.jpeg?auto=compress&cs=tinysrgb&w=800',
    result: '2M+ content reach',
  },
];

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#080c18]/95 backdrop-blur-xl border-b border-sky-400/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center space-x-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#0ea5e9,#8b5cf6)' }}
            >
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-white tracking-tight">
                CX <span className="text-gradient">Leads</span>
              </span>
              <div className="text-[9px] text-sky-400/70 tracking-[0.2em] uppercase">Digital Agency</div>
            </div>
          </a>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200 font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <a href="#contact" className="btn-primary text-sm py-2.5 px-6">
              Get Started <ChevronRight className="w-4 h-4 ml-1 inline" />
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden glass-card mb-4 p-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center py-3 px-2 text-gray-300 hover:text-white border-b border-white/5 last:border-0"
              >
                <ChevronRight className="w-4 h-4 mr-2 text-sky-400" />
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsOpen(false)} className="btn-primary block text-center mt-4 text-sm">
              Get Started
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-[#080c18]">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20"
        style={{ background: 'radial-gradient(circle, #0ea5e9, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-15"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }} />

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* Top badge */}
        <div className="flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-card text-sm text-sky-400 font-medium tracking-wide">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            AI-Powered Digital Agency · Johannesburg, SA
          </span>
        </div>

        {/* Headline */}
        <div className="text-center mb-12">
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight mb-6">
            <span className="text-white">We Build Brands</span>
            <br />
            <span className="text-gradient glow-text">That Convert.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            CX Leads is your end-to-end digital growth partner — combining human creativity with
            AI precision to deliver brand setup, websites, content and leads at scale.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <a href="#services" className="btn-primary group flex items-center text-base px-10 py-4">
              See Our AI in Action
              <Play className="w-5 h-5 ml-2 fill-white" />
            </a>
            <a href="#contact" className="btn-secondary flex items-center text-base px-10 py-4">
              Book a Free Strategy Call
            </a>
          </div>
        </div>

        {/* Team photos — full-width cover */}
        <div className="relative mt-8">
          <div className="flex flex-col md:flex-row gap-4 items-stretch">
            {/* Photo 1 */}
            <div className="relative flex-1 rounded-2xl overflow-hidden group" style={{ minHeight: 400 }}>
              <img
                src="/Image_(5).jpg"
                alt="CX Leads team at the office"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                style={{ minHeight: 400 }}
              />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, #080c18 0%, rgba(8,12,24,0.4) 50%, transparent 100%)' }} />
              {/* Tech overlay badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 glass-card px-3 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                <span className="text-xs text-sky-400 font-medium">CX Leads HQ</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white font-semibold text-lg">The CX Leads Team</p>
                <p className="text-gray-400 text-sm">Building tomorrow's brands, today.</p>
              </div>
            </div>

            {/* Photo 2 */}
            <div className="relative flex-1 rounded-2xl overflow-hidden group" style={{ minHeight: 400 }}>
              <img
                src="/Image_(2).jpg"
                alt="CX Leads team working together"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                style={{ minHeight: 400 }}
              />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, #080c18 0%, rgba(8,12,24,0.4) 50%, transparent 100%)' }} />
              <div className="absolute top-4 left-4 flex items-center gap-2 glass-card px-3 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                <span className="text-xs text-purple-400 font-medium">Information Hub</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white font-semibold text-lg">Strategy & Innovation</p>
                <p className="text-gray-400 text-sm">Where big ideas come to life.</p>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {stats.map((stat, i) => (
              <div key={i} className="glass-card p-4 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-gradient">{stat.number}</div>
                <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Monitor Card ─────────────────────────────────────────────────────────────

function MonitorCard({ service }: { service: typeof serviceMonitors[0] }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`glass-card overflow-hidden group transition-all duration-500 hover:border-opacity-60 ${service.borderColor}`}
      style={{ boxShadow: `0 0 40px ${service.glowColor}15` }}>

      {/* Monitor screen frame */}
      <div className="relative bg-[#060a14] rounded-t-xl overflow-hidden"
        style={{ aspectRatio: '16/9' }}>

        {/* Scanline effect */}
        <div className="absolute inset-0 pointer-events-none z-20 opacity-[0.03]"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)' }} />

        {/* Corner indicators */}
        <div className={`absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 rounded-tl ${service.borderColor}`} />
        <div className={`absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 rounded-tr ${service.borderColor}`} />
        <div className={`absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 rounded-bl ${service.borderColor}`} />
        <div className={`absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 rounded-br ${service.borderColor}`} />

        {!playing ? (
          /* Thumbnail / idle state */
          <div className="absolute inset-0 flex flex-col items-center justify-center"
            style={{ background: `radial-gradient(ellipse at center, ${service.glowColor}18 0%, #060a14 70%)` }}>
            {/* Service icon */}
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              style={{ boxShadow: `0 0 30px ${service.glowColor}50` }}>
              <service.icon className="w-8 h-8 text-white" />
            </div>
            <p className="text-white font-semibold text-lg mb-1">{service.title}</p>
            <p className={`text-xs mb-4 uppercase tracking-widest bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
              {service.tagline}
            </p>
            {/* Tech tags */}
            <div className="flex flex-wrap justify-center gap-2 mb-6 px-6">
              {service.tech.map((t) => (
                <span key={t} className={`text-[10px] px-2 py-0.5 rounded-full border ${service.borderColor} text-gray-300`}>{t}</span>
              ))}
            </div>
            {/* Play button */}
            <button
              onClick={() => setPlaying(true)}
              className={`flex items-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r ${service.color} text-white text-sm font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg`}
              style={{ boxShadow: `0 4px 20px ${service.glowColor}40` }}
            >
              <Play className="w-4 h-4 fill-white" />
              Watch Live AI Demo
            </button>
          </div>
        ) : (
          /* YouTube embed */
          <div className="absolute inset-0">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${service.videoId}?autoplay=1&rel=0&modestbranding=1&showinfo=0`}
              title={`${service.title} AI Demo`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <button
              onClick={() => setPlaying(false)}
              className="absolute top-2 right-2 z-30 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Live indicator */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/70 px-3 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] text-gray-300 uppercase tracking-wider font-medium">Live Demo</span>
        </div>
      </div>

      {/* Monitor stand */}
      <div className="flex justify-center py-2">
        <div className="w-16 h-2 bg-gradient-to-r from-transparent via-gray-600 to-transparent rounded" />
      </div>
      <div className="flex justify-center pb-1">
        <div className="w-24 h-1 bg-gray-700 rounded-full" />
      </div>

      {/* Info below monitor */}
      <div className="p-6 pt-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-white font-bold text-lg">{service.title}</h3>
            <p className={`text-xs bg-gradient-to-r ${service.color} bg-clip-text text-transparent font-medium`}>
              {service.tagline}
            </p>
          </div>
          <a
            href="#contact"
            className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border ${service.borderColor} text-gray-300 hover:text-white transition-colors`}
          >
            Get This <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">{service.description}</p>
        <ul className="space-y-1.5">
          {service.features.map((f) => (
            <li key={f} className="flex items-center text-xs text-gray-300">
              <CheckCircle className="w-3.5 h-3.5 text-sky-400 mr-2 flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────

function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-[#080c18] relative overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: 'linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sky-400 text-xs font-semibold uppercase tracking-widest mb-6">
            <Monitor className="w-4 h-4" />
            Live AI Service Demos
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4">
            Watch Our AI <span className="text-gradient">In Action</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Each monitor below streams a real demo of the AI tools we use daily in our office —
            click play on any screen to see the technology that drives your growth.
          </p>
        </div>

        {/* Office desk visual + monitors */}
        <div className="grid md:grid-cols-2 gap-8">
          {serviceMonitors.map((service) => (
            <MonitorCard key={service.id} service={service} />
          ))}
        </div>

        {/* CTA strip */}
        <div className="mt-16 glass-card p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ borderColor: 'rgba(14,165,233,0.2)', boxShadow: '0 0 60px rgba(14,165,233,0.05)' }}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="w-5 h-5 text-sky-400" />
              <span className="text-sky-400 text-sm font-semibold uppercase tracking-wider">Ready to deploy?</span>
            </div>
            <h3 className="text-2xl font-bold text-white">Let's build your AI-powered growth engine.</h3>
            <p className="text-gray-400 text-sm mt-1">Strategy call · no commitment · 100% tailored</p>
          </div>
          <a href="#contact" className="btn-primary whitespace-nowrap flex items-center gap-2 text-base px-10 py-4">
            Book Free Consultation
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Team Section ─────────────────────────────────────────────────────────────

function TeamSection() {
  return (
    <section id="why-us" className="py-24 bg-[#060a14] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[150px] opacity-10"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section label */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sky-400 text-xs font-semibold uppercase tracking-widest mb-6">
            <Users className="w-4 h-4" />
            Meet The Team
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            The Minds Behind <span className="text-gradient">CX Leads</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A passionate team of strategists, designers and developers working from our Innovation Hub —
            combining human creativity with AI to transform how brands grow.
          </p>
        </div>

        {/* Team photos — large format */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div className="relative rounded-3xl overflow-hidden group" style={{ minHeight: 520 }}>
            <img
              src="/Image_(2).jpg"
              alt="CX Leads team smiling"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0"
              style={{ background: 'linear-gradient(135deg, rgba(8,12,24,0.6) 0%, transparent 60%, rgba(8,12,24,0.8) 100%)' }} />
            {/* Floating stat */}
            <div className="absolute top-6 right-6 glass-card px-4 py-3 rounded-2xl text-center">
              <div className="text-2xl font-bold text-gradient">4</div>
              <div className="text-xs text-gray-400">Core Members</div>
            </div>
            {/* Office tag */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="glass-card p-4 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                  <span className="text-sky-400 text-xs font-semibold uppercase tracking-wider">Live from HQ</span>
                </div>
                <p className="text-white font-semibold">Our team thrives on collaboration</p>
                <p className="text-gray-400 text-xs mt-0.5">Every project is a team effort — from strategy to delivery</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {/* Photo 2 — top half */}
            <div className="relative rounded-3xl overflow-hidden group flex-1">
              <img
                src="/Image_(5).jpg"
                alt="CX Leads team at workstations"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                style={{ minHeight: 280 }}
              />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(8,12,24,0.85) 0%, transparent 60%)' }} />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-1">
                  <BarChart3 className="w-4 h-4 text-purple-400" />
                  <span className="text-purple-400 text-xs font-semibold uppercase tracking-wider">Information Hub</span>
                </div>
                <p className="text-white font-semibold text-lg">Where strategies are built</p>
                <p className="text-gray-400 text-sm">Our office is our lab — ideas become campaigns in real time.</p>
              </div>
            </div>

            {/* Why choose us grid */}
            <div className="grid grid-cols-2 gap-4">
              {whyChooseUs.map((item, i) => (
                <div key={i} className="glass-card p-5 group hover:border-sky-400/30 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400/20 to-purple-500/20 flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5 text-sky-400" />
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Portfolio ────────────────────────────────────────────────────────────────

function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Brand Setup', 'Website Creation', 'Content Creation', 'Lead Capture'];
  const filtered = activeFilter === 'All' ? portfolioItems : portfolioItems.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 bg-[#080c18] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sky-400 text-xs font-semibold uppercase tracking-widest mb-6">
            <Award className="w-4 h-4" />
            Portfolio
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Results That <span className="text-gradient">Speak</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Real projects. Real outcomes. Delivered by the CX Leads team.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === f ? 'bg-gradient-to-r from-sky-400 to-purple-500 text-white' : 'glass-card text-gray-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((item, i) => (
            <div key={i} className="glass-card overflow-hidden group cursor-pointer glow-box">
              <div className="relative h-60 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #080c18 0%, transparent 60%)' }} />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full glass-card text-xs text-sky-400 font-medium">{item.category}</span>
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="text-white font-bold text-lg">{item.title}</h3>
                  <p className="text-sky-400 text-sm font-medium mt-0.5">{item.result}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-sky-400 group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

function TestimonialsSection() {
  return (
    <section className="py-24 bg-[#060a14] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sky-400 text-xs font-semibold uppercase tracking-widest mb-6">
            <Star className="w-4 h-4 fill-sky-400" />
            Client Stories
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            What Our Clients <span className="text-gradient">Say</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card p-8 hover:border-sky-400/30 transition-all duration-300">
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed text-sm">"{t.content}"</p>
              <div className="flex items-center gap-3">
                <img src={t.image} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', service: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', company: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-[#080c18] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full blur-[120px] opacity-10 -translate-y-1/2"
        style={{ background: 'radial-gradient(circle, #0ea5e9, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sky-400 text-xs font-semibold uppercase tracking-widest mb-6">
              <Mail className="w-4 h-4" />
              Get In Touch
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
              Ready to <span className="text-gradient">Transform</span><br />Your Business?
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Tell us about your project and we'll craft a customised AI strategy to hit your goals.
              Response within 24 hours, guaranteed.
            </p>
            <div className="space-y-5">
              {[
                { icon: Mail, label: 'Email', value: 'hello@cxleads.com' },
                { icon: Phone, label: 'Phone', value: '+27 (0) 11 123 4567' },
                { icon: MapPin, label: 'Location', value: 'Johannesburg, South Africa' },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-400/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <c.icon className="w-5 h-5 text-sky-400" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider">{c.label}</p>
                    <p className="text-white font-medium">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sky-400 to-purple-500 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                <p className="text-gray-400">We'll be in touch within 24 hours with a tailored strategy.</p>
                <button onClick={() => setIsSubmitted(false)} className="btn-secondary mt-8 text-sm py-2.5 px-6">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Full Name</label>
                    <input
                      type="text" required value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-sky-400 focus:outline-none transition-colors text-sm"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Email</label>
                    <input
                      type="email" required value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-sky-400 focus:outline-none transition-colors text-sm"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Company</label>
                  <input
                    type="text" value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-sky-400 focus:outline-none transition-colors text-sm"
                    placeholder="Your company"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Service Needed</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0f1629] border border-white/10 text-white focus:border-sky-400 focus:outline-none transition-colors text-sm"
                  >
                    <option value="">Select a service...</option>
                    <option value="brand">Brand Setup</option>
                    <option value="website">Website Creation</option>
                    <option value="content">Content Creation</option>
                    <option value="leads">Lead Capture</option>
                    <option value="all">Full Package</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Message</label>
                  <textarea
                    required rows={4} value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-sky-400 focus:outline-none transition-colors resize-none text-sm"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit" disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 py-4"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>Send Message <Send className="w-4 h-4" /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-[#060a14] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg,#0ea5e9,#8b5cf6)' }}>
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">CX <span className="text-gradient">Leads</span></span>
                <div className="text-[9px] text-sky-400/60 tracking-[0.2em] uppercase">Digital Agency</div>
              </div>
            </div>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed max-w-sm">
              AI-powered brand setup, website creation, content and lead capture — built by a passionate team from Johannesburg.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-gray-400 hover:text-sky-400 hover:border-sky-400/40 transition-all duration-200">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Services</h4>
            <ul className="space-y-3 text-sm">
              {['Brand Setup', 'Website Creation', 'Content Creation', 'Lead Capture'].map((s) => (
                <li key={s}><a href="#services" className="text-gray-400 hover:text-sky-400 transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Company</h4>
            <ul className="space-y-3 text-sm">
              {[['About Us', '#why-us'], ['Portfolio', '#portfolio'], ['Contact', '#contact'], ['Privacy Policy', '#']].map(([l, h]) => (
                <li key={l}><a href={h} className="text-gray-400 hover:text-sky-400 transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">&copy; {new Date().getFullYear()} CX Leads. All rights reserved. Johannesburg, South Africa.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-gray-400 hover:text-sky-400 transition-colors">
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <TeamSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
