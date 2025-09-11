import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import profileImage from "@assets/quality_restoration_20250204190901164_1757572438611.jpg";
import { 
  Globe, 
  Terminal, 
  LayoutGrid, 
  Mail, 
  MessageCircle, 
  Twitter, 
  Instagram, 
  Sun, 
  Moon, 
  FileDown,
  Home as HomeIcon,
  Bookmark,
  Search,
  Smile,
  GraduationCap
} from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const portfolioData = {
  name: "Rhafa Faruq Alamin",
  tagline: "Tentang Saya",
  about: "Saya adalah seorang pelajar di SMKN 7 BATAM yang terus berkembang dan memiliki semangat tinggi untuk belajar hal-hal baru. Saya senang mengeksplorasi berbagai bidang, mulai dari teknologi, seni, hingga ilmu pengetahuan, serta berusaha mengembangkan diri lewat pengalaman dan tantangan yang ada. Contoh: Python, JavaScript, dan bahasa pemrograman lainnya.",
  skillsList: [
    { title: 'HTML', icon: Terminal, label: 'HTML' },
    { title: 'Python', icon: Terminal, label: 'Python' },
    { title: 'UI/UX Design', icon: LayoutGrid, label: 'UI/UX Design' }
  ],
  skillCards: [
    {
      title: 'Web Designer',
      desc: 'Web Designer merancang dan mengembangkan tampilan serta fungsi situs web, fokus pada estetika visual, tata letak, dan pengalaman pengguna agar situs menarik, responsif, dan mudah digunakan.',
      cta: 'Web',
      ctaIcon: Globe
    },
    {
      title: 'Design',
      desc: 'UI/UX Designer bertugas menciptakan antarmuka pengguna (UI) yang estetis dan fungsional, fokus pada desain visual seperti tata letak, warna, dan konsistensi interaksi.',
      cta: 'Design',
      ctaIcon: LayoutGrid
    },
    {
      title: 'Game Developer',
      desc: 'Game Developer merancang, mengembangkan, dan memprogram video game, mencakup aspek gameplay, grafis, suara, dan mekanika permainan untuk pengalaman interaktif.',
      cta: 'Games',
      ctaIcon: Terminal
    }
  ],
  education: [
    {
      level: 'SMK',
      school: 'SMKN 7 BATAM',
      status: 'Saat ini'
    },
    {
      level: 'SMP',
      school: 'SMP 34 Batam',
      status: 'Lulus'
    },
    {
      level: 'SD',
      school: 'SD 002 Nongsa',
      status: 'Lulus'
    }
  ],
  portfolio: [
    {
      title: 'Project Website Portfolio',
      desc: 'Sebuah website portfolio personal dengan React & Tailwind.',
      link: '#'
    },
    {
      title: 'UI/UX App Design',
      desc: 'Prototype aplikasi mobile dengan Figma.',
      link: '#'
    },
    {
      title: 'Mini Game',
      desc: 'Game 2D sederhana menggunakan Unity.',
      link: '#'
    }
  ],
  socials: [
    { icon: Twitter, href: 'https://x.com/Rafrqalmn?t=3asSeFLqEOxXGQCP1xEWoA&s=09' },
    { icon: Instagram, href: 'https://www.instagram.com/rafrqalmn?igsh=dGpucjMxa2lsc2dt' },
    { icon: MessageCircle, href: '#' },
    { icon: Mail, href: '#' }
  ]
};

