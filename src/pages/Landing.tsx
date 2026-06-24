import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase'
import { 
  Search, Archive, ShieldCheck, FileText, 
  Wrench, FolderTree, XCircle, CheckCircle2, 
  Menu, X, ArrowRight, Sparkles, BellRing, 
  Smartphone, PlusCircle,
  ChevronDown, Lock, Mail, KeyRound, Users, 
  Home as HomeIcon, Tag, Cpu, Briefcase, Send
} from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Typewriter effect state
  const [displayText, setDisplayText] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Feedback form state
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackEmail, setFeedbackEmail] = useState('');
  const [feedbackSuggestion, setFeedbackSuggestion] = useState('');
  const [isFeedbackSubmitted, setIsFeedbackSubmitted] = useState(false);

  const placeholders = [
    "Find my refrigerator warranty...",
    "Show AC service history...",
    "Locate washing machine invoice..."
  ];

  // Initial load animation
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Typewriter effect logic
  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentString = placeholders[placeholderIndex];
      
      if (!isDeleting) {
        setDisplayText(currentString.substring(0, displayText.length + 1));
        if (displayText === currentString) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentString.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
        }
      }
    }, isDeleting ? 30 : 60);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, placeholderIndex]);

  const handleFeedbackSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault()
  
    if (!feedbackSuggestion.trim()) return
  
    const { error } = await supabase
      .from('feedback')
      .insert({
        name: feedbackName || null,
        email: feedbackEmail || null,
        suggestion: feedbackSuggestion,
      })
  
    if (error) {
      console.error(error)
      return
    }
  
    setIsFeedbackSubmitted(true)
  
    setFeedbackName('')
    setFeedbackEmail('')
    setFeedbackSuggestion('')
  }

  const faqs = [
    {
    question: "Why should I use Archivo?",
    answer:
    "Most appliance warranties, invoices, manuals, and service records are scattered across emails, folders, WhatsApp chats, and paper files. Archivo keeps everything organized in one place so you can find it instantly when you need it."
    },
    {
    question: "What can I store in Archivo today?",
    answer:
    "You can currently store appliances, warranty information, invoices, manuals, receipts, maintenance records, and other important home-related documents."
    },
    {
    question: "Is Archivo free to use?",
    answer:
    "Yes. Archivo is currently available as a beta product and can be used for free while we continue building new features."
    },
    {
    question: "Will I lose my documents if my device breaks?",
    answer:
    "No. Your data is stored securely in the cloud, so you can access it from any device after signing in to your account."
    },
    {
    question: "Can I edit or delete appliances later?",
    answer:
    "Yes. You can update appliance information, upload additional documents, add maintenance records, or remove appliances whenever needed."
    },
    {
    question: "What features are coming next?",
    answer:
    "We're currently working on email reminders, password recovery, family sharing, support for multiple homes, and smarter maintenance tracking."
    }
    ]
    ;

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-[#1d1d1f] font-sans selection:bg-[#0066cc]/20 relative overflow-hidden">
      
      {/* Ambient Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none flex justify-center overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-400/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-orange-400/5 blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 bg-[#fbfbfd]/80 backdrop-blur-2xl border-b border-gray-200/50 transition-all duration-700 ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2.5 cursor-pointer group">
              <div className="bg-gradient-to-br from-[#0066cc] to-[#004499] p-1.5 rounded-lg group-hover:scale-105 transition-transform duration-300 shadow-sm">
                <Archive className="h-5 w-5 text-white" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-xl tracking-tight text-[#1d1d1f]">Archivo</span>
                <span className="px-2 py-0.5 text-[11px] font-semibold tracking-wide bg-blue-500/10 text-[#0066cc] rounded-full border border-blue-500/20 uppercase">
                  Beta
                </span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#available-today" className="text-sm font-medium text-[#86868b] hover:text-[#1d1d1f] transition-colors">
                Available Today
              </a>
              <a href="#coming-soon" className="text-sm font-medium text-[#86868b] hover:text-[#1d1d1f] transition-colors">
                Coming Soon
              </a>
              <a href="#how-it-works" className="text-sm font-medium text-[#86868b] hover:text-[#1d1d1f] transition-colors">
                How it Works
              </a>
              <a href="#feedback" className="text-sm font-medium text-[#0066cc] hover:text-[#004499] transition-colors">
                Suggest a Feature
              </a>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-[#1d1d1f] transition-transform duration-300 active:scale-90">
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden absolute w-full bg-[#fbfbfd]/95 backdrop-blur-3xl border-b border-gray-200/50 px-6 overflow-hidden transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'max-h-60 py-4 opacity-100' : 'max-h-0 py-0 opacity-0'}`}>
          <div className="flex flex-col gap-4">
            <a href="#available-today" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium text-[#86868b] hover:text-[#1d1d1f]">Available Today</a>
            <a href="#coming-soon" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium text-[#86868b] hover:text-[#1d1d1f]">Coming Soon</a>
            <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium text-[#86868b] hover:text-[#1d1d1f]">How it Works</a>
            <a href="#feedback" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-medium text-[#0066cc]">Suggest a Feature</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className={`pt-48 pb-16 px-6 lg:px-8 max-w-7xl mx-auto text-center transition-all duration-1000 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100/80 text-[#0066cc] text-xs font-semibold tracking-wide uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0066cc] animate-pulse"></span>
            Early Access Beta Live
          </div>
          
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tighter mb-6 text-balance bg-gradient-to-br from-[#1d1d1f] via-[#1d1d1f] to-[#86868b] bg-clip-text text-transparent pb-2">
            Your Home's <br className="hidden md:block" /> Memory System
          </h1>
          
          <p className="text-xl md:text-2xl text-[#86868b] max-w-2xl mx-auto mb-12 tracking-tight text-balance leading-relaxed font-medium">
            Keep appliances, warranties, invoices, manuals and maintenance records organized in one secure place.
          </p>
          
          {/* THE ONLY CTA ON THE ENTIRE PAGE */}
          <div className="flex items-center justify-center group">
            <button 
              onClick={() => navigate('/login')}
              className="relative overflow-hidden w-full sm:w-auto bg-[#1d1d1f] hover:bg-black text-white text-lg font-medium px-12 py-4 rounded-full transition-all duration-300 shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.2)] hover:-translate-y-1 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </div>
        </section>

        {/* Search Demonstration Section */}
        <section className={`py-8 px-6 lg:px-8 max-w-4xl mx-auto transition-all duration-1000 delay-300 transform ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="relative group cursor-text">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-indigo-400/20 to-purple-400/20 blur-3xl rounded-full transition-all duration-700 opacity-50 group-hover:opacity-100 group-hover:scale-105"></div>
            <div className="relative bg-white/80 backdrop-blur-xl rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/60 p-4 flex items-center transition-transform duration-500 hover:scale-[1.02]">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-3 rounded-full mr-4 text-[#1d1d1f] shadow-inner border border-gray-200/50 group-hover:text-[#0066cc] transition-colors duration-300">
                <Search className="h-6 w-6" />
              </div>
              <div className="flex-1 overflow-hidden flex items-center">
                <p className="text-lg md:text-xl text-[#1d1d1f] font-medium truncate">
                  {displayText}
                  <span className="inline-block w-0.5 h-6 bg-[#0066cc] ml-1 animate-pulse align-middle"></span>
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-1 ml-4 pr-4 text-sm font-semibold text-[#86868b] border-l border-gray-200 pl-6">
                <kbd className="bg-gray-100 px-2 py-1 rounded-md shadow-sm border border-gray-200">⌘</kbd>
                <kbd className="bg-gray-100 px-2 py-1 rounded-md shadow-sm border border-gray-200">K</kbd>
              </div>
            </div>
          </div>
        </section>

        {/* Live Beta Notice Banner */}
        <section className="py-12 px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-blue-500/10 via-indigo-500/5 to-purple-500/10 border border-blue-500/20 rounded-3xl p-6 md:p-8 text-center backdrop-blur-sm">
            <p className="text-base md:text-lg text-[#1d1d1f] font-medium max-w-3xl mx-auto">
              <span className="font-semibold text-[#0066cc]">Notice:</span> Archivo is currently in early beta. We are actively building and shipping new features every week based directly on user feedback.
            </p>
          </div>
        </section>

        {/* Section: Available Today */}
        <section id="available-today" className="pt-20 pb-16 px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter mb-4">Available Today</h2>
            <p className="text-lg text-[#86868b] font-medium">Core features fully operational and ready for your home.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: Archive, title: "Appliance Management", desc: "Track all household appliances, serial numbers, and purchase dates in one clean dashboard." },
              { icon: ShieldCheck, title: "Warranty Tracking", desc: "Log active warranties and instantly see how many days of coverage you have remaining." },
              { icon: FileText, title: "Document Storage", desc: "A secure cloud vault to upload paper invoices, digital receipts, and PDF user manuals." },
              { icon: Wrench, title: "Maintenance Records", desc: "Keep a complete, chronological service and repair history for every major home asset." },
              { icon: FolderTree, title: "Search & Organization", desc: "Tag, categorize, and instantly pull up any document using our lightning-fast search." },
              { icon: Lock, title: "Secure Login", desc: "Password-protected workspaces utilizing advanced modern encryption standards." }
            ].map((feature, i) => (
              <div key={i} className="group bg-white/80 backdrop-blur-lg p-8 rounded-[2rem] shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1">
                <div className="h-14 w-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-[#0066cc] border border-blue-100/50 group-hover:scale-110 transition-transform duration-500">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold mb-3 tracking-tight text-[#1d1d1f]">{feature.title}</h3>
                <p className="text-[#86868b] leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bento Box Deep Dive Section */}
        <section className="py-12 px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            <div className="md:col-span-2 bg-gradient-to-br from-white to-gray-50 rounded-[2.5rem] p-10 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 overflow-hidden relative group">
              <div className="relative z-10 max-w-sm">
                <h3 className="text-2xl font-semibold mb-3 tracking-tight">The Global Vault</h3>
                <p className="text-[#86868b] leading-relaxed font-medium">Every receipt, manual, and warranty card safely stored in the cloud, accessible whenever you need it.</p>
              </div>
              <FolderTree className="absolute -bottom-10 -right-10 h-64 w-64 text-blue-50 opacity-50 group-hover:scale-110 transition-transform duration-700" />
            </div>

            <div className="bg-[#1d1d1f] text-white rounded-[2.5rem] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] overflow-hidden relative flex flex-col justify-between">
              <div>
                <span className="px-2.5 py-1 text-xs font-semibold bg-white/10 text-gray-300 rounded-full uppercase tracking-wider">
                  Active Build
                </span>
                <h3 className="text-xl font-semibold mt-4 mb-2 tracking-tight">Built for Speed</h3>
                <p className="text-gray-400 leading-relaxed font-medium text-sm">Minimalist interfaces designed to get you your documents in seconds, not minutes.</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-blue-400 font-mono">
                <span className="inline-block w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
                v0.8.4-beta live
              </div>
            </div>
          </div>
        </section>

        {/* Section: Coming Soon */}
        <section id="coming-soon" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-200/50">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter mb-4">Coming Soon</h2>
            <p className="text-lg text-[#86868b] font-medium max-w-2xl mx-auto">
              We're actively developing the next generation of features. Here is what is on our immediate shipping roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
  { icon: Mail, title: "Email Warranty Reminders" },
  { icon: KeyRound, title: "Password Recovery" },
  { icon: Users, title: "Family Sharing" },
  { icon: HomeIcon, title: "Multiple Homes" },
  { icon: Smartphone, title: "Dedicated Mobile App" },
  { icon: Cpu, title: "AI Receipt Scanning" },
  { icon: Briefcase, title: "Service Provider Recs" }
].map((item, i) => (
              <div 
                key={i} 
                className="bg-white/40 border border-gray-200/60 rounded-3xl p-6 flex items-center justify-between opacity-60 hover:opacity-90 transition-opacity duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-gray-100 text-[#86868b]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="font-semibold text-[#1d1d1f] tracking-tight">{item.title}</span>
                </div>
                <span className="text-[11px] font-medium px-2.5 py-1 bg-gray-200/60 text-[#86868b] rounded-full shrink-0">
                  Coming Soon
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* How it Works Section */}
        <section id="how-it-works" className="py-20 px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-200/50">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter mb-4">How Archivo Works</h2>
            <p className="text-lg text-[#86868b] font-medium">Three steps to total household organization.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

            <div className="relative text-center group">
              <div className="h-24 w-24 mx-auto bg-white border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.04)] rounded-full flex items-center justify-center mb-6 relative z-10 group-hover:-translate-y-1 transition-transform duration-300">
                <PlusCircle className="h-10 w-10 text-[#0066cc]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">1. Add an Asset</h3>
              <p className="text-[#86868b] font-medium px-4">Upload a receipt or manually enter appliance info in under a minute.</p>
            </div>

            <div className="relative text-center group">
              <div className="h-24 w-24 mx-auto bg-white border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.04)] rounded-full flex items-center justify-center mb-6 relative z-10 group-hover:-translate-y-1 transition-transform duration-300">
                <FolderTree className="h-10 w-10 text-[#0066cc]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">2. Store Securely</h3>
              <p className="text-[#86868b] font-medium px-4">We safely vault your manuals, categorize the unit, and calculate expiration dates.</p>
            </div>

            <div className="relative text-center group">
              <div className="h-24 w-24 mx-auto bg-white border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.04)] rounded-full flex items-center justify-center mb-6 relative z-10 group-hover:-translate-y-1 transition-transform duration-300">
                <ShieldCheck className="h-10 w-10 text-[#0066cc]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">3. Instant Access</h3>
              <p className="text-[#86868b] font-medium px-4">Search instantly from any device whenever you need your warranty or serial number.</p>
            </div>
          </div>
        </section>

        {/* Problem / Solution Section */}
        <section className="py-20 px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-[#f5f5f7]/80 backdrop-blur-md rounded-[2.5rem] p-10 md:p-14 border border-gray-200/50 hover:bg-[#f5f5f7] transition-colors duration-500">
              <div className="text-sm font-bold tracking-widest text-[#86868b] uppercase mb-4">Before Archivo</div>
              <h3 className="text-3xl font-semibold mb-10 tracking-tight">The Scattered Reality</h3>
              <ul className="space-y-8">
                {[
                  "Searching through endless emails",
                  "Lost paper invoices in messy drawers",
                  "Missed warranties and expired coverage",
                  "Forgotten service records for ACs and heaters"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-5 group">
                    <div className="bg-red-100/50 p-2 rounded-full group-hover:scale-110 transition-transform duration-300">
                      <XCircle className="h-6 w-6 text-red-500 shrink-0" />
                    </div>
                    <span className="text-lg text-[#1d1d1f] font-medium opacity-80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 group">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-100/40 via-indigo-50/20 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
              
              <div className="text-sm font-bold tracking-widest text-[#0066cc] uppercase mb-4 relative z-10">With Archivo</div>
              <h3 className="text-3xl font-semibold mb-10 tracking-tight relative z-10">The Organized Home</h3>
              <ul className="space-y-8 relative z-10">
                {[
                  "Everything organized in one dashboard",
                  "Easy global search for instant answers",
                  "Centralized records stored securely in the cloud",
                  "Less stress, total peace of mind"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-5 group/item">
                    <div className="bg-blue-50 p-2 rounded-full">
                      <CheckCircle2 className="h-6 w-6 text-[#0066cc] shrink-0" />
                    </div>
                    <span className="text-lg text-[#1d1d1f] font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Feedback Section */}
        <section id="feedback" className="py-24 px-6 lg:px-8 max-w-2xl mx-auto">
          <div className="bg-white border border-gray-200/80 rounded-[2.5rem] p-10 md:p-12 shadow-[0_10px_40px_rgb(0,0,0,0.04)] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-orange-400"></div>
            
            <div className="text-center mb-8">
              <h2 className="text-3xl font-semibold tracking-tight mb-2">Have a suggestion?</h2>
              <p className="text-[#86868b] font-medium text-sm md:text-base">
                Tell us what would make Archivo more useful for your home. We're building this for you.
              </p>
            </div>

            {isFeedbackSubmitted ? (
              <div className="py-12 text-center space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-semibold tracking-tight">Thank you for helping shape Archivo.</h3>
                <p className="text-[#86868b] text-sm">Your default email client has been opened to submit your feedback directly to the founders.</p>
                <button 
                  onClick={() => setIsFeedbackSubmitted(false)}
                  className="text-xs font-semibold text-[#0066cc] hover:underline pt-4 block mx-auto"
                >
                  Submit another suggestion
                </button>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#86868b] mb-1.5">Name (Optional)</label>
                    <input 
                      type="text" 
                      value={feedbackName} 
                      onChange={(e) => setFeedbackName(e.target.value)}
                      placeholder="Sarah Connor" 
                      className="w-full px-4 py-3 bg-[#f5f5f7] border border-transparent focus:border-gray-300 rounded-xl text-sm focus:outline-none focus:bg-white transition-all font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#86868b] mb-1.5">Email (Optional)</label>
                    <input 
                      type="email" 
                      value={feedbackEmail} 
                      onChange={(e) => setFeedbackEmail(e.target.value)}
                      placeholder="s.m.vedanth14@gmail.com" 
                      className="w-full px-4 py-3 bg-[#f5f5f7] border border-transparent focus:border-gray-300 rounded-xl text-sm focus:outline-none focus:bg-white transition-all font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#86868b] mb-1.5">Your Suggestion *</label>
                  <textarea 
                    required
                    rows={4}
                    value={feedbackSuggestion}
                    onChange={(e) => setFeedbackSuggestion(e.target.value)}
                    placeholder="It would be amazing if Archivo could automatically remind me to clean my HVAC filters every 3 months..." 
                    className="w-full px-4 py-3 bg-[#f5f5f7] border border-transparent focus:border-gray-300 rounded-xl text-sm focus:outline-none focus:bg-white transition-all resize-none font-medium"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#0066cc] hover:bg-[#0055b3] text-white font-medium py-3.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Feedback
                </button>
              </form>
            )}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-6 lg:px-8 max-w-3xl mx-auto border-t border-gray-200/50">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold tracking-tighter mb-2">Beta FAQ</h2>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 hover:border-gray-200"
              >
                <button 
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none cursor-pointer"
                >
                  <span className="font-semibold text-base md:text-lg">{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 text-[#86868b] transition-transform duration-300 shrink-0 ${activeFaq === index ? 'rotate-180' : ''}`} />
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${activeFaq === index ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-[#86868b] font-medium text-sm md:text-base leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-24 px-6 lg:px-8 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-6 bg-gradient-to-r from-gray-900 to-gray-500 bg-clip-text text-transparent">
            Everything your home needs to remember.
          </h2>
          <p className="text-xl text-[#86868b] leading-relaxed max-w-3xl mx-auto font-medium">
            Your home is your largest investment, yet its critical information is often scattered in drawers and lost emails. 
            Join our early beta and help us build the ultimate central memory system for your household.
          </p>
        </section>

        {/* Final CTA Section (Simplified) */}
        <section className="py-24 px-6 lg:px-8 text-center bg-gradient-to-b from-transparent to-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-4">
              Ready to organize your home?
            </h2>
            <p className="text-xl text-[#86868b] font-medium">
              Get started above.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-gray-100 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center justify-center gap-3">
          <div className="flex items-center gap-2 mb-1">
            <Archive className="h-5 w-5 text-[#86868b]" />
            <span className="font-semibold text-lg text-[#1d1d1f] tracking-tight">Archivo</span>
            <span className="text-[10px] bg-gray-100 text-[#86868b] font-mono px-1.5 py-0.5 rounded">BETA</span>
          </div>
          <p className="text-sm font-medium text-[#86868b]">
            The memory system for your home.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-3">
             <a href="#available-today" className="text-sm text-[#86868b] hover:text-[#1d1d1f] transition-colors">Available Today</a>
             <a href="#coming-soon" className="text-sm text-[#86868b] hover:text-[#1d1d1f] transition-colors">Roadmap</a>
             <a href="#how-it-works" className="text-sm text-[#86868b] hover:text-[#1d1d1f] transition-colors">How it Works</a>
             <a href="#feedback" className="text-sm text-[#0066cc] hover:underline">Suggest a Feature</a>
          </div>
          <p className="text-xs text-[#86868b]/60 mt-6 font-medium">
            &copy; {new Date().getFullYear()} Archivo. Actively building in public. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}