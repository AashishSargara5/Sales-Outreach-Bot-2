import React, { useState, useEffect, useRef } from "react";
import clinicPhoto from "@assets/galaxy-dental-clinic-udaipur-rajasthan-qvsnxiqm52-A3QO9eojrWHl_1775712670442.jpg";
import {
  Phone, MessageCircle, MapPin, Clock, Menu, X, ChevronDown, ChevronUp, Star,
  CheckCircle, ArrowRight, Calendar, Users, Award, ShieldCheck, ChevronLeft, ChevronRight,
  Stethoscope, Smile, Heart, Droplet, Baby, AlertTriangle
} from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";

// --- CONSTANTS & DATA ---
const CLINIC_DATA = {
  name: "Galaxy Dental Clinic and Implant Centre",
  doctor: "Dr. Swapnil Tamrakar, BDS, MDS",
  address: "217, Vikas Hospital Link Road, Sector 3, Hiran Magri, Udaipur, Rajasthan 313002",
  phone: "+919425007086",
  displayPhone: "+91 9425007086",
  email: "contact@galaxydentaludaipur.com",
  waText: "Hi, I want to book an appointment at Galaxy Dental Clinic. Please confirm my slot.",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3628.756209594513!2d73.72393647608226!3d24.57623995837651!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3967e518fb37c391%3A0x8fd3268316f4a6bb!2sGalaxy%20Dental%20Clinic%20and%20Implant%20Centre!5e0!3m2!1sen!2sin!4v1709000000000!5m2!1sen!2sin",
  mapUrl: "https://www.google.com/maps/place/Galaxy+Dental+Clinic+and+Implant+Centre,+217,+vikas+hospital+link+road,+Sector+3,+Hiran+Magri,+Udaipur,+Rajasthan+313002/@24.5762351,73.7265114,15z/data=!4m6!3m5!1s0x3967e518fb37c391:0x8fd3268316f4a6bb!8m2!3d24.5762351!4d73.7265114!16s%2Fg%2F11m2nf8f6g"
};

const WA_URL = `https://wa.me/${CLINIC_DATA.phone.replace('+', '')}?text=${encodeURIComponent(CLINIC_DATA.waText)}`;

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&q=80",
  doctor: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80",
  clinic: clinicPhoto,
  teeth: "https://images.unsplash.com/photo-1588776814546-1ffbb0db1e8b?w=600&q=80",
  implant: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&q=80",
};

// --- UTILS ---
const smoothScroll = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

// --- COMPONENTS ---

