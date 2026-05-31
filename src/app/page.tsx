"use client";
// Room Scholars – Full Landing Page v3 (Tailwind v4 + lucide-react)
// Inspired by amberstudent.com & universityliving.com

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ShieldCheck, MapPin, Sofa, Headphones, Phone, Mail, Menu, X,
  Calendar, Clock, Wallet, Search, Play, Star, ArrowRight,
  CheckCircle2, PoundSterling, Building2, FileText, ChevronRight,
  Wifi, Coffee, Utensils, Dumbbell, ChevronDown, Quote, Send,
  User, MessageSquare, Bath, BedDouble, Home, Heart,
  Plane, BookOpen, Users, Gift, BadgeCheck, Globe2, Zap,
  MessageCircle, ChevronLeft, TrendingUp, Award, Lock,
  Sparkles, Check, Info, Eye,
} from "lucide-react";

// ─── CONSTANTS ──────────────────────────────────────────────────────────────────
const NAVY  = "#001A3F";
const AMBER = "#E58E26";
const NAVY2 = "#001230";
const NAVY3 = "#000d1f";

// ─── STATIC DATA ───────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home",        href: "#" },
  { label: "Properties",  href: "#properties" },
  { label: "Destinations",href: "#destinations" },
  { label: "About Us",    href: "#about" },
  { label: "Blog",        href: "#blog" },
  { label: "Contact Us",  href: "#contact" },
];

const LOCATIONS = [
  "London – Central","London – East","London – West","London – North","London – South",
  "Manchester","Birmingham","Edinburgh","Bristol","Leeds","Nottingham","Liverpool",
];
const DURATIONS = ["1 Month","3 Months","6 Months","9 Months","12 Months","18 Months","24 Months"];
const BUDGETS   = ["Under £150/wk","£150–£200/wk","£200–£250/wk","£250–£300/wk","£300–£400/wk","£400+/wk"];

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "Verified", sub: "Trusted Properties" },
  { icon: MapPin,      label: "Prime",    sub: "Locations" },
  { icon: Sofa,        label: "Fully",    sub: "Furnished" },
  { icon: Headphones,  label: "24/7",     sub: "Support" },
];

const POLICY_PILLS = [
  { icon: BadgeCheck, text: "No Hidden Fees" },
  { icon: Lock,       text: "Free Cancellation" },
  { icon: Plane,      text: "No Visa No Pay" },
  { icon: Globe2,     text: "Book Remotely" },
];

const MARQUEE_REVIEWS = [
  { text: "Booked my London room from India in 2 days. Flawless experience!", author: "Riya M.", city: "UCL, London" },
  { text: "The 24/7 team resolved every issue within hours. Highly recommend!", author: "James O.", city: "King's College" },
  { text: "No hidden fees, exactly as listed. Room Scholars is the real deal.", author: "Sofia K.", city: "Imperial College" },
  { text: "Found a verified en-suite 5 min walk from campus. Couldn't ask for more.", author: "Arjun P.", city: "LSE, London" },
  { text: "Free cancellation policy gave me peace of mind. Brilliant service!", author: "Emma L.", city: "UCL London" },
  { text: "Moved in hassle-free. Everything was ready on arrival. 10/10.", author: "Zara H.", city: "Manchester Uni" },
];

const ROOM_TYPES = ["All","Studio","En-suite","Shared Flat","1-Bed Apartment","2-Bed Apartment"];

const CITY_TABS = ["London","Manchester","Edinburgh","Birmingham","Bristol","Leeds"];

const PROPERTIES = [
  {
    id:1, name:"Scholar's Court, Bloomsbury", location:"Central London, WC1", price:285,
    beds:1,baths:1,type:"Studio",tag:"Most Popular",tagColor:"#E58E26",
    amenities:[Wifi,Coffee,Dumbbell],
    img:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80",
    rating:4.9,reviews:128,available:true,walkToUni:"8 min walk to UCL",roomType:"Studio",
  },
  {
    id:2, name:"Regent's View Residences", location:"North London, NW1", price:210,
    beds:1,baths:1,type:"En-suite Room",tag:"New Listing",tagColor:"#10b981",
    amenities:[Wifi,Utensils],
    img:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80",
    rating:4.7,reviews:94,available:true,walkToUni:"12 min to King's College",roomType:"En-suite",
  },
  {
    id:3, name:"The Collegiate, Shoreditch", location:"East London, E1", price:320,
    beds:2,baths:1,type:"1-Bed Flat",tag:"Premium",tagColor:NAVY,
    amenities:[Wifi,Dumbbell,Utensils],
    img:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
    rating:4.8,reviews:76,available:true,walkToUni:"10 min to LSE",roomType:"1-Bed Apartment",
  },
  {
    id:4, name:"Kensington Scholar Suites", location:"West London, W8", price:375,
    beds:1,baths:1,type:"Studio Deluxe",tag:"Limited",tagColor:"#ef4444",
    amenities:[Wifi,Coffee],
    img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    rating:5.0,reviews:43,available:false,walkToUni:"5 min to Imperial College",roomType:"Studio",
  },
  {
    id:5, name:"City Nest, Canary Wharf", location:"East London, E14", price:245,
    beds:1,baths:1,type:"En-suite",tag:"Great Value",tagColor:"#8b5cf6",
    amenities:[Wifi,Utensils,Dumbbell],
    img:"https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80",
    rating:4.6,reviews:112,available:true,walkToUni:"15 min to QMUL",roomType:"En-suite",
  },
  {
    id:6, name:"Hyde Park Student Lodge", location:"West London, W2", price:295,
    beds:2,baths:2,type:"2-Bed Flat",tag:"Shared",tagColor:"#0ea5e9",
    amenities:[Wifi,Coffee,Utensils],
    img:"https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=600&q=80",
    rating:4.5,reviews:88,available:true,walkToUni:"7 min to RCA",roomType:"Shared Flat",
  },
  {
    id:7, name:"Camden Scholar House", location:"North London, NW5", price:230,
    beds:1,baths:1,type:"En-suite",tag:"Popular",tagColor:"#E58E26",
    amenities:[Wifi,Coffee],
    img:"https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&q=80",
    rating:4.8,reviews:67,available:true,walkToUni:"10 min to UCL",roomType:"En-suite",
  },
  {
    id:8, name:"Greenwich Village Rooms", location:"South London, SE10", price:195,
    beds:1,baths:1,type:"Studio",tag:"Budget Pick",tagColor:"#10b981",
    amenities:[Wifi,Utensils],
    img:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    rating:4.4,reviews:155,available:true,walkToUni:"20 min to Greenwich Uni",roomType:"Studio",
  },
];

const WHY_CARDS = [
  { icon:ShieldCheck,  title:"Verified &\nTrusted",      body:"All properties go through a rigorous 12-point verification." },
  { icon:MapPin,       title:"Prime\nLocations",          body:"Steps from universities, transport hubs & city attractions." },
  { icon:Sofa,         title:"Fully\nFurnished",          body:"Move in hassle-free with stylish furniture & modern amenities." },
  { icon:FileText,     title:"Flexible\nContracts",       body:"Short or long-term stays, adjusted to your academic schedule." },
  { icon:Headphones,   title:"24/7\nSupport",             body:"Our team is always a call away throughout your stay." },
  { icon:PoundSterling,title:"Best Value\nfor Money",     body:"Premium stays at transparent prices — no hidden charges ever." },
];

const STATS = [
  { value:"500+",  label:"Verified Properties" },
  { value:"10K+",  label:"Happy Students" },
  { value:"50+",   label:"Prime Locations" },
  { value:"4.9★",  label:"Avg. Rating" },
];

const HOW_STEPS = [
  { step:"01",icon:Search,    title:"Search & Filter",   body:"Filter by location, budget, university, dates & room type to find your ideal home." },
  { step:"02",icon:Eye,       title:"View & Shortlist",  body:"Browse verified photos, virtual tours, and detailed amenity breakdowns." },
  { step:"03",icon:FileText,  title:"Book Securely",     body:"One-click booking request. Our team handles all paperwork for you." },
  { step:"04",icon:ShieldCheck,title:"Move In & Enjoy",  body:"Arrive to a fully furnished space with 24/7 support from day one." },
];

