"use client";

import { useState, useEffect } from "react";
import StatsCounter from "./components/StatsCounter";
import { Atom, Globe, Palette, BarChart3, TrendingUp, Smartphone, PenTool, Mail, Landmark, ShoppingBag, Building2, Share2, Newspaper, Video } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const fullName = "Asep Wahid";

  // Count Up Component
  const CountUp = ({ end, suffix = "" }: { end: number; suffix?: string }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }, [end]);

    return <>{count}{suffix}</>;
  };

  useEffect(() => {
    // Loading animation
    setTimeout(() => {
      setIsLoading(false);
      setIsVisible(true);
    }, 1500);

    // Typing animation
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullName.length) {
        setTypedText(fullName.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 150);

    // Setup Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            setVisibleSections((prev) => new Set(prev).add(sectionId));
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all sections
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    // Scroll progress & back to top button
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
      setShowBackToTop(window.scrollY > 500);
    };

    // Mouse position for parallax
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    // Generate stars
    const starsContainer = document.createElement('div');
    starsContainer.className = 'stars';
    for (let i = 0; i < 50; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 3}s`;
      starsContainer.appendChild(star);
    }
    document.body.appendChild(starsContainer);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      if (document.body.contains(starsContainer)) {
        document.body.removeChild(starsContainer);
      }
    };
  }, []);

  const skills = [
    { name: "React & Next.js", level: 90, icon: "Atom", category: "web" },
    { name: "WordPress & Shopify", level: 85, icon: "Globe", category: "web" },
    { name: "UI/UX Design", level: 85, icon: "Palette", category: "web" },
    { name: "Google Ads & SEM", level: 90, icon: "BarChart3", category: "marketing" },
    { name: "SEO & Analytics", level: 85, icon: "TrendingUp", category: "marketing" },
    { name: "Social Media Marketing", level: 90, icon: "Smartphone", category: "marketing" },
    { name: "Content Marketing", level: 80, icon: "PenTool", category: "marketing" },
    { name: "Email Marketing", level: 75, icon: "Mail", category: "marketing" },
  ];

  const iconComponents: Record<string, any> = {
    Atom, Globe, Palette, BarChart3, TrendingUp, Smartphone, PenTool, Mail
  };

  const services = [
    {
      title: "Pembuatan Website",
      description: "Landing page, company profile, e-commerce yang modern dan responsif",
      icon: "ðŸ’»",
      features: ["Desain Modern", "Mobile Friendly", "SEO Optimized", "Fast Loading"]
    },
    {
      title: "Digital Marketing",
      description: "Strategi marketing lengkap untuk meningkatkan penjualan online",
      icon: "ðŸ“ˆ",
      features: ["Google Ads", "Facebook Ads", "Instagram Ads", "TikTok Ads"]
    },
    {
      title: "SEO & Analytics",
      description: "Optimasi website agar muncul di halaman pertama Google",
      icon: "ðŸŽ¯",
      features: ["Keyword Research", "On-Page SEO", "Link Building", "Analytics Report"]
    },
    {
      title: "Social Media Management",
      description: "Kelola dan kembangkan media sosial bisnis Anda",
      icon: "ðŸ“±",
      features: ["Content Planning", "Design Posting", "Engagement", "Growth Strategy"]
    },
  ];

  const projects = [
    {
      title: "Website Desa Sukamenak Sukarame",
      description: "Project pemerintah: Website resmi desa dengan sistem informasi terintegrasi, meningkatkan transparansi & pelayanan publik untuk 5000+ warga",
      tech: ["WordPress", "Responsive Design", "SEO"],
      gradient: "from-emerald-500/20 to-cyan-500/20",
      result: "5000+ Warga Terlayani",
      link: "https://sukamenak-sukarame.desa.id/",
      featured: true,
      icon: ""
    },
    {
      title: "Portal Berita Online",
      description: "Portal berita modern dengan Next.js, sistem CMS lengkap, dan SEO optimization untuk reach maksimal",
      tech: ["Next.js", "Responsive Design", "SEO"],
      gradient: "from-violet-500/20 to-purple-500/20",
      result: "Portal Berita Modern",
      link: "https://portal-berita-lyart.vercel.app/taman-pico-tasikmalaya-tempat-wisata-santai-dengan-suasana-alam-yang-menenangkan"
    },
    {
      title: "Artha News",
      description: "Portal berita profesional dengan traffic tinggi, sistem publikasi otomatis, dan monetization ready",
      tech: ["WordPress", "News CMS", "SEO"],
      gradient: "from-orange-500/20 to-red-500/20",
      result: "Portal Berita Profesional",
      link: "https://www.artha-news.com/"
    },
    {
      title: "Video Promosi AI",
      description: "Video promosi produk dengan AI editing tools, meningkatkan engagement & konversi untuk campaign digital",
      tech: ["AI Video", "CapCut", "Video Editing"],
      gradient: "from-blue-500/20 to-cyan-500/20",
      result: "Video Promosi AI",
      link: "https://www.facebook.com/reel/2423710754750045",
      icon: ""
    },
    {
      title: "Contoh Konten Facebook Pro",
      description: "Konten video profesional untuk Facebook dengan AI editing yang engaging, terbukti meningkatkan reach & interaction",
      tech: ["AI Video", "CapCut", "Content Creation"],
      gradient: "from-purple-500/20 to-pink-500/20",
      result: "Video AI Marketing",
      link: "https://www.facebook.com/reel/1622810269067207?locale=id_ID",
      icon: ""
    },
    {
      title: "Kampanye Social Media",
      description: "Strategi social media marketing lengkap dengan content planning & ads management yang terbukti meningkatkan followers & engagement",
      tech: ["Instagram", "Facebook", "TikTok"],
      gradient: "from-pink-500/20 to-orange-500/20",
      result: "10x Followers",
      icon: ""
    },
  ];

  const stats = [
    { number: 50, label: "Proyek Selesai", suffix: "+" },
    { number: 30, label: "Klien Puas", suffix: "+" },
    { number: 5, label: "Tahun Pengalaman", suffix: "+" },
    { number: 100, label: "Tingkat Kepuasan", suffix: "%" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-6xl font-bold gradient-text mb-4 animate-pulse">ASWA</h1>
            <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden mx-auto">
              <div className="h-full bg-white rounded-full animate-loading" />
            </div>
          </div>
        </div>
      )}

      {/* Custom Cursor */}
      <div
        className="custom-cursor hidden lg:block"
        style={{
          left: `${cursorPosition.x}px`,
          top: `${cursorPosition.y}px`,
        }}
      />
      <div
        className="custom-cursor-dot hidden lg:block"
        style={{
          left: `${cursorPosition.x}px`,
          top: `${cursorPosition.y}px`,
        }}
      />

      <div className="min-h-screen bg-black text-white relative">
        {/* Scroll Progress Bar */}
        <div
          className="scroll-progress"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />

        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex justify-between items-center">
              <h1 className="text-xl sm:text-2xl font-bold gradient-text">ASWA</h1>
              <div className="hidden md:flex gap-6 lg:gap-8">
                {["Beranda", "Tentang", "Layanan", "Keahlian", "Portofolio", "Kontak"].map((item, index) => {
                  const sections = ["home", "about", "services", "skills", "projects", "contact"];
                  return (
                    <a
                      key={item}
                      href={`#${sections[index]}`}
                      onClick={() => setActiveSection(sections[index])}
                      className={`hover:text-white transition-all hover:scale-110 ${activeSection === sections[index] ? "text-white" : "text-gray-400"
                        }`}
                    >
                      {item}
                    </a>
                  );
                })}
              </div>
              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-white"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <div className="md:hidden mt-4 pb-4 animate-fadeIn">
                <div className="flex flex-col gap-4">
                  {["Beranda", "Tentang", "Layanan", "Keahlian", "Portofolio", "Kontak"].map((item, index) => {
                    const sections = ["home", "about", "services", "skills", "projects", "contact"];
                    return (
                      <a
                        key={item}
                        href={`#${sections[index]}`}
                        onClick={() => {
                          setActiveSection(sections[index]);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`px-4 py-2 rounded-lg transition-all ${activeSection === sections[index]
                          ? "bg-white/10 text-white"
                          : "text-gray-400 hover:bg-white/5 hover:text-white"
                          }`}
                      >
                        {item}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20 relative overflow-hidden">
          {/* Parallax Background Elements */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
            }}
          >
            <div className="absolute top-20 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="max-w-4xl text-center relative z-10">
            <div className={`mb-4 sm:mb-6 ${isVisible ? 'animate-fadeIn' : 'opacity-0'}`}>
              <span className="text-gray-400 text-base sm:text-lg">Halo, Saya</span>
            </div>
            <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 gradient-text ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              {typedText || "Asep Wahid"}<span className="animate-pulse">|</span>
            </h1>
            <p className={`text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 sm:mb-8 px-4 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              Web Developer & Digital Marketing untuk UMKM
            </p>
            <p className={`text-base sm:text-lg text-gray-400 mb-8 sm:mb-12 max-w-2xl mx-auto px-4 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
              Saya bantu bisnis Anda tumbuh dengan website yang tidak hanya cantik, tapi juga menghasilkan leads & penjualan nyata. Dari coding sampai campaign ads - solusi lengkap untuk kesuksesan digital Anda.
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 justify-center px-4 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
              <a
                href="#projects"
                className="px-6 sm:px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-200 hover:scale-105 transition-all text-center shadow-lg shadow-white/20 shimmer"
                style={{ backgroundColor: '#ffffff', color: '#000000' }}
              >
                Lihat Portofolio
              </a>
              <a
                href="#contact"
                className="px-6 sm:px-8 py-3 border-2 border-white rounded-full font-medium text-white hover:bg-white hover:text-black hover:scale-105 transition-all text-center glow"
              >
                Hubungi Saya
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-20 relative">
          <div className="max-w-4xl w-full">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center gradient-text ${visibleSections.has('about') ? 'animate-fadeInUp' : 'opacity-0'}`}>Tentang Saya</h2>
            <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all glow ${visibleSections.has('about') ? 'animate-scaleIn' : 'opacity-0'}`}>
              <p className={`text-base sm:text-lg text-gray-300 leading-relaxed mb-4 sm:mb-6 ${visibleSections.has('about') ? 'animate-slideInLeft' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
                Halo! Saya Asep Wahid, Web Developer & Digital Marketer yang passionate membantu UMKM & startup berkembang di dunia digital. Dengan pengalaman menangani project pemerintah (Website Desa) hingga campaign ads yang meningkatkan penjualan, saya paham betul apa yang dibutuhkan bisnis Anda untuk sukses online.
              </p>
              <p className={`text-base sm:text-lg text-gray-300 leading-relaxed ${visibleSections.has('about') ? 'animate-slideInRight' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
                Saya tidak hanya bikin website cantik - saya bangun solusi digital lengkap yang benar-benar menghasilkan ROI. Dari development website yang fast & SEO-friendly, sampai campaign ads yang convert, semuanya saya handle untuk kesuksesan bisnis Anda.
              </p>
            </div>

            {/* Stats Counter - Uncomment jika mau pakai lagi */}
            {/* <StatsCounter stats={stats} isVisible={visibleSections.has('about')} /> */}
          </div>
        </section >

        {/* Skills Section */}
        < section id="skills" className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-20 relative" >
          <div className="max-w-4xl w-full">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center gradient-text ${visibleSections.has('skills') ? 'animate-fadeInUp' : 'opacity-0'}`}>Skills</h2>
            <div className="grid gap-4 sm:gap-6">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className={`bg-white/5 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all glow ${visibleSections.has('skills') ? 'animate-slideInLeft' : 'opacity-0'}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-white animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                        {(() => {
                          const IconComponent = iconComponents[skill.icon];
                          return IconComponent ? <IconComponent className="w-6 h-6 sm:w-7 sm:h-7" /> : null;
                        })()}
                      </div>
                      <span className="text-base sm:text-lg font-medium">{skill.name}</span>
                    </div>
                    <span className="text-sm sm:text-base text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2 sm:h-3 overflow-hidden relative">
                    <div
                      className={`bg-gradient-to-r from-white to-gray-400 h-full rounded-full transition-all duration-1000 shimmer ${visibleSections.has('skills') ? 'w-full' : 'w-0'}`}
                      style={{ width: visibleSections.has('skills') ? `${skill.level}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section >

        {/* Projects Section */}
        <section id="projects" className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-20 relative">
          <div className="max-w-6xl w-full">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center gradient-text ${visibleSections.has('projects') ? 'animate-fadeInUp' : 'opacity-0'}`}>Portofolio</h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className={`group bg-white/5 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-white/10 card-hover cursor-pointer glow ${visibleSections.has('projects') ? 'animate-scaleIn' : 'opacity-0'}`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                  onClick={() => project.link && window.open(project.link, '_blank')}
                >
                  {project.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-xs font-medium text-emerald-300 animate-pulse">
                      â­ Featured Project
                    </div>
                  )}

                  <div className={`h-32 sm:h-40 bg-gradient-to-br ${project.gradient} rounded-xl mb-4 sm:mb-6 flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 shimmer" />
                    {index === 0 && <Landmark className="w-16 h-16 sm:w-20 sm:h-20 text-white animate-float relative z-10" style={{ animationDelay: '0s' }} />}
                    {index === 1 && <Newspaper className="w-16 h-16 sm:w-20 sm:h-20 text-white animate-float relative z-10" style={{ animationDelay: '0.2s' }} />}
                    {index === 2 && <Newspaper className="w-16 h-16 sm:w-20 sm:h-20 text-white animate-float relative z-10" style={{ animationDelay: '0.4s' }} />}
                    {index === 3 && <Video className="w-16 h-16 sm:w-20 sm:h-20 text-white animate-float relative z-10" style={{ animationDelay: '0.6s' }} />}
                    {index === 4 && <Video className="w-16 h-16 sm:w-20 sm:h-20 text-white animate-float relative z-10" style={{ animationDelay: '0.8s' }} />}
                    {index === 5 && <Share2 className="w-16 h-16 sm:w-20 sm:h-20 text-white animate-float relative z-10" style={{ animationDelay: '1s' }} />}
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 group-hover:text-white transition-colors">{project.title}</h3>
                  <p className="text-sm sm:text-base text-gray-400 mb-3 sm:mb-4 line-clamp-2">{project.description}</p>

                  {project.link && (
                    <div className="mt-3 flex items-center gap-2 text-sm text-gray-400 group-hover:text-white transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      <span className="text-xs">Klik untuk lihat website</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-20 relative">
          <div className="max-w-2xl w-full">
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center gradient-text ${visibleSections.has('contact') ? 'animate-fadeInUp' : 'opacity-0'}`}>Hubungi Saya</h2>
            <div className={`bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all glow ${visibleSections.has('contact') ? 'animate-scaleIn' : 'opacity-0'}`}>
              <p className="text-center text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg">
                Siap untuk tumbuh di dunia digital? Mari diskusi project Anda! Saya siap bantu dari development website sampai campaign ads yang menghasilkan. Konsultasi gratis untuk project pertama!
              </p>
              <div className="space-y-4 sm:space-y-6">
                <a
                  href="mailto:kakaaina69@gmail.com"
                  className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white/5 rounded-xl hover:bg-white/10 hover:scale-105 transition-all cursor-pointer glow ${visibleSections.has('contact') ? 'animate-slideInLeft' : 'opacity-0'}`}
                  style={{ animationDelay: '0.2s' }}
                >
                  <Mail className="w-6 h-6 text-white animate-pulse" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm text-gray-400">Email</p>
                    <p className="text-sm sm:text-lg truncate">kakaaina69@gmail.com</p>
                  </div>
                </a>
                <a
                  href="https://wa.me/6281321912980"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white/5 rounded-xl hover:bg-white/10 hover:scale-105 transition-all cursor-pointer glow ${visibleSections.has('contact') ? 'animate-slideInLeft' : 'opacity-0'}`}
                  style={{ animationDelay: '0.4s' }}
                >
                  <FaWhatsapp className="w-6 h-6 text-white animate-pulse" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm text-gray-400">WhatsApp</p>
                    <p className="text-sm sm:text-lg truncate">+62 813-2191-2980</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section >

        {/* Footer */}
        <footer className="border-t border-white/10 py-6 sm:py-8 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center text-gray-400">
            <p className="text-sm sm:text-base">© 2026 ASWA - Asep Wahid. Hak Cipta Dilindungi.</p>
          </div>
        </footer>

        {/* Back to Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white/20 hover:scale-110 transition-all glow animate-fadeIn"
            aria-label="Kembali ke atas"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        )}

        {/* Social Media Floating Buttons */}
        <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4">
          <a href="https://github.com/aizaa6157-ctrl" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 hover:scale-110 transition-all glow" aria-label="GitHub">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a href="https://www.facebook.com/profile.php?id=61566790326234" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 hover:scale-110 transition-all glow" aria-label="Facebook">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>
      </div>
    </>
  );
}