export default function Home() {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const aboutRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLElement>(null);
  const portfolioRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (formData.name.trim().length < 2) {
      newErrors.name = "Nama minimal 2 karakter";
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Email tidak valid";
    }
    
    if (formData.message.trim().length < 10) {
      newErrors.message = "Pesan minimal 10 karakter";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Error",
        description: "Mohon lengkapi semua field dengan benar.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Berhasil!",
        description: "Pesan Anda telah dikirim.",
      });
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1500);
  };

  const handleDownloadCV = () => {
    // Create a simple CV download simulation
    const cvContent = `
      CURRICULUM VITAE
      
      Nama: Rhafa Faruq Alamin
      Sekolah: SMKN 7 BATAM
      
      Skills:
      - HTML
      - Python
      - UI/UX Design
      
      Portfolio:
      - Project Website Portfolio
      - UI/UX App Design
      - Mini Game
    `;
    
    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CV_Rhafa_Faruq_Alamin.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Download Dimulai",
      description: "CV sedang diunduh...",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <div className="max-w-xl lg:max-w-7xl mx-auto p-6 scroll-smooth">
        
        {/* Desktop Layout */}
        <div className="lg:grid lg:grid-cols-4 lg:gap-8 lg:min-h-screen">
          
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-1 lg:sticky lg:top-6 lg:h-fit">
            <div className="bg-card rounded-2xl p-6 shadow-lg">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-6"
              >
                <img
                  src={profileImage}
                  alt="Rhafa Faruq Alamin"
                  className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-primary/20 shadow-lg mb-4"
                  data-testid="profile-image"
                />
                <h1 className="text-2xl font-bold text-card-foreground" data-testid="name-title">
                  {portfolioData.name}
                </h1>
                <p className="text-muted-foreground mt-2" data-testid="tagline">
                  {portfolioData.tagline}
                </p>
              </motion.div>
              
              {/* Desktop Navigation */}
              <nav className="space-y-2">
                <button 
                  onClick={() => scrollToSection(aboutRef)} 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 transition-colors text-left"
                  data-testid="nav-about-sidebar"
                >
                  <HomeIcon className="w-5 h-5" />
                  <span>Tentang</span>
                </button>
                <button 
                  onClick={() => scrollToSection(skillsRef)} 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 transition-colors text-left"
                  data-testid="nav-skills-sidebar"
                >
                  <Bookmark className="w-5 h-5" />
                  <span>Keterampilan</span>
                </button>
                <button 
                  onClick={() => scrollToSection(portfolioRef)} 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 transition-colors text-left"
                  data-testid="nav-portfolio-sidebar"
                >
                  <Search className="w-5 h-5" />
                  <span>Portfolio</span>
                </button>
                <button 
                  onClick={() => scrollToSection(contactRef)} 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 transition-colors text-left"
                  data-testid="nav-contact-sidebar"
                >
                  <Smile className="w-5 h-5" />
                  <span>Kontak</span>
                </button>
              </nav>

              {/* Theme Toggle in Sidebar */}
              <div className="mt-6 pt-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="w-full justify-start gap-3"
                  data-testid="button-theme-toggle-sidebar"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </Button>
              </div>

              {/* Social Media in Sidebar */}
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground mb-3">Ikuti Saya</p>
                <div className="flex gap-3">
                  {portfolioData.socials.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-sm hover:bg-primary/90 transition-colors"
                      data-testid={`link-social-${index}`}
                    >
                      <social.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Header (hidden on desktop) */}
          <header className="lg:hidden mt-6 text-center animate-on-scroll">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <img
                src={profileImage}
                alt="Rhafa Faruq Alamin"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover mx-auto border-4 border-primary/20 shadow-lg"
                data-testid="profile-image-mobile"
              />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="text-4xl md:text-5xl font-extrabold tracking-tight"
              data-testid="name-title-mobile"
            >
              {portfolioData.name}
            </motion.h1>
            <p className="mt-4 text-lg text-muted-foreground" data-testid="tagline-mobile">
              {portfolioData.tagline}
            </p>
          </header>

          {/* Main Content */}
          <main className="lg:col-span-3">

            {/* About Section */}
            <section 
              ref={aboutRef}
              id="about" 
              className="mt-8 bg-card rounded-2xl p-6 text-center shadow-lg animate-on-scroll"
            >
              <p className="leading-relaxed text-card-foreground" data-testid="about-text">
                {portfolioData.about}
              </p>
              <div className="mt-6 flex justify-center">
                <Button
                  onClick={handleDownloadCV}
                  className="flex items-center gap-2"
                  data-testid="button-download-cv"
                >
                  <FileDown className="w-5 h-5" />
                  Download CV
                </Button>
              </div>
            </section>

            {/* Skills List */}
            <section 
              ref={skillsRef}
              id="skills" 
              className="mt-8 space-y-4 animate-on-scroll"
            >
              <h3 className="text-center mb-6 text-xl font-semibold" data-testid="skills-title">
                Keterampilan
              </h3>
              {portfolioData.skillsList.map((skill, index) => (
                <Button
                  key={index}
                  variant="default"
                  className="w-full py-6 rounded-2xl flex items-center justify-center gap-4 text-lg"
                  data-testid={`button-skill-${skill.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                >
                  <span>{skill.label}</span>
                  <skill.icon className="w-5 h-5" />
                </Button>
              ))}
            </section>

            {/* Skill Cards */}
            <section className="mt-8 space-y-8 pb-12">
              {portfolioData.skillCards.map((card, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ delay: idx * 0.1 }}
                  className="skill-card rounded-3xl overflow-hidden shadow-xl animate-on-scroll"
                  data-testid={`card-skill-${card.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                >
                  <Card>
                    <CardContent className="p-8">
                      <div className="text-center text-sm text-muted-foreground tracking-widest mb-4">
                        SKILL
                      </div>
                      <h2 className="text-3xl font-semibold text-card-foreground">
                        {card.title}
                      </h2>
                      <p className="mt-4 leading-relaxed text-card-foreground">
                        {card.desc}
                      </p>
                      <div className="mt-6 flex justify-center">
                        <Button className="flex items-center gap-3">
                          <span>{card.cta}</span>
                          <card.ctaIcon className="w-5 h-5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </section>

            {/* Education Section */}
            <section className="mt-8 pb-8 animate-on-scroll">
              <h2 className="text-2xl font-bold mb-6 text-center" data-testid="education-title">
                Jenjang Pendidikan
              </h2>
              <div className="space-y-4">
                {portfolioData.education.map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                    data-testid={`card-education-${idx}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <GraduationCap className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-card-foreground">
                          {edu.level}
                        </h3>
                        <p className="text-muted-foreground">{edu.school}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          edu.status === 'Saat ini' 
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' 
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                        }`}>
                          {edu.status}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Portfolio Section */}
            <section 
              ref={portfolioRef}
              id="portfolio" 
              className="mt-8 pb-12 animate-on-scroll"
            >
              <h2 className="text-2xl font-bold mb-6 text-center" data-testid="portfolio-title">
                Portfolio
              </h2>
              <div className="space-y-6">
                {portfolioData.portfolio.map((project, idx) => (
                  <Card 
                    key={idx} 
                    className="hover:shadow-lg transition-shadow"
                    data-testid={`card-project-${idx}`}
                  >
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-card-foreground">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground mt-2">{project.desc}</p>
                      <a 
                        href={project.link} 
                        className="mt-3 inline-block text-primary hover:underline"
                        data-testid={`link-project-${idx}`}
                      >
                        Lihat Project →
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Contact Form */}
            <section 
              ref={contactRef}
              id="contact" 
              className="mt-12 animate-on-scroll"
            >
              <h2 className="text-2xl font-bold mb-6 text-center" data-testid="contact-title">
                Kontak Saya
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    type="text"
                    placeholder="Nama"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`${errors.name ? 'border-destructive' : ''}`}
                    data-testid="input-name"
                  />
                  {errors.name && (
                    <p className="text-destructive text-sm mt-1" data-testid="error-name">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`${errors.email ? 'border-destructive' : ''}`}
                    data-testid="input-email"
                  />
                  {errors.email && (
                    <p className="text-destructive text-sm mt-1" data-testid="error-email">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <Textarea
                    placeholder="Pesan"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`resize-none ${errors.message ? 'border-destructive' : ''}`}
                    data-testid="input-message"
                  />
                  {errors.message && (
                    <p className="text-destructive text-sm mt-1" data-testid="error-message">
                      {errors.message}
                    </p>
                  )}
                </div>
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isSubmitting}
                  data-testid="button-submit-contact"
                >
                  {isSubmitting ? 'Mengirim...' : 'Kirim'}
                </Button>
              </form>
            </section>

            {/* Footer */}
            <footer className="lg:hidden mt-12 py-8 text-center animate-on-scroll">
              <div className="flex items-center justify-center gap-6 mb-6">
                {portfolioData.socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:bg-primary/90 transition-colors"
                    data-testid={`link-social-${index}`}
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
              <div className="text-muted-foreground" data-testid="copyright">
                © Rafrqalmn. All right reserved.
              </div>
            </footer>

          </main>
        </div>
      </div>

      {/* Bottom Navigation - Mobile Only */}
      <nav className="lg:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[95%] max-w-3xl">
        <div className="nav-bottom bg-card/80 w-full rounded-3xl py-3 px-4 flex items-center justify-between shadow-2xl border border-border">
          <div className="flex gap-6 items-center">
            <button 
              onClick={() => scrollToSection(aboutRef)} 
              className="text-2xl hover:scale-110 transition-transform"
              data-testid="nav-about-bottom"
            >
              <HomeIcon className="w-6 h-6" />
            </button>
            <button 
              onClick={() => scrollToSection(skillsRef)} 
              className="text-2xl hover:scale-110 transition-transform"
              data-testid="nav-skills-bottom"
            >
              <Bookmark className="w-6 h-6" />
            </button>
            <button 
              onClick={() => scrollToSection(portfolioRef)} 
              className="text-2xl hover:scale-110 transition-transform"
              data-testid="nav-portfolio-bottom"
            >
              <Search className="w-6 h-6" />
            </button>
            <button 
              onClick={() => scrollToSection(contactRef)} 
              className="text-2xl hover:scale-110 transition-transform"
              data-testid="nav-contact-bottom"
            >
              <Smile className="w-6 h-6" />
            </button>
          </div>
          <Button
            variant="default"
            size="sm"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full"
            data-testid="button-theme-toggle-bottom"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
        </div>
      </nav>
    </div>
  );
}