const TESTIMONIALS = [
  { name:"Priya Sharma",    university:"UCL – MSc Data Science",  avatar:"PS",bg:"#4f46e5",rating:5,
    text:"Room Scholars made my move to London from India completely stress-free. The property was exactly as described, fully furnished and 5 minutes from campus." ,loc:"Bloomsbury" },
  { name:"James Okafor",   university:"King's College – Law",      avatar:"JO",bg:"#059669",rating:5,
    text:"I was sceptical about booking remotely but the team walked me through everything. My studio is beautiful and the value is unmatched for Central London.", loc:"Waterloo" },
  { name:"Sofia Müller",   university:"Imperial College – Eng.",   avatar:"SM",bg:"#dc2626",rating:5,
    text:"As an international student, finding accommodation was my biggest worry. Room Scholars resolved everything within 48 hours. The 24/7 support is genuinely excellent.", loc:"S. Kensington" },
];

const DESTINATIONS = [
  { city:"London",     count:280, img:"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=500&q=80" },
  { city:"Manchester", count:95,  img:"https://images.unsplash.com/photo-1520206183501-b80df61043c2?w=500&q=80" },
  { city:"Edinburgh",  count:62,  img:"https://images.unsplash.com/photo-1506377585622-bedcbb027afc?w=500&q=80" },
  { city:"Birmingham", count:78,  img:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80" },
  { city:"Bristol",    count:44,  img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80" },
  { city:"Leeds",      count:51,  img:"https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=500&q=80" },
];

const UNIVERSITIES = [
  "UCL","King's College London","Imperial College","LSE","University of Manchester",
  "University of Edinburgh","University of Birmingham","University of Bristol","University of Leeds",
  "Queen Mary University","SOAS","Goldsmiths","Brunel University","Oxford Brookes",
];

const BLOG_POSTS = [
  { title:"How to Find Student Accommodation in London on a Budget",
    tag:"Guide",tagColor:"#3b82f6",readTime:"5 min read",
    img:"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=75",
    excerpt:"Moving to London as a student? Here's everything you need to know about finding great value rooms close to campus." },
  { title:"Top 10 Things to Know Before Moving into Student Halls",
    tag:"Tips",tagColor:"#10b981",readTime:"4 min read",
    img:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=75",
    excerpt:"From what to pack to what to expect on move-in day — our complete checklist for first-time student renters." },
  { title:"Comparing En-suite vs Studio Rooms: Which is Right for You?",
    tag:"Comparison",tagColor:AMBER,readTime:"6 min read",
    img:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=75",
    excerpt:"We break down the pros, cons, costs and lifestyles of the two most popular student room types in the UK." },
];

const FAQS = [
  { q:"Are all properties verified by Room Scholars?",
    a:"Yes. Every property goes through a rigorous 12-point verification: in-person inspection, landlord background check, and legal compliance review." },
  { q:"Can I book from outside the UK?",
    a:"Absolutely. We specialise in remote bookings for international students with virtual tours, video calls, and digital documentation." },
  { q:"Is there a No Visa No Pay policy?",
    a:"Yes. If your visa is rejected or delayed, we will process a full refund with no questions asked. Your booking is completely risk-free." },
  { q:"What does 'fully furnished' include?",
    a:"All properties include bed, mattress, wardrobe, study desk, chair, and kitchen essentials. Each listing details exactly what's included." },
  { q:"Are there any platform fees?",
    a:"Zero fees for students. Room Scholars earns from property partners only — you pay exactly the listed price, nothing more." },
  { q:"Can I do a group booking?",
    a:"Yes! We offer group bookings for friends looking to stay together. Contact our team and we'll arrange a multi-room package at a discount." },
];

const PARTNER_LOGOS = [
  "UCL","King's","Imperial","LSE","Edinburgh","Manchester","Birmingham","Bristol","Leeds","QMUL","SOAS","Brunel",
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function SL({ text }: { text: string }) {
  return <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: AMBER }}>{text}</p>;
}
function ST({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <h2 className="text-3xl sm:text-4xl font-black mb-3 leading-tight" style={{ color: light ? "#fff" : NAVY }}>{children}</h2>;
}
function Divider({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-4">
      <div className="h-[3px] w-10 rounded-full" style={{ backgroundColor: light ? "rgba(255,255,255,0.3)" : NAVY }} />
      <div className="h-[3px] w-4 rounded-full" style={{ backgroundColor: AMBER }} />
      <div className="h-[3px] w-10 rounded-full" style={{ backgroundColor: light ? "rgba(255,255,255,0.3)" : NAVY }} />
    </div>
  );
}

// ─── LOGO ──────────────────────────────────────────────────────────────────────
function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#" className="flex items-center gap-2.5 flex-shrink-0">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md" style={{ backgroundColor: AMBER }}>
        <Building2 className="w-5 h-5 text-white" />
      </div>
      <div className="leading-[1.15]">
        <div className={`font-black text-base tracking-tight ${dark ? "text-gray-900" : "text-white"}`}>Room</div>
        <div className="font-black text-base tracking-tight" style={{ color: AMBER }}>Scholars</div>
      </div>
    </a>
  );
}

// ─── NAVBAR ────────────────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className="sticky top-0 z-50 transition-shadow duration-300" style={{ boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.18)" : "none" }}>
      {/* Top strip */}
      <div className="hidden md:flex items-center justify-between px-6 py-1.5 text-xs" style={{ backgroundColor: NAVY3, color: "rgba(255,255,255,0.7)" }}>
        <span className="font-bold tracking-wide flex items-center gap-1.5" style={{ color: AMBER }}>
          <Sparkles className="w-3 h-3" />
          Special offer: Book before June 30 and get 1 week free!
        </span>
        <div className="flex gap-5">
          <a href="tel:+919315820864" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Phone className="w-3 h-3" style={{ color: AMBER }} /> +91 93158 20864
          </a>
          <a href="mailto:hello@roomscholars.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Mail className="w-3 h-3" style={{ color: AMBER }} /> hello@roomscholars.com
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav className="px-4 md:px-8 py-3" style={{ backgroundColor: NAVY }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Logo />
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href}
                className="relative text-white/80 hover:text-white font-semibold text-sm transition-colors pb-0.5 group">
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-0.5 rounded-full w-0 group-hover:w-full transition-all duration-300" style={{ backgroundColor: AMBER }} />
              </a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-2">
            <a href="#properties" className="text-white/80 hover:text-white font-semibold text-sm px-4 py-2 rounded-lg border border-white/20 hover:border-white/50 transition-all duration-200">
              List a Property
            </a>
            <a href="#contact" className="text-white font-bold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 hover:brightness-110 hover:scale-105 shadow-lg" style={{ backgroundColor: AMBER }}>
              Enquire Now
            </a>
          </div>
          <button className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-screen opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
          <div className="border-t border-white/10 pt-3 pb-2 space-y-1">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setOpen(false)}
                className="block py-2.5 px-3 text-white/80 hover:text-white font-semibold text-sm rounded-lg hover:bg-white/10 transition-all">
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10 space-y-2">
              <a href="tel:+919315820864" className="flex items-center gap-2 text-white/60 text-sm px-3">
                <Phone className="w-4 h-4" style={{ color: AMBER }} /> +91 93158 20864
              </a>
              <a href="#contact" onClick={() => setOpen(false)}
                className="block text-center text-white font-bold text-sm py-3 rounded-xl" style={{ backgroundColor: AMBER }}>
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

// ─── POLICY PILLS ──────────────────────────────────────────────────────────────
function PolicyPills() {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {POLICY_PILLS.map(({ icon: Icon, text }) => (
        <div key={text} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-xs font-semibold border border-white/20" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
          <Icon className="w-3.5 h-3.5" style={{ color: AMBER }} />
          {text}
        </div>
      ))}
    </div>
  );
}

