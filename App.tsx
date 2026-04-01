import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'motion/react';
import { 
  Github, 
  Instagram, 
  Mail, 
  ExternalLink, 
  Code2, 
  Palette, 
  Cpu, 
  ChevronRight, 
  Menu, 
  X, 
  Sun,
  Moon,
  Terminal,
  Layers,
  Zap,
  Smartphone,
  Quote,
  Send
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('.hover-trigger')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div 
        className="cursor-dot"
        animate={{ 
          x: position.x - 4, 
          y: position.y - 4,
          scale: isHovering ? 1.5 : 1
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 400, mass: 0.5 }}
      />
      <motion.div 
        className="cursor-outline"
        animate={{ 
          x: position.x - 20, 
          y: position.y - 20,
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0.5 : 1
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.8 }}
      />
    </>
  );
};

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center"
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-4xl font-bold mb-8 tracking-tighter"
      >
        <span className="text-gradient">NAYAN</span> CREATION
      </motion.div>
      <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-blue-600"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-4 font-mono text-xs text-white/40 uppercase tracking-[0.2em]">
        Initializing Experience... {progress}%
      </div>
    </motion.div>
  );
};

const BackgroundEffect = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Animated Blobs */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]" 
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]" 
      />
      <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-pink-600/5 rounded-full blur-[100px]" />
      
      {/* Floating Shapes */}
      <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-blue-400/20 rounded-full animate-float" />
      <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-purple-400/20 rounded-full animate-float-delayed" />
      <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-pink-400/20 rounded-full animate-float" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#88888810_1px,transparent_1px),linear-gradient(to_bottom,#88888810_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Watermark */}
      <div className="absolute bottom-10 left-10 text-[8vw] font-bold text-slate-500/[0.05] dark:text-white/[0.02] select-none pointer-events-none uppercase tracking-tighter">
        NAYAN CREATION
      </div>
    </div>
  );
};

const SpotlightCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn("relative overflow-hidden glass-card", className)}
    >
      <div
        className="pointer-events-none absolute -inset-px transition duration-300"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(59, 130, 246, 0.1), transparent 40%)`,
          opacity,
        }}
      />
      {children}
    </div>
  );
};

const MagneticButton = ({ children, className, ...props }: { children: React.ReactNode, className?: string, [key: string]: any }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const entranceAnimate = props.animate || {};
  const combinedAnimate = typeof entranceAnimate === 'object' 
    ? { ...entranceAnimate, x: position.x, y: position.y }
    : { x: position.x, y: position.y };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={combinedAnimate}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

const Navbar = ({ isDark, setIsDark }: { isDark: boolean, setIsDark: (v: boolean) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-12",
      isScrolled ? "glass py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold tracking-tighter"
        >
          <span className="text-gradient">NAYAN</span> CREATION
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 glass rounded-full hover:bg-white/10 transition-all"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a href="#contact" className="hover-trigger">
            <MagneticButton
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glow-button text-sm py-2"
            >
              Hire Me
            </MagneticButton>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 glass rounded-full"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button 
            className="text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass mt-4 rounded-2xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const professions = ["Web Developer", "UI/UX Designer", "Creative Editor", "Tech Enthusiast"];
  const [professionIndex, setProfessionIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleTyping = () => {
      const currentProfession = professions[professionIndex];
      
      if (isDeleting) {
        setText(currentProfession.substring(0, text.length - 1));
        setTypingSpeed(50);
      } else {
        setText(currentProfession.substring(0, text.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && text === currentProfession) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setProfessionIndex((prev) => (prev + 1) % professions.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, professionIndex, typingSpeed]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const x = (clientX - window.innerWidth / 2) / 25;
    const y = (clientY - window.innerHeight / 2) / 25;
    setMousePos({ x, y });
  };

  return (
    <section 
      id="home" 
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium text-blue-400 mb-6"
          >
            <Zap size={14} /> Available for new projects
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-glow-blue">
            Hi, I'm <span className="text-gradient">SUNAYAN</span>
          </h1>
          <div className="h-8 md:h-10 mb-8">
            <p className="text-xl md:text-2xl text-white/60 font-mono">
              {text}<span className="animate-pulse">|</span>
            </p>
          </div>
          <p className="text-slate-500 dark:text-white/40 max-w-md mb-10 leading-relaxed">
            Crafting futuristic digital experiences with cutting-edge technologies. 
            Specialized in building high-end, interactive web applications.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="hover-trigger">
              <MagneticButton className="glow-button flex items-center gap-2">
                View Projects <ChevronRight size={18} />
              </MagneticButton>
            </a>
            <a href="mailto:sir.sunayan@gmail.com" className="hover-trigger">
              <MagneticButton className="px-6 py-3 rounded-full glass font-medium hover:bg-white/10 transition-all">
                Contact Me
              </MagneticButton>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            rotate: 0,
            x: mousePos.x,
            y: mousePos.y
          }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative"
        >
          <div className="relative z-10 w-full aspect-square glass rounded-3xl overflow-hidden group border-glow">
            <img 
              src="https://picsum.photos/seed/sunayan/800/800" 
              alt="Profile" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-xs font-mono text-white/40 uppercase tracking-widest mb-1">Based in</p>
              <p className="text-lg font-medium">India</p>
            </div>
          </div>
          {/* Decorative Elements */}
          <motion.div 
            animate={{ x: -mousePos.x * 1.5, y: -mousePos.y * 1.5 }}
            className="absolute -top-6 -right-6 w-32 h-32 glass rounded-2xl -z-10 animate-float" 
          />
          <motion.div 
            animate={{ x: mousePos.x * 2, y: mousePos.y * 2 }}
            className="absolute -bottom-6 -left-6 w-24 h-24 glass rounded-full -z-10 animate-float-delayed" 
          />
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -50 }}
            viewport={{ once: true }}
            className="space-y-6 relative"
          >
            <div className="absolute -left-10 top-0 w-1 h-20 bg-gradient-to-b from-blue-500 to-transparent rounded-full" />
            <h2 className="text-4xl font-bold tracking-tight text-glow-purple">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-slate-600 dark:text-white/60 leading-relaxed text-lg">
              I am a passionate Web Developer and Designer with a keen eye for detail and a love for futuristic aesthetics. 
              With expertise in modern web technologies, I bridge the gap between design and functionality.
            </p>
            <p className="text-slate-600 dark:text-white/60 leading-relaxed">
              My journey started with a fascination for how things work on the internet. 
              Today, I focus on creating immersive digital experiences that not only look stunning but also perform flawlessly.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="glass p-4 rounded-xl">
                <h4 className="text-2xl font-bold text-blue-400">2+</h4>
                <p className="text-xs text-slate-500 dark:text-white/40 uppercase tracking-wider">Years Experience</p>
              </div>
              <div className="glass p-4 rounded-xl">
                <h4 className="text-2xl font-bold text-purple-400">10+</h4>
                <p className="text-xs text-slate-500 dark:text-white/40 uppercase tracking-wider">Projects Completed</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 50 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="glass p-6 rounded-2xl aspect-square flex flex-col justify-center items-center text-center group hover:bg-blue-600/10 transition-colors">
                <Terminal className="mb-4 text-blue-400 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold">Development</h3>
                <p className="text-xs text-white/40 mt-2">Clean & Scalable Code</p>
              </div>
              <div className="glass p-6 rounded-2xl aspect-square flex flex-col justify-center items-center text-center group hover:bg-purple-600/10 transition-colors">
                <Palette className="mb-4 text-purple-400 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold">Design</h3>
                <p className="text-xs text-white/40 mt-2">Futuristic UI/UX</p>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="glass p-6 rounded-2xl aspect-square flex flex-col justify-center items-center text-center group hover:bg-pink-600/10 transition-colors">
                <Layers className="mb-4 text-pink-400 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold">Architecture</h3>
                <p className="text-xs text-white/40 mt-2">Modern Tech Stack</p>
              </div>
              <div className="glass p-6 rounded-2xl aspect-square flex flex-col justify-center items-center text-center group hover:bg-green-600/10 transition-colors">
                <Cpu className="mb-4 text-green-400 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold">Performance</h3>
                <p className="text-xs text-white/40 mt-2">Lightning Fast</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: 'HTML5', level: 95, color: 'from-orange-500 to-red-500' },
    { name: 'CSS3', level: 90, color: 'from-blue-500 to-cyan-500' },
    { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-orange-400' },
    { name: 'React', level: 80, color: 'from-blue-400 to-blue-600' },
    { name: 'Tailwind CSS', level: 95, color: 'from-teal-400 to-blue-500' },
    { name: 'TypeScript', level: 75, color: 'from-blue-600 to-indigo-600' },
  ];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">My <span className="text-gradient">Skills</span></h2>
          <p className="text-slate-500 dark:text-white/40">The technologies I use to bring ideas to life.</p>
        </div>
        <div className="space-y-8">
          {skills.map((skill, i) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-slate-700 dark:text-white">{skill.name}</span>
                <span className="text-slate-500 dark:text-white/40">{skill.level}%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  whileInView={{ width: `${skill.level}%` }}
                  initial={{ width: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: i * 0.1, ease: 'easeOut' }}
                  className={cn("h-full bg-gradient-to-r", skill.color)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description: "Building high-performance, scalable web applications using the latest technologies.",
      icon: <Terminal className="text-blue-400" />,
      color: "bg-blue-500/10",
      borderColor: "border-blue-500/20"
    },
    {
      title: "UI/UX Design",
      description: "Crafting intuitive and visually stunning user interfaces with a focus on user experience.",
      icon: <Palette className="text-purple-400" />,
      color: "bg-purple-500/10",
      borderColor: "border-purple-500/20"
    },
    {
      title: "Mobile Solutions",
      description: "Creating responsive and feature-rich mobile applications for iOS and Android.",
      icon: <Smartphone className="text-pink-400" />,
      color: "bg-pink-500/10",
      borderColor: "border-pink-500/20"
    },
    {
      title: "Cloud Architecture",
      description: "Designing robust and secure cloud infrastructures for modern businesses.",
      icon: <Cpu className="text-green-400" />,
      color: "bg-green-500/10",
      borderColor: "border-green-500/20"
    }
  ];

  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">My <span className="text-gradient">Services</span></h2>
          <p className="text-slate-500 dark:text-white/40">Specialized solutions for your digital needs.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "p-8 rounded-3xl border glass-card group hover:scale-[1.02] transition-all duration-300",
                service.borderColor
              )}
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", service.color)}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-500 dark:text-white/40 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Alex Rivera",
      role: "CEO, TechFlow",
      content: "Sunayan is a visionary developer. He transformed our complex requirements into a beautiful, high-performing application.",
      avatar: "https://i.pravatar.cc/150?u=alex"
    },
    {
      name: "Sarah Chen",
      role: "Design Lead, CreativePulse",
      content: "The attention to detail and futuristic aesthetic Sunayan brings to his work is truly exceptional. Highly recommended!",
      avatar: "https://i.pravatar.cc/150?u=sarah"
    },
    {
      name: "Marcus Thorne",
      role: "Founder, FutureScale",
      content: "Working with Sunayan was a game-changer for our startup. His technical expertise and design sense are unmatched.",
      avatar: "https://i.pravatar.cc/150?u=marcus"
    }
  ];

  return (
    <section className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Client <span className="text-gradient">Feedback</span></h2>
          <p className="text-slate-500 dark:text-white/40">What people say about working with me.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 glass rounded-3xl relative group"
            >
              <div className="absolute -top-4 -right-4 w-12 h-12 glass rounded-full flex items-center justify-center text-blue-400">
                <Quote size={20} />
              </div>
              <p className="text-slate-600 dark:text-white/60 italic mb-8 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full border-2 border-blue-500/20" />
                <div>
                  <h4 className="font-bold text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-white/40">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Cosmic Dashboard",
      category: "Web Application",
      image: "https://picsum.photos/seed/project1/800/600",
      link: "#",
      tags: ["React", "D3.js", "Tailwind"]
    },
    {
      title: "Neon E-Commerce",
      category: "UI/UX Design",
      image: "https://picsum.photos/seed/project2/800/600",
      link: "#",
      tags: ["Figma", "Next.js", "Stripe"]
    },
    {
      title: "AI Image Gen",
      category: "Full Stack",
      image: "https://picsum.photos/seed/project3/800/600",
      link: "#",
      tags: ["Node.js", "OpenAI", "MongoDB"]
    },
    {
      title: "Glass Portfolio",
      category: "Frontend",
      image: "https://picsum.photos/seed/project4/800/600",
      link: "#",
      tags: ["Vite", "Framer Motion"]
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
            <p className="text-slate-500 dark:text-white/40">A selection of my recent digital creations.</p>
          </div>
          <button className="text-sm font-medium text-blue-400 flex items-center gap-2 hover:text-blue-300 transition-colors">
            View All Projects <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 50 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <SpotlightCard className="group">
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button className="p-3 glass rounded-full hover:bg-white/20 transition-all">
                      <ExternalLink size={20} />
                    </button>
                    <button className="p-3 glass rounded-full hover:bg-white/20 transition-all">
                      <Github size={20} />
                    </button>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-2">{project.category}</p>
                  <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">{project.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] px-2 py-1 rounded-md bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/60 border border-slate-200 dark:border-white/10 uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => setFormState('sent'), 1500);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="glass-card p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] -z-10" />
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">Let's <span className="text-gradient">Connect</span></h2>
              <p className="text-slate-600 dark:text-white/60 mb-8 leading-relaxed">
                Have a project in mind or just want to say hi? 
                Feel free to reach out. I'm always open to discussing new opportunities.
              </p>
              
              <div className="space-y-6">
                <a href="mailto:sir.sunayan@gmail.com" className="flex items-center gap-4 group hover-trigger">
                  <div className="w-12 h-12 glass flex items-center justify-center rounded-xl group-hover:bg-blue-600/20 transition-colors">
                    <Mail className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-white/40 uppercase tracking-widest">Email</p>
                    <p className="font-medium text-slate-800 dark:text-white group-hover:text-blue-400 transition-colors">sir.sunayan@gmail.com</p>
                  </div>
                </a>
                <a 
                  href="https://www.instagram.com/mr._apocalypse_?igsh=MTRycjhtcnlvZmpiMw==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group hover-trigger"
                >
                  <div className="w-12 h-12 glass flex items-center justify-center rounded-xl group-hover:bg-purple-600/20 transition-colors">
                    <Instagram className="text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-white/40 uppercase tracking-widest">Instagram</p>
                    <p className="font-medium text-slate-800 dark:text-white group-hover:text-purple-400 transition-colors">@mr._apocalypse_</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait">
                {formState === 'sent' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 mb-4">
                      <Zap size={40} />
                    </div>
                    <h3 className="text-2xl font-bold">Message Sent!</h3>
                    <p className="text-white/60">Thank you for reaching out. I'll get back to you soon.</p>
                    <button 
                      onClick={() => setFormState('idle')}
                      className="text-blue-400 text-sm hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4" 
                    onSubmit={handleSubmit}
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <input 
                        required
                        type="text" 
                        placeholder="Name" 
                        className="w-full glass p-4 rounded-xl focus:outline-none focus:border-blue-500/50 transition-colors"
                      />
                      <input 
                        required
                        type="email" 
                        placeholder="Email" 
                        className="w-full glass p-4 rounded-xl focus:outline-none focus:border-blue-500/50 transition-colors"
                      />
                    </div>
                    <input 
                      required
                      type="text" 
                      placeholder="Subject" 
                      className="w-full glass p-4 rounded-xl focus:outline-none focus:border-blue-500/50 transition-colors"
                    />
                    <textarea 
                      required
                      placeholder="Message" 
                      rows={4}
                      className="w-full glass p-4 rounded-xl focus:outline-none focus:border-blue-500/50 transition-colors"
                    />
                    <button 
                      disabled={formState === 'sending'}
                      className="glow-button w-full py-4 flex items-center justify-center gap-2"
                    >
                      {formState === 'sending' ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>Send Message <Send size={18} /></>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <div className="text-xl font-bold tracking-tighter mb-2">
            <span className="text-gradient">NAYAN</span> CREATION
          </div>
          <p className="text-xs text-white/40">© 2026 SUNAYAN. All rights reserved.</p>
        </div>

        <div className="flex gap-6">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors"><Github size={20} /></a>
          <a href="https://www.instagram.com/mr._apocalypse_?igsh=MTRycjhtcnlvZmpiMw==" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors"><Instagram size={20} /></a>
          <a href="mailto:sir.sunayan@gmail.com" className="text-white/40 hover:text-white transition-colors"><Mail size={20} /></a>
        </div>

        <div className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em]">
          NAYAN CREATION
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#000';
      document.body.style.color = '#fff';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#f8fafc';
      document.body.style.color = '#0f172a';
    }
  }, [isDark]);

  return (
    <div className={cn(
      "relative selection:bg-blue-500/30 selection:text-blue-200 transition-colors duration-500",
      !isDark && "text-slate-900"
    )}>
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <div className="noise-overlay" />
          <div className="fixed inset-0 grid-background pointer-events-none" />
          <CustomCursor />
          <BackgroundEffect />
          
          {/* Progress Bar */}
          <motion.div 
            className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-[60]"
            style={{ scaleX }}
          />

          <Navbar isDark={isDark} setIsDark={setIsDark} />
          
          <main>
            <Hero />
            <About />
            <Services />
            <Skills />
            <Projects />
            <Testimonials />
            <Contact />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}