const CountUp = ({ end, duration = 2, suffix = "" }: { end: number, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const BeforeAfterSlider = () => {
  const [position, setPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState('Whitening');

  const handleDrag = (e: any) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  };

  const imagesByTab: Record<string, string> = {
    'Whitening': IMAGES.teeth,
    'Implant': IMAGES.implant,
    'Braces': IMAGES.hero
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-8">
      <div className="flex justify-center gap-2 mb-6">
        {['Whitening', 'Implant', 'Braces'].map(t => (
          <button 
            key={t}
            onClick={() => { setTab(t); setPosition(50); }}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${tab === t ? 'bg-[#00B4A6] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div 
        ref={sliderRef}
        className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl cursor-ew-resize select-none touch-none shadow-xl border-4 border-white"
        onMouseMove={(e) => e.buttons === 1 && handleDrag(e)}
        onTouchMove={handleDrag}
        onMouseDown={handleDrag}
      >
        <div className="absolute inset-0 bg-gray-200">
          <img src={imagesByTab[tab]} alt="After" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 flex items-center justify-end p-6">
            <span className="bg-white/80 backdrop-blur text-[#0D3B6E] font-bold px-3 py-1 rounded-full shadow">After</span>
          </div>
        </div>
        
        <div 
          className="absolute inset-y-0 left-0 overflow-hidden bg-gray-300"
          style={{ width: `${position}%` }}
        >
          <img src={imagesByTab[tab]} alt="Before" className="w-full h-full object-cover grayscale brightness-75" style={{ width: `${(100 / position) * 100}%`, maxWidth: 'none' }} loading="lazy" />
          <div className="absolute inset-0 flex items-center justify-start p-6">
            <span className="bg-white/80 backdrop-blur text-[#0D3B6E] font-bold px-3 py-1 rounded-full shadow">Before</span>
          </div>
        </div>
        
        <div 
          className="absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] flex items-center justify-center pointer-events-none"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        >
          <div className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center text-[#1E6FBB]">
            <ChevronLeft className="w-4 h-4 -mr-1" />
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>
      <div className="text-center mt-8">
        <p className="text-[#EF4444] font-bold mb-3 flex items-center justify-center gap-2">🎁 Book your free smile consult</p>
        <button onClick={() => smoothScroll('booking')} className="bg-[#00B4A6] hover:bg-[#009E92] text-white px-8 py-4 rounded-full font-bold transition-all shadow-md">
          Book Free Consultation →
        </button>
      </div>
    </div>
  );
};

// --- TABS ---

const HomeTab = ({ setTab }: { setTab: (tab: string) => void }) => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [bookingForm, setBookingForm] = useState({
    name: "", phone: "", treatment: "Root Canal", date: "", time: "9–11am"
  });
  const [toastMsg, setToastMsg] = useState("");

  const services = [
    { prob: "Tooth Pain", sol: "Root Canal Treatment", desc: "Painless removal of infection, saving your natural tooth.", icon: AlertTriangle },
    { prob: "Missing Teeth", sol: "Dental Implants", desc: "Permanent, natural-looking replacements for missing teeth.", icon: Smile },
    { prob: "Crooked Teeth", sol: "Braces & Aligners", desc: "Straighten your smile with modern orthodontic solutions.", icon: ShieldCheck },
    { prob: "Yellow Teeth", sol: "Teeth Whitening", desc: "Professional brightening for a radiant, confident smile.", icon: Star },
    { prob: "Bleeding Gums", sol: "Gum Treatment", desc: "Expert periodontics to restore complete oral health.", icon: Droplet },
    { prob: "Kids' First Visit", sol: "Pediatric Dentistry", desc: "Gentle, fear-free care for your child's developing teeth.", icon: Baby },
  ];

  const testimonials = [
    { name: "Priya Meena", treat: "Root Canal", text: "Painless. No swelling. Highly recommended!" },
    { name: "Arjun Singh", treat: "Implant", text: "Feels like my real tooth. Professional clinic." },
    { name: "Sunita Joshi", treat: "Whitening", text: "4 shades whiter in one session. Amazing!" },
    { name: "Rahul Kumawat", treat: "Braces", text: "Unbelievable difference. Very affordable." },
    { name: "Kavita Sharma", treat: "Pediatric", text: "My daughter no longer fears the dentist!" },
  ];

  const faqs = [
    { q: "Is RCT painful?", a: "No, rotary technique + anesthesia = painless." },
    { q: "Cost?", a: "Free first consult, contact for exact pricing." },
    { q: "Same-day appointment?", a: "Yes, WhatsApp/call to check slots." },
    { q: "Are implants permanent?", a: "Yes, last a lifetime with care." },
    { q: "Is clinic hygienic?", a: "Hospital-grade autoclave sterilization." },
    { q: "Do you treat kids?", a: "Yes, gentle fear-free pediatric care." },
    { q: "Payment methods?", a: "Cash, UPI, cards, EMI on implants." },
    { q: "Whitening duration?", a: "6–12 months with proper care." },
    { q: "Need referral?", a: "No, book directly via call/WhatsApp/form." },
    { q: "Location?", a: "Hiran Magri Sector 3, near Vikas Hospital Link Road. Call for directions." },
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.phone || !bookingForm.date) return;
    const msg = `Hi! Name: ${bookingForm.name} Phone: ${bookingForm.phone} Treatment: ${bookingForm.treatment} Date: ${bookingForm.date} Time: ${bookingForm.time}`;
    setToastMsg("Redirecting to WhatsApp ✅");
    setTimeout(() => {
      window.open(`https://wa.me/${CLINIC_DATA.phone.replace('+', '')}?text=${encodeURIComponent(msg)}`, '_blank');
      setToastMsg("");
    }, 1500);
  };

  return (
    <div className="w-full">
      {/* Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 bg-[#22C55E] text-white px-6 py-3 rounded-full shadow-lg font-bold z-[100]"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img src={IMAGES.hero} alt="Clinic" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D3B6E] via-[#0D3B6E]/90 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 py-12 md:py-24 flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 text-white space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-red-500/20 text-red-100 px-4 py-2 rounded-full border border-red-500/50 text-sm font-semibold">
              <span className="animate-pulse w-2 h-2 rounded-full bg-red-500"></span>
              Limited Slots Today — Book Before They're Gone
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Stop Suffering from Tooth Pain.<br/>
              <span className="text-[#00B4A6]">Get Relief in Udaipur Today.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
              Dr. Swapnil Tamrakar (BDS, MDS) — painless treatment, same-day appointments at Hiran Magri, Udaipur.
            </p>
            
            <div className="flex flex-wrap gap-4 text-sm font-medium text-[#0D3B6E]">
              <span className="bg-white px-4 py-2 rounded-full flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500 fill-yellow-500"/> 4.7 Rating</span>
              <span className="bg-white px-4 py-2 rounded-full flex items-center gap-1"><Users className="w-4 h-4"/> 50+ Patients</span>
              <span className="bg-white px-4 py-2 rounded-full flex items-center gap-1"><Award className="w-4 h-4"/> 10+ Years</span>
              <span className="bg-white px-4 py-2 rounded-full flex items-center gap-1"><Heart className="w-4 h-4 text-red-500 fill-red-500"/> Pain-Free</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href={`tel:${CLINIC_DATA.phone}`} aria-label="Call clinic" className="bg-[#00B4A6] hover:bg-[#009E92] text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg">
                <Phone className="w-5 h-5"/> Call Now
              </a>
              <a href={WA_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp us" className="bg-[#25D366] hover:bg-[#20BA5A] text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg">
                <MessageCircle className="w-5 h-5"/> WhatsApp
              </a>
              <button onClick={() => smoothScroll('booking')} aria-label="Book appointment" className="border-2 border-white hover:bg-white hover:text-[#0D3B6E] text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-all">
                <Calendar className="w-5 h-5"/> Book Form
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full md:w-1/3 flex justify-center md:justify-end"
          >
            <div className="relative">
              <img src={IMAGES.doctor} alt="Dr. Swapnil Tamrakar" className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-white shadow-2xl object-cover object-top" loading="lazy" />
              <div className="absolute bottom-4 right-4 bg-white text-[#0D3B6E] px-4 py-2 rounded-full shadow-lg font-bold flex items-center gap-2 text-sm border-2 border-green-500">
                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
                Available Today
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BANNER */}
      <div className="bg-gradient-to-r from-[#00B4A6] to-[#1E6FBB] text-white py-3 overflow-hidden whitespace-nowrap">
        <div className="animate-[marquee_20s_linear_infinite] md:animate-none flex md:justify-center gap-8 md:gap-12 text-sm font-semibold px-4">
          <span className="flex items-center gap-2"><Award className="w-4 h-4"/> 🎁 Free Consultation for First-Time Patients</span>
          <span className="flex items-center gap-2"><AlertTriangle className="w-4 h-4"/> ⚡ Same-Day Emergency Appointments Available</span>
          <span className="flex items-center gap-2"><MapPin className="w-4 h-4"/> 📍 Serving Udaipur — Hiran Magri, Sector 3</span>
        </div>
      </div>

      {/* SERVICES */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0D3B6E]">What's Bothering You?</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Expert solutions for every dental problem.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all border border-gray-100"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-[#1E6FBB] mb-6">
                  <svc.icon className="w-7 h-7" />
                </div>
                <div className="text-sm font-bold text-[#EF4444] mb-2 uppercase tracking-wider">{svc.prob}</div>
                <h3 className="text-xl font-bold text-[#0D3B6E] mb-3">{svc.sol}</h3>
                <p className="text-gray-600 mb-6">{svc.desc}</p>
                <button 
                  aria-label={`Book ${svc.sol}`}
                  onClick={() => {
                    setBookingForm(prev => ({ ...prev, treatment: svc.sol }));
                    smoothScroll('booking');
                  }}
                  className="text-[#00B4A6] font-semibold flex items-center gap-2 hover:gap-3 transition-all"
                >
                  Book Now <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0D3B6E]">Real Patients. Real Results.</h2>
            <div className="mt-4 flex items-center justify-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current"/>)}
              </div>
              <span className="font-bold text-gray-800">4.7/5</span>
              <span className="text-gray-500 text-sm">| Based on 50+ Google Reviews</span>
            </div>
          </div>
          
          <div className="flex overflow-x-auto pb-8 -mx-4 px-4 snap-x snap-mandatory gap-6 md:grid md:grid-cols-3 lg:grid-cols-5 md:overflow-visible md:px-0 md:pb-0 scrollbar-hide">
            {testimonials.map((t, i) => (
              <div key={i} className="min-w-[280px] snap-center bg-[#F9FAFB] p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-[#00B4A6] text-4xl font-serif mb-4 leading-none">"</div>
                <p className="text-gray-700 mb-6 min-h-[80px] italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1E6FBB] text-white flex items-center justify-center font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-[#0D3B6E] text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.treat}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-[#0D3B6E] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8">Why Udaipur Trusts Galaxy Dental</h2>
              <div className="space-y-4">
                {["10+ Years Experience", "MDS Specialist", "Zero-Pain Protocol", "Hospital-Grade Hygiene", "No Hidden Charges", "Same-Day Emergency", "50+ Patients"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-[#00B4A6] shrink-0" />
                    <span className="font-medium text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              {[
                { n: 10, s: "+", l: "Years Experience" },
                { n: 50, s: "+", l: "Happy Patients" },
                { n: 4.7, s: "", l: "Star Rating" },
                { n: 100, s: "%", l: "Painless" }
              ].map((stat, i) => (
                <div key={i} className="bg-white/10 p-8 rounded-2xl text-center backdrop-blur-sm border border-white/20">
                  <div className="font-serif text-4xl md:text-5xl font-bold text-[#00B4A6] mb-2">
                    <CountUp end={stat.n} suffix={stat.s} />
                  </div>
                  <div className="text-gray-300 text-sm uppercase tracking-wider">{stat.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DOCTOR PROFILE */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img src={IMAGES.doctor} alt="Doctor" className="rounded-2xl shadow-xl w-full max-w-md mx-auto object-cover aspect-[4/5]" loading="lazy" />
              <div className="absolute top-8 -right-4 md:-right-8 bg-[#00B4A6] text-white px-6 py-3 rounded-2xl shadow-lg font-bold transform rotate-3">
                MDS Specialist
              </div>
            </div>
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0D3B6E] mb-2">Meet Dr. Swapnil Tamrakar</h2>
              <div className="text-[#1E6FBB] font-semibold text-lg mb-6">BDS, MDS — Endodontics Specialist</div>
              
              <div className="space-y-4 text-gray-600 mb-8">
                <p>With over 10+ years of clinical experience in Udaipur, Dr. Tamrakar is a recognized Endodontics specialist and root canal expert at Galaxy Dental Clinic, Hiran Magri.</p>
                <p>His approach blends compassionate care with advanced rotary technology, digital X-rays, and strict sterilization protocols to ensure every patient receives precise, painless treatment.</p>
              </div>
              
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="bg-[#F9FAFB] text-[#0D3B6E] px-4 py-2 rounded-full text-sm font-bold border border-gray-200">🎓 BDS</span>
                <span className="bg-[#F9FAFB] text-[#0D3B6E] px-4 py-2 rounded-full text-sm font-bold border border-gray-200">🏅 MDS Endodontics</span>
                <span className="bg-[#F9FAFB] text-[#0D3B6E] px-4 py-2 rounded-full text-sm font-bold border border-gray-200">⭐ 4.7 Rating</span>
                <span className="bg-[#F9FAFB] text-[#0D3B6E] px-4 py-2 rounded-full text-sm font-bold border border-gray-200">📅 10+ Years</span>
              </div>
              
              <button aria-label="Go to doctor profile page" onClick={() => setTab('doctor')} className="bg-transparent border-2 border-[#1E6FBB] text-[#1E6FBB] hover:bg-[#1E6FBB] hover:text-white px-8 py-4 rounded-full font-semibold transition-all">
                Meet Dr. Tamrakar →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE AFTER */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0D3B6E]">See the Transformation</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Real results from our Udaipur clinic.</p>
          </div>
          <BeforeAfterSlider />
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#0D3B6E]">Book Your Appointment — 3 Easy Ways</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Call Card */}
            <div className="bg-[#F9FAFB] p-8 rounded-2xl shadow-sm flex flex-col items-center text-center border border-gray-100">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-[#1E6FBB] mb-6">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#0D3B6E] mb-4">Call Us</h3>
              <p className="text-gray-500 mb-6 flex-1">Available Mon–Sat, 9am–8pm</p>
              <a href={`tel:${CLINIC_DATA.phone}`} aria-label="Call clinic" className="w-full border-2 border-[#1E6FBB] text-[#1E6FBB] hover:bg-[#1E6FBB] hover:text-white font-bold py-3 rounded-full transition-all">
                {CLINIC_DATA.displayPhone}
              </a>
            </div>
            
            {/* WA Card */}
            <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center text-center border-2 border-[#25D366] transform md:-translate-y-4 relative">
              <div className="absolute -top-4 bg-yellow-400 text-yellow-900 font-bold text-xs px-4 py-1 rounded-full uppercase tracking-wider">
                ⚡ Fastest Response
              </div>
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-[#25D366] mb-6 mt-2">
                <MessageCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#0D3B6E] mb-4">WhatsApp Us</h3>
              <p className="text-gray-500 mb-6 flex-1">Average reply: under 5 minutes</p>
              <a href={WA_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp us" className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold py-4 rounded-full transition-all shadow-md">
                WhatsApp Now
              </a>
            </div>
            
            {/* Form Card */}
            <div className="bg-[#F9FAFB] p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
              <h3 className="text-xl font-bold text-[#0D3B6E] mb-6 text-center">Book Online</h3>
              <form onSubmit={handleBooking} className="flex flex-col gap-4 flex-1">
                <input required type="text" placeholder="Full Name" aria-label="Full Name" value={bookingForm.name} onChange={e=>setBookingForm({...bookingForm, name:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4A6] focus:ring-2 focus:ring-[#00B4A6]/20 outline-none" />
                <input required type="tel" pattern="[0-9]{10}" placeholder="Phone (10-digit)" aria-label="Phone" value={bookingForm.phone} onChange={e=>setBookingForm({...bookingForm, phone:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4A6] focus:ring-2 focus:ring-[#00B4A6]/20 outline-none" />
                <select aria-label="Treatment" value={bookingForm.treatment} onChange={e=>setBookingForm({...bookingForm, treatment:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4A6] focus:ring-2 focus:ring-[#00B4A6]/20 outline-none bg-white">
                  <option>Root Canal</option>
                  <option>Dental Implant</option>
                  <option>Whitening</option>
                  <option>Braces</option>
                  <option>Cleaning</option>
                  <option>Gum Treatment</option>
                  <option>Kids Dentistry</option>
                  <option>Other</option>
                </select>
                <div className="flex gap-2">
                  <input required aria-label="Date" type="date" min={new Date().toISOString().split('T')[0]} value={bookingForm.date} onChange={e=>setBookingForm({...bookingForm, date:e.target.value})} className="w-1/2 px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4A6] outline-none" />
                  <select aria-label="Time" value={bookingForm.time} onChange={e=>setBookingForm({...bookingForm, time:e.target.value})} className="w-1/2 px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4A6] outline-none bg-white">
                    <option>9–11am</option>
                    <option>11am–1pm</option>
                    <option>2–4pm</option>
                    <option>4–6pm</option>
                    <option>6–8pm</option>
                  </select>
                </div>
                <button type="submit" aria-label="Submit booking form" className="w-full mt-auto bg-[#00B4A6] hover:bg-[#009E92] text-white font-bold py-3 rounded-xl transition-all shadow-md">
                  Request Slot
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* MAP & CONTACT */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-lg h-[280px]">
                <img src={IMAGES.clinic} alt="Galaxy Dental Clinic exterior, Hiran Magri Udaipur" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg h-[200px]">
                <iframe src={CLINIC_DATA.mapEmbed} width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Google Map"></iframe>
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="font-serif text-3xl font-bold text-[#0D3B6E]">Find Us in Udaipur</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-[#00B4A6] shrink-0" />
                  <p className="text-gray-700 text-lg">{CLINIC_DATA.address}</p>
                </div>
                <div className="flex gap-4">
                  <Clock className="w-6 h-6 text-[#00B4A6] shrink-0" />
                  <div>
                    <p className="text-gray-700 font-bold">Mon–Sat: 9:00 AM – 8:00 PM</p>
                    <p className="text-red-500 text-sm">Sun: Emergency only</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-[#00B4A6] shrink-0" />
                  <a href={`tel:${CLINIC_DATA.phone}`} className="text-[#1E6FBB] font-bold text-lg hover:underline">{CLINIC_DATA.displayPhone}</a>
                </div>
                <div className="flex gap-4">
                  <MessageCircle className="w-6 h-6 text-[#00B4A6] shrink-0" />
                  <a href={WA_URL} target="_blank" rel="noreferrer" className="text-[#25D366] font-bold text-lg hover:underline">WhatsApp Us</a>
                </div>
              </div>
              <a href={CLINIC_DATA.mapUrl} target="_blank" rel="noreferrer" aria-label="Get Directions" className="inline-flex items-center gap-2 bg-white border border-gray-200 px-6 py-3 rounded-full text-[#0D3B6E] font-bold hover:bg-gray-50 transition-colors shadow-sm">
                <MapPin className="w-5 h-5"/> Get Directions →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#0D3B6E]">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-[#F9FAFB] rounded-xl border border-gray-100 overflow-hidden">
                <button 
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                  aria-expanded={faqOpen === i}
                >
                  <span className="font-bold text-[#0D3B6E] pr-4">{faq.q}</span>
                  {faqOpen === i ? <ChevronUp className="w-5 h-5 text-[#00B4A6] shrink-0"/> : <ChevronDown className="w-5 h-5 text-gray-400 shrink-0"/>}
                </button>
                <AnimatePresence>
                  {faqOpen === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6 text-gray-600"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-gradient-to-r from-[#0D3B6E] to-[#1E6FBB] text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">Don't Wait Until the Pain Gets Worse.</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">Limited appointments today at Galaxy Dental, Udaipur. Free consult for first-timers.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href={`tel:${CLINIC_DATA.phone}`} aria-label="Call clinic" className="bg-white text-[#0D3B6E] px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-100 transition-all shadow-lg">
              <Phone className="w-5 h-5"/> Call Now
            </a>
            <a href={WA_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp us" className="bg-[#25D366] text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#20BA5A] transition-all shadow-lg">
              <MessageCircle className="w-5 h-5"/> WhatsApp
            </a>
            <button onClick={() => smoothScroll('booking')} aria-label="Book appointment" className="border-2 border-white hover:bg-white hover:text-[#0D3B6E] text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all">
              <Calendar className="w-5 h-5"/> Book Form
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const ServicesTab = ({ setTab }: { setTab: (tab: string) => void }) => {
  const expandedServices = [
    { 
      name: "Root Canal Treatment", 
      desc: "A highly effective, painless procedure to save a severely infected or decayed tooth. Using advanced rotary endodontics, we remove the infection, clean the root canals, and seal them to prevent future issues.",
      benefits: ["Zero-pain procedure with modern anesthesia", "Saves your natural tooth structure", "Prevents extraction and further infection"],
      who: "Patients experiencing severe toothache, prolonged sensitivity to hot/cold, or swelling around the gums.",
      icon: AlertTriangle 
    },
    { 
      name: "Dental Implants", 
      desc: "The gold standard for replacing missing teeth. A biocompatible titanium post acts as an artificial root, capped with a lifelike ceramic crown that functions exactly like a natural tooth.",
      benefits: ["Permanent, lifetime solution with care", "Prevents jaw bone loss", "Restores full chewing ability and speech"],
      who: "Anyone with one or more missing teeth looking for a durable, non-removable replacement.",
      icon: Smile 
    },
    { 
      name: "Braces & Clear Aligners", 
      desc: "Comprehensive orthodontic care to correct misaligned, crooked, or crowded teeth. We offer traditional metal braces, ceramic braces, and modern, near-invisible clear aligners.",
      benefits: ["Improves bite and overall facial aesthetics", "Easier to clean and maintain straight teeth", "Boosts self-confidence"],
      who: "Teenagers or adults with overbites, underbites, gaps, or crowded teeth.",
      icon: ShieldCheck 
    },
    { 
      name: "Teeth Whitening", 
      desc: "Professional in-office whitening that lifts deep stains and brightens your smile by multiple shades in just one session. Safe, fast, and far more effective than over-the-counter products.",
      benefits: ["Immediate, noticeable results in 1 hour", "Safe on enamel under professional supervision", "Customized to your desired shade"],
      who: "Individuals with stained or yellowing teeth from tea, coffee, tobacco, or aging.",
      icon: Star 
    },
    { 
      name: "Gum Treatment (Periodontics)", 
      desc: "Specialized care for gum disease, ranging from deep scaling and root planing to advanced surgical interventions. Healthy gums are the foundation of a healthy smile.",
      benefits: ["Stops gum bleeding and bad breath", "Prevents tooth mobility and loss", "Improves overall systemic health"],
      who: "Patients noticing red, swollen, or bleeding gums, receding gum lines, or chronic bad breath.",
      icon: Droplet 
    },
    { 
      name: "Pediatric Dentistry", 
      desc: "Gentle, compassionate dental care tailored specifically for infants, children, and teens. We focus on preventive care and creating a positive, fear-free environment for kids.",
      benefits: ["Builds good oral habits early", "Prevents early childhood caries (cavities)", "Painless, child-friendly techniques"],
      who: "Children from their first tooth eruption needing regular checkups, sealants, or cavity fillings.",
      icon: Baby 
    }
  ];

  return (
    <div className="w-full pt-20">
      {/* Hero */}
      <div className="bg-[#0D3B6E] text-white py-20 text-center">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Our Dental Services</h1>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto px-4">Comprehensive, world-class dental care in Udaipur. From routine checkups to complex surgeries.</p>
      </div>

      {/* Expanded Services Grid */}
      <div className="py-20 bg-[#F9FAFB]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="space-y-12">
            {expandedServices.map((svc, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100 flex flex-col md:flex-row gap-8 items-start">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-[#1E6FBB] shrink-0">
                  <svc.icon className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#0D3B6E] mb-4">{svc.name}</h2>
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">{svc.desc}</p>
                  
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="font-bold text-[#1A1A2E] mb-3 flex items-center gap-2"><CheckCircle className="w-5 h-5 text-[#00B4A6]"/> Key Benefits</h4>
                      <ul className="space-y-2">
                        {svc.benefits.map((b, j) => (
                          <li key={j} className="text-gray-600 text-sm flex items-start gap-2">
                            <span className="text-[#00B4A6] mt-0.5">•</span> {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1A1A2E] mb-3 flex items-center gap-2"><Users className="w-5 h-5 text-[#00B4A6]"/> Who Needs This?</h4>
                      <p className="text-gray-600 text-sm">{svc.who}</p>
                    </div>
                  </div>
                  
                  <button onClick={() => setTab('contact')} aria-label={`Book ${svc.name}`} className="bg-[#00B4A6] hover:bg-[#009E92] text-white px-8 py-3 rounded-full font-bold transition-all shadow-md inline-flex items-center gap-2">
                    Book Consultation <ArrowRight className="w-4 h-4"/>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SEO Copy Block */}
      <div className="py-20 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl text-gray-600 prose prose-blue">
          <h2 className="text-[#0D3B6E] font-serif text-3xl font-bold mb-6">Expert Dental Clinic in Udaipur</h2>
          <p>
            When searching for the <strong>best dentist in Udaipur</strong>, patients consistently choose Galaxy Dental Clinic and Implant Centre for our commitment to painless, high-quality care. Located conveniently in Hiran Magri, we offer a full spectrum of treatments.
          </p>
          <p>
            Whether you require an emergency <strong>root canal in Udaipur</strong>, are looking to restore your smile with durable <strong>dental implants in Udaipur</strong>, or simply need routine preventive care, Dr. Swapnil Tamrakar and his team utilize state-of-the-art technology to ensure your comfort. Our hospital-grade sterilization and patient-first approach make us the premier choice for <strong>painless dental treatment in Hiran Magri, Udaipur</strong>.
          </p>
        </div>
      </div>

      {/* Emergency Banner */}
      <div className="bg-[#EF4444] text-white py-12 text-center">
        <div className="container mx-auto px-4">
          <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-90" />
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Experiencing a Dental Emergency?</h2>
          <p className="mb-8 text-red-100 max-w-xl mx-auto">Severe pain, knocked-out tooth, or bleeding? We offer same-day emergency appointments to get you out of pain immediately.</p>
          <a href={`tel:${CLINIC_DATA.phone}`} aria-label="Call for Emergency" className="bg-white text-[#EF4444] px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-100 transition-all shadow-lg mx-auto w-fit">
            <Phone className="w-5 h-5"/> Call for Emergency
          </a>
        </div>
      </div>
    </div>
  );
};

const DoctorTab = ({ setTab }: { setTab: (tab: string) => void }) => {
  return (
    <div className="w-full pt-20">
      {/* Hero */}
      <div className="bg-[#F9FAFB] py-20 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center max-w-5xl mx-auto">
            <div className="w-full md:w-1/2">
              <img src={IMAGES.doctor} alt="Dr. Swapnil Tamrakar" className="w-full rounded-3xl shadow-2xl object-cover aspect-[4/5]" loading="lazy" />
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <div className="inline-block bg-[#00B4A6]/10 text-[#00B4A6] font-bold px-4 py-2 rounded-full text-sm">
                Chief Dental Surgeon
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-[#0D3B6E]">Dr. Swapnil Tamrakar</h1>
              <p className="text-xl text-[#1E6FBB] font-semibold">BDS, MDS (Endodontics)</p>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>Dr. Swapnil Tamrakar is a highly skilled Endodontist and cosmetic dental surgeon with a passion for preserving natural teeth through precise, painless root canal therapies.</p>
                <p>With over a decade of clinical excellence, he established Galaxy Dental Clinic to bring world-class, ethical, and compassionate dentistry to the heart of Udaipur.</p>
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2"><Award className="w-5 h-5 text-[#00B4A6]"/> <span className="font-bold text-[#1A1A2E]">10+ Years Exp.</span></div>
                <div className="flex items-center gap-2"><Users className="w-5 h-5 text-[#00B4A6]"/> <span className="font-bold text-[#1A1A2E]">5000+ Smiles</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-serif text-3xl font-bold text-[#0D3B6E] text-center mb-16">Educational & Professional Journey</h2>
          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gray-200">
            
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-[#1E6FBB] text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Award className="w-4 h-4"/>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-[#F9FAFB] p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="text-[#00B4A6] font-bold text-sm mb-2">Present</div>
                <h3 className="font-bold text-[#0D3B6E] text-xl mb-2">Founder & Chief Dentist</h3>
                <p className="text-gray-600">Galaxy Dental Clinic and Implant Centre, Udaipur.</p>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gray-300 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Award className="w-4 h-4"/>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-[#F9FAFB] p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-[#0D3B6E] text-xl mb-2">Master of Dental Surgery (MDS)</h3>
                <p className="text-gray-600">Specialization in Conservative Dentistry and Endodontics. Mastered advanced rotary techniques and microscopic dentistry.</p>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gray-300 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Award className="w-4 h-4"/>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-[#F9FAFB] p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-[#0D3B6E] text-xl mb-2">Bachelor of Dental Surgery (BDS)</h3>
                <p className="text-gray-600">Foundational medical and dental training with distinction in clinical practice.</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Philosophy */}
      <div className="py-20 bg-[#0D3B6E] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl font-bold mb-4">Treatment Philosophy</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 text-center">
              <Heart className="w-12 h-12 text-[#00B4A6] mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Compassion First</h3>
              <p className="text-gray-300">We treat patients, not just teeth. We take the time to listen, explain procedures, and ensure you are comfortable and anxiety-free.</p>
            </div>
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 text-center">
              <ShieldCheck className="w-12 h-12 text-[#00B4A6] mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Uncompromising Quality</h3>
              <p className="text-gray-300">From the materials we use to our strict sterilization protocols, we adhere to the highest global standards of dental care.</p>
            </div>
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20 text-center">
              <Stethoscope className="w-12 h-12 text-[#00B4A6] mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-4">Advanced Technology</h3>
              <p className="text-gray-300">Embracing modern dentistry—digital X-rays, rotary endodontics, and premium implants—to deliver faster, painless results.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Clinic Exterior */}
      <div className="py-16 bg-[#F9FAFB]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#0D3B6E]">Our Clinic in Udaipur</h2>
            <p className="text-gray-600 mt-3">Located in Hiran Magri, Sector 3 — easily accessible and welcoming</p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img src={IMAGES.clinic} alt="Galaxy Dental Clinic and Implant Centre exterior, Hiran Magri Udaipur" className="w-full h-[420px] object-cover object-center" loading="lazy" />
          </div>
          <p className="text-center text-gray-500 text-sm mt-4">217, Vikas Hospital Link Road, Sector 3, Hiran Magri, Udaipur, Rajasthan 313002</p>
        </div>
      </div>

      {/* Personal Message */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <div className="text-[#00B4A6] text-6xl font-serif mb-6 leading-none">"</div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#0D3B6E] italic leading-relaxed mb-8">
            "My goal has always been to change the perception of dentistry. A visit to the dentist shouldn't be something you dread. It should be a step toward better health, handled with gentleness and precision."
          </h2>
          <p className="text-gray-500 font-bold uppercase tracking-wider mb-10">— Dr. Swapnil Tamrakar</p>
          <button onClick={() => setTab('contact')} aria-label="Book with Dr. Tamrakar" className="bg-[#00B4A6] hover:bg-[#009E92] text-white px-10 py-4 rounded-full font-bold transition-all shadow-lg text-lg">
            Book an Appointment with Dr. Tamrakar
          </button>
        </div>
      </div>
    </div>
  );
};

const ContactTab = () => {
  const [bookingForm, setBookingForm] = useState({
    name: "", phone: "", treatment: "Root Canal", date: "", time: "9–11am"
  });
  const [toastMsg, setToastMsg] = useState("");

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.phone || !bookingForm.date) return;
    const msg = `Hi! Name: ${bookingForm.name} Phone: ${bookingForm.phone} Treatment: ${bookingForm.treatment} Date: ${bookingForm.date} Time: ${bookingForm.time}`;
    setToastMsg("Redirecting to WhatsApp ✅");
    setTimeout(() => {
      window.open(`https://wa.me/${CLINIC_DATA.phone.replace('+', '')}?text=${encodeURIComponent(msg)}`, '_blank');
      setToastMsg("");
    }, 1500);
  };

  return (
    <div className="w-full pt-20">
      <AnimatePresence>
        {toastMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 bg-[#22C55E] text-white px-6 py-3 rounded-full shadow-lg font-bold z-[100]"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-[#0D3B6E] text-white py-16 text-center">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Contact & Booking</h1>
        <p className="text-xl text-blue-100">We're here to help you smile brighter.</p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          {/* Booking Form */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <h2 className="font-serif text-3xl font-bold text-[#0D3B6E] mb-2">Request an Appointment</h2>
            <p className="text-gray-600 mb-8">Fill out the details below and we will confirm your slot via WhatsApp immediately.</p>
            
            <form onSubmit={handleBooking} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
                <input required type="text" aria-label="Full Name" value={bookingForm.name} onChange={e=>setBookingForm({...bookingForm, name:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4A6] focus:ring-2 focus:ring-[#00B4A6]/20 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number (10-digit) *</label>
                <input required type="tel" pattern="[0-9]{10}" aria-label="Phone" value={bookingForm.phone} onChange={e=>setBookingForm({...bookingForm, phone:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4A6] focus:ring-2 focus:ring-[#00B4A6]/20 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Treatment Interested In *</label>
                <select aria-label="Treatment" value={bookingForm.treatment} onChange={e=>setBookingForm({...bookingForm, treatment:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4A6] focus:ring-2 focus:ring-[#00B4A6]/20 outline-none bg-white">
                  <option>Root Canal</option>
                  <option>Dental Implant</option>
                  <option>Whitening</option>
                  <option>Braces</option>
                  <option>Cleaning</option>
                  <option>Gum Treatment</option>
                  <option>Kids Dentistry</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Date *</label>
                  <input required aria-label="Date" type="date" min={new Date().toISOString().split('T')[0]} value={bookingForm.date} onChange={e=>setBookingForm({...bookingForm, date:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4A6] outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Time *</label>
                  <select aria-label="Time" value={bookingForm.time} onChange={e=>setBookingForm({...bookingForm, time:e.target.value})} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4A6] outline-none bg-white">
                    <option>9–11am</option>
                    <option>11am–1pm</option>
                    <option>2–4pm</option>
                    <option>4–6pm</option>
                    <option>6–8pm</option>
                  </select>
                </div>
              </div>
              <button type="submit" aria-label="Confirm booking" className="w-full bg-[#00B4A6] hover:bg-[#009E92] text-white font-bold py-4 rounded-xl transition-all shadow-md text-lg">
                Confirm Booking
              </button>
            </form>
          </div>

          {/* Contact Details */}
          <div className="space-y-8">
            <div className="bg-[#EF4444] text-white rounded-3xl p-8 shadow-md">
              <h3 className="font-bold text-xl mb-2 flex items-center gap-2"><AlertTriangle className="w-6 h-6"/> Dental Emergency?</h3>
              <p className="mb-4 text-red-100">Don't wait. Call us immediately for same-day priority treatment.</p>
              <a href={`tel:${CLINIC_DATA.phone}`} aria-label="Call for emergency" className="bg-white text-[#EF4444] px-6 py-3 rounded-full font-bold inline-flex items-center gap-2 hover:bg-gray-50 transition-colors">
                <Phone className="w-5 h-5"/> Call {CLINIC_DATA.displayPhone}
              </a>
            </div>

            <div className="bg-[#F9FAFB] rounded-3xl p-8 border border-gray-200">
              <h3 className="font-serif text-2xl font-bold text-[#0D3B6E] mb-6">Clinic Information</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                    <MapPin className="w-6 h-6 text-[#1E6FBB]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#1A1A2E] mb-1">Address</div>
                    <p className="text-gray-600">{CLINIC_DATA.address}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                    <Clock className="w-6 h-6 text-[#1E6FBB]" />
                  </div>
                  <div className="w-full">
                    <div className="font-bold text-[#1A1A2E] mb-2">Operating Hours</div>
                    <table className="w-full text-sm text-gray-600">
                      <tbody>
                        <tr><td className="py-1">Monday - Saturday</td><td className="text-right font-medium">9:00 AM - 8:00 PM</td></tr>
                        <tr><td className="py-1 text-red-500">Sunday</td><td className="text-right font-medium text-red-500">Emergency Only</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                    <MessageCircle className="w-6 h-6 text-[#25D366]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#1A1A2E] mb-1">WhatsApp</div>
                    <a href={WA_URL} target="_blank" rel="noreferrer" className="text-[#25D366] font-bold hover:underline">Message Us</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Clinic Photo */}
      <div className="w-full mt-8">
        <div className="rounded-3xl overflow-hidden shadow-xl mx-4 md:mx-8">
          <img src={IMAGES.clinic} alt="Galaxy Dental Clinic exterior Udaipur" className="w-full h-[300px] object-cover object-center" loading="lazy" />
        </div>
      </div>

      {/* Full Width Map */}
      <div className="w-full h-[400px] mt-6 bg-gray-200">
        <iframe src={CLINIC_DATA.mapEmbed} width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Google Map Full"></iframe>
      </div>
    </div>
  );
};


// --- MAIN APP ---

export default function App() {
  const [tab, setTab] = useState('home');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenu(false);
  }, [tab]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'doctor', label: 'Doctor' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F9FAFB] text-[#1A1A2E] overflow-x-hidden">
      
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50 border-b border-gray-100">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="font-serif text-xl md:text-2xl font-bold text-[#0D3B6E] flex items-center gap-2 cursor-pointer" onClick={() => setTab('home')}>
            <span className="w-8 h-8 rounded-lg bg-[#1E6FBB] text-white flex items-center justify-center leading-none pb-1">G</span>
            Galaxy Dental
          </div>
          
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <button 
                key={link.id} 
                onClick={() => setTab(link.id)}
                className={`font-medium text-sm uppercase tracking-wide ${tab === link.id ? 'text-[#00B4A6]' : 'text-gray-600 hover:text-[#1E6FBB]'}`}
              >
                {link.label}
              </button>
            ))}
          </nav>
          
          <div className="hidden lg:flex items-center gap-4">
            <a href={`tel:${CLINIC_DATA.phone}`} aria-label="Call clinic" className="font-bold text-[#1E6FBB] hover:text-[#0D3B6E] flex items-center gap-2">
              <Phone className="w-4 h-4"/> {CLINIC_DATA.displayPhone}
            </a>
            <button onClick={() => setTab('contact')} aria-label="Book now" className="bg-[#00B4A6] hover:bg-[#009E92] text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-sm">
              Book Now
            </button>
          </div>
          
          <button aria-label="Open mobile menu" className="lg:hidden text-[#0D3B6E]" onClick={() => setMobileMenu(true)}>
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-white z-[60] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="font-serif text-xl font-bold text-[#0D3B6E] flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#1E6FBB] text-white flex items-center justify-center leading-none pb-1">G</span>
                Menu
              </div>
              <button aria-label="Close menu" onClick={() => setMobileMenu(false)} className="text-gray-500"><X className="w-8 h-8"/></button>
            </div>
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map(link => (
                <button 
                  key={link.id} 
                  onClick={() => setTab(link.id)}
                  className={`text-2xl font-bold text-left ${tab === link.id ? 'text-[#00B4A6]' : 'text-[#0D3B6E]'}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="mt-auto p-6 flex flex-col gap-4 pb-24">
              <a href={`tel:${CLINIC_DATA.phone}`} aria-label="Call clinic" className="w-full bg-[#1E6FBB] text-white text-center py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                <Phone className="w-5 h-5"/> Call Clinic
              </a>
              <a href={WA_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp us" className="w-full bg-[#25D366] text-white text-center py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5"/> WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONTENT */}
      <main className="flex-1">
        {tab === 'home' && <HomeTab setTab={setTab} />}
        {tab === 'services' && <ServicesTab setTab={setTab} />}
        {tab === 'doctor' && <DoctorTab setTab={setTab} />}
        {tab === 'contact' && <ContactTab />}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#1A1A2E] text-white pt-20 pb-24 lg:pb-8">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="font-serif text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[#00B4A6] text-white flex items-center justify-center leading-none pb-1">G</span>
              Galaxy Dental
            </div>
            <p className="text-gray-400 mb-6">Udaipur's trusted neighborhood dental practice. Advanced care with a compassionate touch.</p>
            <div className="flex items-center gap-2 text-yellow-400 mb-4">
              <Star className="w-5 h-5 fill-current"/>
              <Star className="w-5 h-5 fill-current"/>
              <Star className="w-5 h-5 fill-current"/>
              <Star className="w-5 h-5 fill-current"/>
              <Star className="w-5 h-5 fill-current"/>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
            <div className="flex flex-col gap-3 text-gray-400">
              <button onClick={()=>setTab('home')} className="text-left hover:text-[#00B4A6] transition-colors">Home</button>
              <button onClick={()=>setTab('services')} className="text-left hover:text-[#00B4A6] transition-colors">Services</button>
              <button onClick={()=>setTab('doctor')} className="text-left hover:text-[#00B4A6] transition-colors">Meet the Doctor</button>
              <button onClick={()=>setTab('contact')} className="text-left hover:text-[#00B4A6] transition-colors">Contact</button>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Services</h4>
            <div className="flex flex-col gap-3 text-gray-400">
              <button onClick={()=>setTab('services')} className="text-left hover:text-[#00B4A6] transition-colors">Root Canal Treatment</button>
              <button onClick={()=>setTab('services')} className="text-left hover:text-[#00B4A6] transition-colors">Dental Implants</button>
              <button onClick={()=>setTab('services')} className="text-left hover:text-[#00B4A6] transition-colors">Teeth Whitening</button>
              <button onClick={()=>setTab('services')} className="text-left hover:text-[#00B4A6] transition-colors">Braces & Aligners</button>
              <button onClick={()=>setTab('services')} className="text-left hover:text-[#00B4A6] transition-colors">Pediatric Dentistry</button>
              <button onClick={()=>setTab('services')} className="text-left hover:text-[#00B4A6] transition-colors">Gum Care</button>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact Us</h4>
            <div className="flex flex-col gap-4 text-gray-400">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-[#00B4A6] shrink-0" />
                <span className="leading-snug">{CLINIC_DATA.address}</span>
              </div>
              <div className="flex gap-3">
                <Phone className="w-5 h-5 text-[#00B4A6] shrink-0" />
                <a href={`tel:${CLINIC_DATA.phone}`} className="hover:text-white transition-colors">{CLINIC_DATA.displayPhone}</a>
              </div>
              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-[#00B4A6] shrink-0" />
                <span>Mon–Sat: 9AM–8PM</span>
              </div>
              <div className="flex gap-3 mt-2">
                <a href={CLINIC_DATA.mapUrl} target="_blank" rel="noreferrer" className="text-[#00B4A6] font-bold text-sm hover:underline">Get Directions in Maps →</a>
              </div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Galaxy Dental Clinic and Implant Centre. All rights reserved. <br className="md:hidden"/> Serving patients in Udaipur, Rajasthan.
        </div>
      </footer>

      {/* FLOATING ELEMENTS */}
      
      {/* WhatsApp Floating */}
      <a 
        href={WA_URL} 
        target="_blank" 
        rel="noreferrer" 
        aria-label="Chat on WhatsApp"
        className="fixed bottom-24 lg:bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform group"
      >
        <span className="absolute -inset-2 bg-[#25D366] rounded-full animate-ping opacity-30"></span>
        <MessageCircle className="w-8 h-8 relative z-10" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-[#1A1A2E] text-sm font-bold px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Chat with us
        </span>
      </a>

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            aria-label="Scroll to top"
            onClick={() => window.scrollTo({top:0, behavior:'smooth'})}
            className="fixed bottom-40 lg:bottom-24 right-6 z-40 bg-white text-[#0D3B6E] p-3 rounded-full shadow-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <ChevronUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)] z-50 flex lg:hidden">
        <a href={`tel:${CLINIC_DATA.phone}`} aria-label="Call clinic" className="flex-1 py-3 flex flex-col items-center justify-center gap-1 text-[#1E6FBB] font-bold text-xs hover:bg-gray-50">
          <Phone className="w-5 h-5"/> Call
        </a>
        <div className="w-px bg-gray-200 my-2"></div>
        <a href={WA_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp us" className="flex-1 py-3 flex flex-col items-center justify-center gap-1 text-[#25D366] font-bold text-xs hover:bg-gray-50">
          <MessageCircle className="w-5 h-5"/> WhatsApp
        </a>
        <div className="w-px bg-gray-200 my-2"></div>
        <button onClick={() => setTab('contact')} aria-label="Book appointment" className="flex-1 py-3 flex flex-col items-center justify-center gap-1 text-[#00B4A6] font-bold text-xs hover:bg-gray-50">
          <Calendar className="w-5 h-5"/> Book
        </button>
      </div>

    </div>
  );
}