// ─── SEARCH WIDGET ─────────────────────────────────────────────────────────────
function SearchWidget() {
  const [location, setLocation]   = useState("");
  const [university, setUniversity] = useState("");
  const [checkIn, setCheckIn]     = useState("");
  const [checkOut, setCheckOut]   = useState("");
  const [duration, setDuration]   = useState("");
  const [budget, setBudget]       = useState("");
  const [activeTab, setActiveTab] = useState<"location" | "university">("location");
  const expanded = activeTab === "location" ? Boolean(location) : Boolean(university);

  const lbl = "text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 mb-1";
  const fld = "flex-1 min-w-0 flex flex-col px-4 py-3 border-r border-gray-100 last:border-r-0";
  const inp = "text-gray-800 font-semibold text-sm bg-transparent border-0 outline-none w-full";

  return (
    <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-gray-100/50 overflow-hidden">
      {/* Tab bar */}
      <div className="flex border-b border-gray-100">
        {(["location","university"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex items-center gap-1.5 px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors"
            style={{
              color: activeTab === tab ? AMBER : "#94a3b8",
              borderBottom: activeTab === tab ? `2px solid ${AMBER}` : "2px solid transparent",
            }}
          >
            {tab === "location" ? <><MapPin className="w-3.5 h-3.5" />Search by Location</> : <><BookOpen className="w-3.5 h-3.5" />Search by University</>}
          </button>
        ))}
      </div>

      {/* Fields */}
      <div className={`flex flex-col ${expanded ? "md:flex-row" : ""} transition-all duration-500`}>
        {/* Primary field */}
        <div className={`${fld} ${expanded ? "md:border-r" : "border-r-0 w-full"}`}>
          <label className={lbl} style={{ color: "#94a3b8" }}>
            {activeTab === "location"
              ? <><MapPin className="w-3 h-3" style={{ color: AMBER }} />Location</>
              : <><BookOpen className="w-3 h-3" style={{ color: AMBER }} />University</>}
          </label>
          {activeTab === "location" ? (
            <select value={location} onChange={(e) => setLocation(e.target.value)}
              className={`${inp} custom-select`}>
              <option value="">Select a location…</option>
              {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
            </select>
          ) : (
            <select value={university} onChange={(e) => setUniversity(e.target.value)}
              className={`${inp} custom-select`}>
              <option value="">Select your university…</option>
              {UNIVERSITIES.map((u) => <option key={u}>{u}</option>)}
            </select>
          )}
        </div>

        {expanded && (
          <>
            <div className={fld}>
              <label className={lbl} style={{ color: "#94a3b8" }}><Calendar className="w-3 h-3" style={{ color: AMBER }} />Check-in</label>
              <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={inp} />
            </div>
            <div className={fld}>
              <label className={lbl} style={{ color: "#94a3b8" }}><Calendar className="w-3 h-3" style={{ color: AMBER }} />Check-out</label>
              <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className={inp} />
            </div>
            <div className={fld}>
              <label className={lbl} style={{ color: "#94a3b8" }}><Clock className="w-3 h-3" style={{ color: AMBER }} />Duration</label>
              <select value={duration} onChange={(e) => setDuration(e.target.value)} className={`${inp} custom-select`}>
                <option value="">Any Duration</option>
                {DURATIONS.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className={`${fld} !border-r-0`}>
              <label className={lbl} style={{ color: "#94a3b8" }}><Wallet className="w-3 h-3" style={{ color: AMBER }} />Budget/wk</label>
              <select value={budget} onChange={(e) => setBudget(e.target.value)} className={`${inp} custom-select`}>
                <option value="">Any Budget</option>
                {BUDGETS.map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>
          </>
        )}
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-gray-100">
        {!expanded
          ? <p className="text-xs text-gray-400 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" style={{ color: AMBER }} />Select a location or university to reveal all filters</p>
          : <p className="text-xs text-gray-400 flex items-center gap-1"><BadgeCheck className="w-3.5 h-3.5" style={{ color: "#10b981" }} />{expanded ? "Filters active" : ""} · Free cancellation on all bookings</p>}
        <button className="flex items-center gap-2 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all duration-200 hover:brightness-110 hover:scale-105 shadow-lg whitespace-nowrap flex-shrink-0" style={{ backgroundColor: AMBER }}>
          <Search className="w-4 h-4" /> Search Properties
        </button>
      </div>
    </div>
  );
}

// ─── HERO ──────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: NAVY, minHeight: "640px" }}>
      <div className="absolute inset-0">
        <div className="absolute right-0 top-0 h-full w-full lg:w-[62%]">
          <Image src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1400&q=85"
            alt="London Big Ben" fill priority className="object-cover object-center"
            sizes="(max-width:1024px) 100vw, 62vw" />
          <div className="hero-gradient absolute inset-0" />
          <div className="hero-scrim absolute inset-0" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-12 lg:pt-14">
        <div className="max-w-[560px]">
          <div className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5 text-xs font-semibold text-white fade-up">
            <Star className="w-3.5 h-3.5" style={{ color: AMBER }} fill={AMBER} />
            #1 Student Accommodation Platform in the UK
          </div>
          <h1 className="text-5xl sm:text-6xl font-black leading-[1.05] text-white mb-4 tracking-tight fade-up" style={{ animationDelay: "0.08s" }}>
            Premium Student<br />Stays in <span style={{ color: AMBER }}>London</span>
          </h1>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-6 max-w-md fade-up" style={{ animationDelay: "0.15s" }}>
            Fully furnished, verified student accommodation in prime locations. No hidden fees. Free cancellation. 24/7 support.
          </p>

          <PolicyPills />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7 fade-up" style={{ animationDelay: "0.22s" }}>
            {TRUST_BADGES.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex flex-col items-center text-center gap-1.5">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/20" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-white text-[11px] font-bold">{label}</div>
                <div className="text-white/50 text-[10px] -mt-1">{sub}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mb-10 fade-up" style={{ animationDelay: "0.28s" }}>
            <a href="#properties" className="pulse-amber-btn flex items-center gap-2 text-white font-bold text-sm px-7 py-3.5 rounded-xl border-2 border-white/25 hover:border-white/50 transition-all duration-200 hover:scale-105 shadow-xl" style={{ backgroundColor: NAVY }}>
              Explore Properties <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#how-it-works" className="flex items-center gap-2 text-white font-bold text-sm px-7 py-3.5 rounded-xl border-2 border-white/20 hover:border-white/50 hover:bg-white/10 transition-all duration-200">
              <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: AMBER }}><Play className="w-3 h-3 text-white" fill="white" /></span>
              How It Works
            </a>
          </div>
        </div>
      </div>

      {/* Floating badge */}
      <div className="float-badge absolute top-10 right-4 md:right-12 z-20">
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl" style={{ backgroundColor: NAVY, border: `2px solid ${AMBER}` }}>
          <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: AMBER }}>
            <MapPin className="w-4 h-4 text-white" fill="white" />
          </div>
          <div>
            <div className="text-white font-bold text-sm">London</div>
            <div className="text-white/55 text-xs">United Kingdom</div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 mt-2">
        <div className="stats-bar grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {STATS.map((s) => (
            <div key={s.label} className="py-4 px-5 text-center">
              <div className="text-2xl font-black text-white">{s.value}</div>
              <div className="text-[11px] text-white/50 mt-0.5 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Search widget */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-8 mt-6 flex justify-center">
        <SearchWidget />
      </div>
      <div className="h-10" />
    </section>
  );
}

// ─── MARQUEE REVIEWS ───────────────────────────────────────────────────────────
function MarqueeSection() {
  const doubled = [...MARQUEE_REVIEWS, ...MARQUEE_REVIEWS];
  return (
    <section className="border-y border-gray-100 overflow-hidden py-3" style={{ backgroundColor: "#fff" }}>
      <div className="flex items-center gap-8 pl-6" style={{ animation: "marquee 28s linear infinite", width: "max-content" }}>
        {doubled.map((r, i) => (
          <div key={i} className="flex items-center gap-3 text-sm flex-shrink-0 min-w-max">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map((s) => <Star key={s} className="w-3 h-3" style={{ color: AMBER }} fill={AMBER} />)}
            </div>
            <span className="text-gray-700 font-medium">"{r.text}"</span>
            <span className="text-gray-400 text-xs font-medium">— {r.author}, {r.city}</span>
            <div className="w-1 h-1 rounded-full bg-gray-200 mx-2 flex-shrink-0" />
          </div>
        ))}
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </section>
  );
}

// ─── WHY CHOOSE ────────────────────────────────────────────────────────────────
function WhyChooseSection() {
  return (
    <section className="py-20 px-4 md:px-8" style={{ backgroundColor: "#F8F9FA" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <SL text="Our Promise" />
          <ST>Why Choose Room Scholars?</ST>
          <Divider />
          <p className="text-gray-500 max-w-lg mx-auto text-sm leading-relaxed">
            Everything you need for the perfect student stay — verified, affordable, and fully supported.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
          {WHY_CARDS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="group bg-white rounded-2xl p-6 flex flex-col items-center text-center gap-3 border border-gray-100 shadow-sm cursor-default transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110" style={{ backgroundColor: "#EEF2FF", border: "2px solid #e0e7ff" }}>
                <Icon className="w-6 h-6" style={{ color: NAVY }} />
              </div>
              <h3 className="font-bold text-sm leading-snug whitespace-pre-line" style={{ color: NAVY }}>{title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed flex-1">{body}</p>
              <div className="h-[3px] w-0 rounded-full transition-all duration-300 group-hover:w-10" style={{ backgroundColor: AMBER }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FEATURED PROPERTIES ───────────────────────────────────────────────────────
function FeaturedProperties({ onBookProperty }: { onBookProperty: (p: any) => void }) {
  const [activeCity, setActiveCity]     = useState("London");
  const [activeType, setActiveType]     = useState("All");
  const [shortlist, setShortlist]       = useState<number[]>([]);

  const filtered = PROPERTIES.filter((p) =>
    (activeType === "All" || p.roomType === activeType)
  );

  const toggleShortlist = (id: number) =>
    setShortlist((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  return (
    <section id="properties" className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <SL text="Hand-picked for You" />
            <ST>Featured Properties</ST>
            <Divider />
          </div>
          <div className="flex items-center gap-2">
            {shortlist.length > 0 && (
              <span className="text-xs font-bold px-3 py-1.5 rounded-full text-white" style={{ backgroundColor: NAVY }}>
                {shortlist.length} shortlisted
              </span>
            )}
            <a href="#" className="flex items-center gap-1.5 font-bold text-sm transition-all duration-200" style={{ color: AMBER }}>
              View all <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* City tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollbar-hide">
          {CITY_TABS.map((city) => (
            <button
              key={city}
              onClick={() => setActiveCity(city)}
              className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200"
              style={{
                backgroundColor: activeCity === city ? NAVY : "#F1F5F9",
                color: activeCity === city ? "#fff" : "#64748b",
              }}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Room type filter pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
          {ROOM_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className="flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold border transition-all duration-200"
              style={{
                backgroundColor: activeType === type ? AMBER : "transparent",
                borderColor: activeType === type ? AMBER : "#e2e8f0",
                color: activeType === type ? "#fff" : "#64748b",
              }}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.slice(0,8).map((p) => (
            <div key={p.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image src={p.img} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" />
                <div className="card-overlay absolute inset-0" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-white text-[10px] font-bold shadow-lg" style={{ backgroundColor: p.tagColor }}>{p.tag}</span>
                {!p.available && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-bold text-sm px-3 py-1 rounded-full bg-red-500">Fully Booked</span>
                  </div>
                )}
                <button
                  onClick={() => toggleShortlist(p.id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-md hover:bg-red-50 transition-colors"
                >
                  <Heart className="w-3.5 h-3.5 transition-colors" style={{ color: shortlist.includes(p.id) ? "#ef4444" : "#94a3b8", fill: shortlist.includes(p.id) ? "#ef4444" : "none" }} />
                </button>
                <div className="absolute bottom-3 left-3 flex gap-1.5">
                  {p.amenities.map((AIcon, i) => (
                    <div key={i} className="w-6 h-6 rounded-md bg-white/90 flex items-center justify-center shadow-sm">
                      <AIcon className="w-3.5 h-3.5 text-gray-600" />
                    </div>
                  ))}
                </div>
              </div>
              {/* Body */}
              <div className="p-4">
                <h3 className="font-bold text-sm leading-snug mb-1" style={{ color: NAVY }}>{p.name}</h3>
                <div className="flex items-center gap-1 text-gray-400 text-xs mb-1">
                  <MapPin className="w-3 h-3" style={{ color: AMBER }} /> {p.location}
                </div>
                <div className="flex items-center gap-1 text-xs mb-3" style={{ color: AMBER }}>
                  <TrendingUp className="w-3 h-3" /> {p.walkToUni}
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1"><BedDouble className="w-3 h-3" /> {p.beds}Bed</span>
                  <span className="flex items-center gap-1"><Bath className="w-3 h-3" /> {p.baths}Bath</span>
                  <span className="flex items-center gap-1"><Home className="w-3 h-3" /> {p.type}</span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-xl font-black" style={{ color: NAVY }}>£{p.price}</span>
                    <span className="text-xs text-gray-400"> /week</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Star className="w-3 h-3" style={{ color: AMBER }} fill={AMBER} />
                    <span className="font-bold text-gray-700">{p.rating}</span>
                    <span className="text-gray-300">({p.reviews})</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    disabled={!p.available}
                    onClick={() => onBookProperty(p)}
                    className="flex-1 py-2.5 rounded-xl text-white font-bold text-xs transition-all duration-200 hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    style={{ backgroundColor: p.available ? AMBER : NAVY }}
                  >
                    {p.available ? "Book Now" : "Waitlist"}
                  </button>
                  <button
                    disabled={!p.available}
                    onClick={() => onBookProperty(p)}
                    className="w-10 h-10 rounded-xl flex items-center justify-center border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <PoundSterling className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load more */}
        <div className="text-center mt-10">
          <button className="inline-flex items-center gap-2 font-bold text-sm px-8 py-3.5 rounded-xl border-2 transition-all duration-200 hover:text-white hover:scale-105" style={{ borderColor: NAVY, color: NAVY }}>
            Load More Properties <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── HOW IT WORKS ──────────────────────────────────────────────────────────────
function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4 md:px-8" style={{ backgroundColor: "#F8F9FA" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <SL text="Simple Process" />
          <ST>How It Works</ST>
          <Divider />
          <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
            From search to move-in in 4 easy steps. We handle the complexity so you don't have to.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px z-0" style={{ background: `linear-gradient(to right, ${AMBER}, ${NAVY})`, opacity: 0.25 }} />
          {HOW_STEPS.map(({ step, icon: Icon, title, body }, i) => (
            <div key={step} className="relative z-10 bg-white rounded-2xl p-7 flex flex-col items-center text-center gap-4 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-black text-white shadow" style={{ backgroundColor: i % 2 === 0 ? NAVY : AMBER }}>
                STEP {step}
              </div>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mt-2 shadow-md" style={{ backgroundColor: NAVY }}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-base" style={{ color: NAVY }}>{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── DESTINATIONS ──────────────────────────────────────────────────────────────
function DestinationsSection() {
  const [activeCountry, setActiveCountry] = useState("UK");
  const countries = ["UK","Ireland","Germany","Australia","Canada"];

  return (
    <section id="destinations" className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <SL text="Explore the World" />
          <ST>Top Student Destinations</ST>
          <Divider />
        </div>
        {/* Country tabs */}
        <div className="flex gap-2 justify-center flex-wrap mb-8">
          {countries.map((c) => (
            <button key={c} onClick={() => setActiveCountry(c)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 border"
              style={{
                backgroundColor: activeCountry === c ? NAVY : "#fff",
                borderColor: activeCountry === c ? NAVY : "#e2e8f0",
                color: activeCountry === c ? "#fff" : "#64748b",
              }}>
              <Globe2 className="w-3.5 h-3.5" />{c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {DESTINATIONS.map((d) => (
            <a key={d.city} href="#" className="group relative h-44 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
              <Image src={d.img} alt={d.city} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 16vw" />
              <div className="dest-overlay absolute inset-0" />
              <div className="absolute bottom-3 left-0 right-0 text-center">
                <div className="text-white font-bold text-sm">{d.city}</div>
                <div className="text-white/70 text-[10px] font-medium">{d.count} Properties</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ──────────────────────────────────────────────────────────────
function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-20 px-4 md:px-8" style={{ backgroundColor: NAVY }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <SL text="Student Stories" />
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">What Our Students Say</h2>
          <Divider light />
          <p className="text-white/50 max-w-xl mx-auto text-sm leading-relaxed">Trusted by 10,000+ students from 80+ countries.</p>
        </div>

        {/* Mobile carousel / Desktop grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.name} className="relative bg-white/5 border border-white/10 rounded-2xl p-7 flex flex-col gap-4 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 group">
              <Quote className="w-8 h-8 opacity-15 text-white absolute top-5 right-5 group-hover:opacity-35 transition-opacity" />
              <div className="flex gap-1">{Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="w-4 h-4" style={{ color: AMBER }} fill={AMBER} />)}</div>
              <p className="text-white/80 text-sm leading-relaxed italic flex-1">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ backgroundColor: t.bg }}>{t.avatar}</div>
                <div>
                  <div className="text-white font-bold text-sm">{t.name}</div>
                  <div className="text-white/50 text-xs">{t.university}</div>
                  <div className="flex items-center gap-1 text-white/40 text-[10px] mt-0.5"><MapPin className="w-2.5 h-2.5" />{t.loc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <div className="relative bg-white/5 border border-white/10 rounded-2xl p-7 flex flex-col gap-4">
            <div className="flex gap-1">{Array.from({ length: TESTIMONIALS[active].rating }).map((_, i) => <Star key={i} className="w-4 h-4" style={{ color: AMBER }} fill={AMBER} />)}</div>
            <p className="text-white/80 text-sm leading-relaxed italic">"{TESTIMONIALS[active].text}"</p>
            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ backgroundColor: TESTIMONIALS[active].bg }}>{TESTIMONIALS[active].avatar}</div>
              <div>
                <div className="text-white font-bold text-sm">{TESTIMONIALS[active].name}</div>
                <div className="text-white/50 text-xs">{TESTIMONIALS[active].university}</div>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-3 mt-4">
            <button onClick={() => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"><ChevronLeft className="w-4 h-4 text-white" /></button>
            <button onClick={() => setActive((a) => (a + 1) % TESTIMONIALS.length)} className="w-9 h-9 rounded-full flex items-center justify-center hover:brightness-110 transition-colors" style={{ backgroundColor: AMBER }}><ChevronRight className="w-4 h-4 text-white" /></button>
          </div>
        </div>

        {/* Trust score row */}
        <div className="mt-12 flex flex-wrap gap-6 justify-center">
          {[{ icon:Award,   label:"Trustpilot",     val:"4.8 / 5" },
            { icon:Star,    label:"Google Reviews",  val:"4.9 / 5" },
            { icon:Users,   label:"Students Helped", val:"10,000+" },
            { icon:Globe2,  label:"Countries",       val:"80+" }].map(({ icon: Icon, label, val }) => (
            <div key={label} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-5 py-3">
              <Icon className="w-5 h-5" style={{ color: AMBER }} />
              <div>
                <div className="text-white font-black text-base">{val}</div>
                <div className="text-white/50 text-xs">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PARTNER UNIVERSITIES MARQUEE ──────────────────────────────────────────────
function UniversitiesSection() {
  return (
    <section className="py-12 px-4 overflow-hidden border-y border-gray-100" style={{ backgroundColor: "#fff" }}>
      <div className="text-center mb-8">
        <p className="text-sm font-bold uppercase tracking-widest" style={{ color: "#94a3b8" }}>Accommodation near top universities</p>
      </div>
      <div className="relative overflow-hidden">
        <div className="flex gap-6 items-center" style={{ animation: "marquee 20s linear infinite", width: "max-content" }}>
          {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, i) => (
            <div key={i} className="flex-shrink-0 px-6 py-3 rounded-xl border border-gray-100 bg-gray-50 text-sm font-bold text-gray-400 hover:text-gray-700 hover:border-gray-200 transition-colors cursor-pointer whitespace-nowrap">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── BLOG ──────────────────────────────────────────────────────────────────────
function BlogSection() {
  return (
    <section id="blog" className="py-20 px-4 md:px-8" style={{ backgroundColor: "#F8F9FA" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <SL text="Resources & Guides" />
            <ST>Student Living Blog</ST>
            <Divider />
          </div>
          <a href="#" className="flex items-center gap-1.5 font-bold text-sm" style={{ color: AMBER }}>
            View all posts <ChevronRight className="w-4 h-4" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article key={post.title} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
              <div className="relative h-44 overflow-hidden">
                <Image src={post.img} alt={post.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width:768px) 100vw, 33vw" />
                <div className="dest-overlay absolute inset-0" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-white text-[10px] font-bold" style={{ backgroundColor: post.tagColor }}>{post.tag}</span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-bold text-gray-600">{post.readTime}</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-sm leading-snug mb-2 group-hover:underline" style={{ color: NAVY }}>{post.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: AMBER }}>
                  Read more <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ───────────────────────────────────────────────────────────────────────
function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <SL text="Got Questions?" />
          <ST>Frequently Asked Questions</ST>
          <Divider />
        </div>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-bold text-sm hover:bg-gray-50 transition-colors"
                style={{ color: NAVY }}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-black flex-shrink-0" style={{ backgroundColor: open === i ? AMBER : "#e2e8f0", color: open === i ? "white" : "#94a3b8" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {faq.q}
                </span>
                <ChevronDown className="w-4 h-4 flex-shrink-0 transition-transform duration-300" style={{ color: AMBER, transform: open === i ? "rotate(180deg)" : "rotate(0deg)" }} />
              </button>
              <div className="faq-body" style={{ maxHeight: open === i ? "200px" : "0px", opacity: open === i ? 1 : 0 }}>
                <p className="px-6 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-50 pt-3">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── REFERRAL BANNER ───────────────────────────────────────────────────────────
function ReferralBanner() {
  return (
    <section className="py-12 px-4 md:px-8" style={{ backgroundColor: "#FFF9EF" }}>
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border border-amber-100 rounded-2xl p-8 bg-white shadow-sm">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md" style={{ backgroundColor: AMBER }}>
            <Gift className="w-7 h-7 text-white" />
          </div>
          <div>
            <h3 className="font-black text-xl mb-1" style={{ color: NAVY }}>Refer a Friend & Earn £50</h3>
            <p className="text-gray-500 text-sm max-w-sm">Refer a fellow student to Room Scholars and earn £50 cash when they complete their booking. No limits on referrals!</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2 flex-shrink-0">
          <button className="flex items-center gap-2 text-white font-bold text-sm px-7 py-3.5 rounded-xl transition-all duration-200 hover:brightness-110 hover:scale-105 shadow-lg" style={{ backgroundColor: AMBER }}>
            <Zap className="w-4 h-4" /> Refer & Earn Now
          </button>
          <p className="text-xs text-gray-400">T&Cs apply. Referral paid on move-in.</p>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ───────────────────────────────────────────────────────────────────
function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", university: "", roomType: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  const inp = "input-amber-focus w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder:text-gray-300 font-medium transition-colors";

  return (
    <section id="contact" className="py-20 px-4 md:px-8" style={{ backgroundColor: "#F8F9FA" }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
        <div>
          <SL text="Get in Touch" />
          <ST>Enquire About a Property</ST>
          <Divider />
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            Have questions or ready to book? Fill in the form and our team will respond within 2 hours (business hours).
          </p>
          <div className="space-y-5 mb-8">
            {[
              { icon:Phone,   label:"Phone",    value:"+91 93158 20864",      href:"tel:+919315820864" },
              { icon:Mail,    label:"Email",    value:"hello@roomscholars.com", href:"mailto:hello@roomscholars.com" },
              { icon:MapPin,  label:"Office",   value:"London, United Kingdom", href:"#" },
              { icon:Clock,   label:"Hours",    value:"Mon–Sat: 9AM–8PM IST",  href:"#" },
            ].map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md flex-shrink-0 group-hover:scale-110 transition-transform" style={{ backgroundColor: NAVY }}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{label}</div>
                  <div className="font-bold text-sm group-hover:underline" style={{ color: NAVY }}>{value}</div>
                </div>
              </a>
            ))}
          </div>
          {/* Guarantee badges */}
          <div className="flex flex-wrap gap-3">
            {[
              { icon:BadgeCheck, text:"No Hidden Fees" },
              { icon:Lock,       text:"Free Cancellation" },
              { icon:Plane,      text:"No Visa No Pay" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-100 bg-white shadow-sm text-xs font-bold" style={{ color: NAVY }}>
                <Icon className="w-4 h-4" style={{ color: AMBER }} /> {text}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          {sent ? (
            <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
              <CheckCircle2 className="w-14 h-14" style={{ color: "#10b981" }} />
              <h3 className="text-xl font-bold" style={{ color: NAVY }}>Message Sent!</h3>
              <p className="text-gray-500 text-sm">Our team will reach out within 2 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-black text-lg mb-5" style={{ color: NAVY }}>Send an Enquiry</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input type="text" required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`${inp} pl-10`} />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input type="email" required placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={`${inp} pl-10`} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input type="tel" placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={`${inp} pl-10`} />
                </div>
                <div className="relative">
                  <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                  <input type="text" placeholder="Your university" value={form.university} onChange={(e) => setForm({ ...form, university: e.target.value })} className={`${inp} pl-10`} />
                </div>
              </div>
              <select value={form.roomType} onChange={(e) => setForm({ ...form, roomType: e.target.value })} className={`${inp} custom-select`}>
                <option value="">Preferred room type…</option>
                {ROOM_TYPES.slice(1).map((t) => <option key={t}>{t}</option>)}
              </select>
              <div className="relative">
                <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-300" />
                <textarea rows={4} required placeholder="Tell us what you're looking for…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inp} pl-10 resize-none`} />
              </div>
              <button type="submit" className="w-full flex items-center justify-center gap-2 text-white font-bold text-sm py-3.5 rounded-xl transition-all duration-200 hover:brightness-110 hover:scale-[1.01] shadow-lg" style={{ backgroundColor: AMBER }}>
                <Send className="w-4 h-4" /> Send Enquiry
              </button>
              <p className="text-center text-xs text-gray-400">
                <Lock className="w-3 h-3 inline mr-1" />Your information is secure and will never be shared.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── CTA BANNER ────────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section className="py-20 px-4 md:px-8 relative overflow-hidden" style={{ backgroundColor: NAVY }}>
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full opacity-[0.06]" style={{ backgroundColor: AMBER }} />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full opacity-[0.06]" style={{ backgroundColor: AMBER }} />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <SL text="Ready to Move In?" />
        <h2 className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight">Find Your Perfect<br />Student Home Today</h2>
        <p className="text-white/55 text-base mb-10 max-w-lg mx-auto leading-relaxed">
          Join 10,000+ students who found their ideal verified accommodation with Room Scholars.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="#properties" className="flex items-center gap-2 text-white font-bold text-sm px-8 py-4 rounded-xl transition-all duration-200 hover:brightness-110 hover:scale-105 shadow-xl" style={{ backgroundColor: AMBER }}>
            <Search className="w-4 h-4" /> Browse Properties
          </a>
          <a href="#contact" className="flex items-center gap-2 font-bold text-sm px-8 py-4 rounded-xl border-2 border-white/25 text-white hover:bg-white/10 transition-all duration-200">
            <Phone className="w-4 h-4" /> Talk to an Advisor
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ backgroundColor: NAVY3 }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="sm:col-span-2 lg:col-span-2">
          <Logo />
          <p className="text-white/45 text-sm leading-relaxed mt-4 mb-5 max-w-xs">
            Premium, verified student accommodation across London and the UK's top university cities.
          </p>
          <div className="flex gap-2 mb-5">
            {[{l:"f",t:"Facebook"},{l:"ig",t:"Instagram"},{l:"tw",t:"Twitter"},{l:"li",t:"LinkedIn"}].map((s) => (
              <a key={s.t} href="#" title={s.t} className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white/60 hover:text-white transition-all duration-200 hover:scale-110 hover:bg-white/20" style={{ backgroundColor:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)" }}>
                {s.l}
              </a>
            ))}
          </div>
          {/* Policy badges */}
          <div className="flex flex-wrap gap-2">
            {[{icon:BadgeCheck,text:"No Hidden Fees"},{icon:Plane,text:"No Visa No Pay"},{icon:Lock,text:"Free Cancellation"}].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold" style={{ backgroundColor:"rgba(229,142,38,0.12)", color:AMBER }}>
                <Icon className="w-3 h-3" />{text}
              </div>
            ))}
          </div>
        </div>

        {[
          { title:"Quick Links",      items: NAV_LINKS.map((n) => ({ label: n.label, href: n.href })) },
          { title:"Top Destinations", items: DESTINATIONS.map((d) => ({ label:`${d.city} (${d.count})`, href:"#" })) },
          { title:"Services",         items: [
            { label:"Property Listings",   href:"#" },
            { label:"Virtual Tours",       href:"#" },
            { label:"University Search",   href:"#" },
            { label:"Group Bookings",      href:"#" },
            { label:"Refer & Earn",        href:"#" },
            { label:"Blog & Guides",       href:"#" },
          ]},
        ].map((col) => (
          <div key={col.title}>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-5" style={{ color: AMBER }}>{col.title}</h4>
            <ul className="space-y-2.5">
              {col.items.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-white/50 text-sm hover:text-white transition-colors flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: AMBER }} />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/8 px-4 md:px-8 py-5" style={{ backgroundColor: "#000a17" }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/35">
          <p>© {new Date().getFullYear()} Room Scholars. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy Policy","Terms of Service","Cookie Policy","Sitemap"].map((l) => (
              <a key={l} href="#" className="hover:text-white/60 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── LIVE CHAT WIDGET ──────────────────────────────────────────────────────────
interface LiveChatProps {
  open: boolean;
  setOpen: (o: boolean) => void;
  msgs: Array<{ from: string; text: string }>;
  setMsgs: React.Dispatch<React.SetStateAction<Array<{ from: string; text: string }>>>;
}

function LiveChat({ open, setOpen, msgs, setMsgs }: LiveChatProps) {
  const [msg, setMsg] = useState("");

  const send = () => {
    if (!msg.trim()) return;
    setMsgs((prev) => [...prev,
      { from: "user", text: msg },
      { from: "bot",  text: "Thanks for reaching out! A member of our team will get back to you shortly. 🏠" },
    ]);
    setMsg("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
          <div className="px-4 py-3 flex items-center justify-between" style={{ backgroundColor: NAVY }}>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: AMBER }}>
                <Headphones className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-sm">Room Scholars</div>
                <div className="flex items-center gap-1 text-white/60 text-[10px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />Online · Typically replies in 5 min
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors"><X className="w-4 h-4" /></button>
          </div>
          <div className="p-4 h-52 overflow-y-auto space-y-3 bg-gray-50">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[75%] rounded-xl px-3 py-2 text-xs ${m.from === "user" ? "text-white" : "bg-white text-gray-700 border border-gray-100"}`}
                  style={{ backgroundColor: m.from === "user" ? AMBER : undefined }}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-gray-100 flex gap-2">
            <input value={msg} onChange={(e) => setMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
              className="flex-1 text-xs px-3 py-2 rounded-lg border border-gray-200 outline-none" placeholder="Type a message…" />
            <button onClick={send} className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: AMBER }}>
              <Send className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
        style={{ backgroundColor: NAVY }}
      >
        {open ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
        {!open && <span className="absolute top-0 right-0 w-4 h-4 rounded-full text-[9px] font-black text-white flex items-center justify-center" style={{ backgroundColor: AMBER }}>1</span>}
      </button>
    </div>
  );
}

interface CheckoutModalProps {
  property: any;
  onClose: () => void;
  onSuccess: (bookingDetails: any) => void;
}

function CheckoutModal({ property, onClose, onSuccess }: CheckoutModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [roomType, setRoomType] = useState(property.roomType || "");
  const [duration, setDuration] = useState("44 Weeks (Standard Academic Year)");
  const [loading, setLoading] = useState(false);
  const [showSimulator, setShowSimulator] = useState(false);
  const [simError, setSimError] = useState("");
  const [orderData, setOrderData] = useState<any>(null);

  // Dynamic Razorpay script load
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setLoading(true);
    setSimError("");

    try {
      const depositGbp = 99;
      const depositInr = 9900;

      // 1. Call server API to create Order
      const res = await fetch("/api/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: depositInr, currency: "INR" }),
      });

      if (!res.ok) throw new Error("Could not initialize payment order.");
      const order = await res.json();
      setOrderData(order);

      // Check if it's a real order or mock
      const isRealRazorpayAvailable =
        typeof window !== "undefined" &&
        (window as any).Razorpay &&
        process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID &&
        !order.isMock;

      if (isRealRazorpayAvailable) {
        // Run REAL Razorpay checkout
        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          amount: order.amount,
          currency: order.currency,
          name: "Room Scholars",
          description: `Reservation Deposit for ${property.name}`,
          image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=100&q=80",
          order_id: order.id,
          prefill: { name, email, contact: phone },
          theme: { color: "#001A3F" },
          handler: function (response: any) {
            onSuccess({
              property,
              name,
              email,
              phone,
              roomType,
              duration,
              amountGbp: depositGbp,
              amountInr: depositInr,
              orderId: order.id,
              paymentId: response.razorpay_payment_id || `pay_real_${Math.random().toString(36).substring(2, 10)}`,
              reference: `RS-BK-${Math.floor(100000 + Math.random() * 900000)}`,
            });
          },
          modal: {
            ondismiss: function () {
              setLoading(false);
            },
          },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } else {
        // Trigger high-fidelity Razorpay Simulator
        setTimeout(() => {
          setLoading(false);
          setShowSimulator(true);
        }, 600);
      }
    } catch (err: any) {
      console.error(err);
      setSimError(err.message || "An error occurred. Please try again.");
      setLoading(false);
    }
  };

  const handleSimulateSuccess = () => {
    setLoading(true);
    setShowSimulator(false);

    // Simulate database write delay
    setTimeout(() => {
      onSuccess({
        property,
        name,
        email,
        phone,
        roomType,
        duration,
        amountGbp: 99,
        amountInr: 9900,
        orderId: orderData?.id || `order_mock_${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
        paymentId: `pay_mock_${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
        reference: `RS-BK-${Math.floor(100000 + Math.random() * 900000)}`,
      });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/60 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col md:flex-row max-h-[90vh]">
        {/* Left Side: Property details preview */}
        <div className="w-full md:w-5/12 relative text-white flex flex-col justify-end p-6 min-h-[220px] md:min-h-auto">
          <Image src={property.img} alt={property.name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001230]/95 via-[#001230]/75 to-transparent z-10" />
          <div className="relative z-20 flex flex-col gap-2">
            <span className="self-start px-2.5 py-1 rounded-full text-white text-[10px] font-bold shadow-lg" style={{ backgroundColor: property.tagColor }}>{property.tag}</span>
            <h3 className="text-xl font-black leading-snug">{property.name}</h3>
            <div className="flex items-center gap-1.5 text-xs text-white/70">
              <MapPin className="w-3.5 h-3.5" style={{ color: AMBER }} /> {property.location}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-white/90" style={{ color: AMBER }}>
              <TrendingUp className="w-3.5 h-3.5 animate-pulse" /> {property.walkToUni}
            </div>
            <div className="border-t border-white/10 pt-3 mt-1 flex justify-between items-center text-xs">
              <span>Weekly Rent</span>
              <span className="text-lg font-black text-white">£{property.price}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Form & Payment Summary */}
        <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between overflow-y-auto relative">
          {/* Close button */}
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 transition-colors p-2 hover:bg-gray-100 rounded-full z-10 cursor-pointer"><X className="w-5 h-5" /></button>

          {showSimulator ? (
            /* Razorpay Simulator UI */
            <div className="flex flex-col items-center justify-center text-center py-6 h-full gap-5">
              <div className="w-full bg-[#001A3F] text-white p-5 rounded-2xl flex flex-col gap-3 items-center shadow-lg relative overflow-hidden">
                <div className="absolute top-2 right-2 bg-amber-500 text-[9px] text-white font-black px-2 py-0.5 rounded-full uppercase tracking-wider">Test Mode</div>
                <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center shadow-md">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-[10px] text-white/50 uppercase tracking-widest font-bold">Paying To</div>
                  <div className="font-black text-base text-white tracking-wide">Room Scholars</div>
                </div>
                <div className="border-t border-white/10 w-full pt-3 flex justify-between items-center text-xs text-white/80">
                  <span>Booking Reserve Deposit</span>
                  <span className="font-black text-base text-white">₹9,900.00 <span className="text-[10px] text-white/50 font-normal">INR (£99)</span></span>
                </div>
              </div>

              <div className="w-full flex flex-col gap-2">
                <p className="text-xs text-gray-500 font-bold mb-2 uppercase tracking-widest">Select simulated outcome:</p>
                <button
                  type="button"
                  onClick={handleSimulateSuccess}
                  className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-sm shadow-md transition-all hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" /> Simulate Successful Payment
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSimError("Simulated payment transaction failed. You can re-attempt.");
                    setShowSimulator(false);
                  }}
                  className="w-full py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-bold text-sm shadow-md transition-all hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Info className="w-4 h-4" /> Simulate Payment Failure
                </button>
                <button
                  type="button"
                  onClick={() => setShowSimulator(false)}
                  className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-xl font-bold text-xs transition-all cursor-pointer"
                >
                  Cancel & Edit Form
                </button>
              </div>
              <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1.5"><Lock className="w-3.5 h-3.5 text-amber-500" /> Secure test gateway simulated directly.</p>
            </div>
          ) : loading ? (
            /* Loading Spinner */
            <div className="flex flex-col items-center justify-center text-center py-12 h-full gap-4">
              <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <h3 className="font-bold text-lg text-[#001A3F] mt-2">Connecting Secure Checkout</h3>
              <p className="text-gray-400 text-xs max-w-xs mx-auto">Please wait while we initialize the Razorpay payment gateway and generate your secure booking token...</p>
            </div>
          ) : (
            /* Main Form */
            <form onSubmit={handlePay} className="flex flex-col gap-5 justify-between h-full">
              <div>
                <h3 className="font-black text-xl text-[#001A3F] mb-1">Confirm & Secure Room</h3>
                <p className="text-gray-400 text-xs mb-5">Fill in student details to initiate your one-click booking reservation deposit.</p>

                {simError && (
                  <div className="bg-rose-50 border border-rose-100 text-rose-600 text-xs p-3.5 rounded-xl font-semibold mb-4 flex items-center gap-2">
                    <Info className="w-4 h-4 flex-shrink-0" /> {simError}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1"><User className="w-3 h-3 text-amber-600" /> Student Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-amber-500 font-semibold"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1"><Mail className="w-3 h-3 text-amber-600" /> Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john.doe@university.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-amber-500 font-semibold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1"><Phone className="w-3 h-3 text-amber-600" /> Contact Phone</label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-amber-500 font-semibold"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1"><Clock className="w-3 h-3 text-amber-600" /> Stay Duration</label>
                      <select
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-amber-500 font-bold bg-white"
                      >
                        <option>44 Weeks (Standard Academic Year)</option>
                        <option>51 Weeks (Full Calendar Year)</option>
                        <option>12 Weeks (Short Stay/Summer)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1"><Home className="w-3 h-3 text-amber-600" /> Room Selection</label>
                    <select
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-amber-500 font-bold bg-white"
                    >
                      <option value="">Choose room layout…</option>
                      <option>Standard En-suite Room</option>
                      <option>Premium Studio Deluxe</option>
                      <option>Shared Multi-bed Flat</option>
                      <option>1-Bed Fully Independent Apartment</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t border-gray-100 pt-4 flex flex-col gap-4">
                <div className="flex justify-between items-center bg-[#FFF9EF] p-4 rounded-2xl border border-amber-100 text-xs">
                  <div>
                    <div className="font-bold text-gray-700 flex items-center gap-1"><Gift className="w-3.5 h-3.5 text-amber-500" /> Booking Reservation Deposit</div>
                    <div className="text-[10px] text-gray-400 mt-0.5 font-medium">Fully refundable upon arrival or matching deposit.</div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-base text-[#001A3F]">£99</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">₹9,900 INR</div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 hover:brightness-110 text-white rounded-xl font-bold text-sm shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  style={{ backgroundColor: AMBER }}
                >
                  <Building2 className="w-4 h-4" /> Pay Reservation Deposit via Razorpay
                </button>

                <div className="flex items-center justify-center gap-4 text-[10px] text-gray-400 text-center">
                  <span className="flex items-center gap-1"><Lock className="w-3 h-3 text-emerald-500" /> SSL Encrypted</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><BadgeCheck className="w-3 h-3 text-emerald-500" /> No Visa No Pay Refund Guarantee</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

interface SuccessModalProps {
  booking: any;
  onClose: () => void;
  onOpenSupport: (userMsg: string, botReply: string) => void;
}

function SuccessModal({ booking, onClose, onOpenSupport }: SuccessModalProps) {
  const printReceipt = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleSupportChat = () => {
    const userMsg = `Hi! My booking reference is ${booking.reference}. I have paid my £99 reservation deposit for ${booking.property.name}. Can you help me with the tenancy agreement?`;
    const botReply = `Congratulations on reserving your room! 🎉 I see your payment of £99 (Ref: ${booking.reference}) was successfully processed for ${booking.property.name}. I'm notifying our housing specialist who will email you the tenancy contract and document upload portal link within the next 30 minutes! 🏠`;
    onOpenSupport(userMsg, botReply);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/60 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 md:p-8 flex flex-col items-center gap-6 border border-gray-100 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 transition-colors p-2 hover:bg-gray-100 rounded-full z-10 cursor-pointer"><X className="w-5 h-5" /></button>

        {/* Dynamic Success Checkmark Ripple */}
        <div className="relative w-20 h-20 flex items-center justify-center mb-1">
          <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-30" />
          <div className="absolute inset-2 bg-emerald-100 rounded-full animate-pulse" />
          <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center relative z-10 shadow-lg shadow-emerald-500/30">
            <Check className="w-8 h-8 text-white stroke-[3.5]" />
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-black text-[#001A3F] leading-tight">Booking Reserved!</h3>
          <p className="text-gray-400 text-xs mt-1">Your reservation deposit was successfully processed securely.</p>
        </div>

        {/* Ticket styled Receipt */}
        <div className="w-full bg-[#F8F9FA] rounded-2xl border border-gray-100 shadow-inner p-5 flex flex-col gap-4 relative overflow-hidden">
          {/* Ticket jagged punchholes */}
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border border-gray-100" />
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border border-gray-100" />

          <div className="border-b border-gray-200 border-dashed pb-3 flex justify-between items-center text-xs">
            <div>
              <div className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Booking Reference</div>
              <div className="font-black text-sm text-[#001A3F] tracking-wide">{booking.reference}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Payment ID</div>
              <div className="font-semibold text-gray-600 font-mono text-[10px]">{booking.paymentId}</div>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-400">Accomodation:</span>
              <span className="font-bold text-[#001A3F]">{booking.property.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Room Category:</span>
              <span className="font-bold text-[#001A3F]">{booking.roomType || booking.property.roomType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Student Booked:</span>
              <span className="font-bold text-gray-700">{booking.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Stay Duration:</span>
              <span className="font-bold text-gray-700">{booking.duration}</span>
            </div>
          </div>

          <div className="border-t border-gray-200 border-dashed pt-3 mt-1 flex justify-between items-center">
            <div>
              <span className="text-xs text-gray-400 font-bold">Amount Paid (Deposit)</span>
            </div>
            <div className="text-right">
              <span className="text-xl font-black text-emerald-600">£{booking.amountGbp}</span>
              <span className="block text-[9px] text-gray-400 -mt-0.5">₹{booking.amountInr} INR (Test Mode)</span>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col gap-2 mt-2">
          <button
            onClick={handleSupportChat}
            className="w-full py-4 bg-[#001A3F] hover:bg-[#001230] text-white rounded-xl font-bold text-xs shadow-md transition-all hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-amber-500 fill-amber-500" /> Discuss Next Steps on Live Chat
          </button>
          <div className="grid grid-cols-2 gap-2 w-full">
            <button
              onClick={printReceipt}
              className="py-3 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-xl font-bold text-xs border border-gray-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" /> Print Receipt
            </button>
            <button
              onClick={onClose}
              className="py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl font-bold text-xs transition-all cursor-pointer"
            >
              Close Window
            </button>
          </div>
        </div>

        <p className="text-[9px] text-gray-400 text-center max-w-[280px]">
          We have emailed a carbon copy of this receipt and your student room confirmation details to <span className="font-bold text-gray-600">{booking.email}</span>.
        </p>
      </div>
    </div>
  );
}

// ─── PAGE ──────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [successBooking, setSuccessBooking] = useState<any>(null);

  // Live Chat States lifted up
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMsgs, setChatMsgs] = useState([
    { from: "bot", text: "Hi! 👋 How can we help you find your perfect student room today?" }
  ]);

  const triggerSupportMessage = (text: string, botResponse?: string) => {
    setChatMsgs((prev) => [
      ...prev,
      { from: "user", text },
      ...(botResponse ? [{ from: "bot", text: botResponse }] : [])
    ]);
    setIsChatOpen(true);
  };

  return (
    <main>
      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <WhyChooseSection />
      <FeaturedProperties onBookProperty={setSelectedProperty} />
      <HowItWorksSection />
      <DestinationsSection />
      <UniversitiesSection />
      <TestimonialsSection />
      <BlogSection />
      <FAQSection />
      <ReferralBanner />
      <ContactSection />
      <CTABanner />
      <Footer />
      <LiveChat open={isChatOpen} setOpen={setIsChatOpen} msgs={chatMsgs} setMsgs={setChatMsgs} />

      {/* Razorpay Checkout Modal */}
      {selectedProperty && (
        <CheckoutModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onSuccess={(bookingDetails) => {
            setSelectedProperty(null);
            setSuccessBooking(bookingDetails);
          }}
        />
      )}

      {/* Booking Success Receipt Modal */}
      {successBooking && (
        <SuccessModal
          booking={successBooking}
          onClose={() => setSuccessBooking(null)}
          onOpenSupport={(msg, reply) => {
            setSuccessBooking(null);
            triggerSupportMessage(msg, reply);
          }}
        />
      )}
    </main>
  );
}
