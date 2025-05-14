'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, SunMedium, Moon, Github, Instagram, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/providers/theme-provider';
import { useLanguage } from '@/providers/language-provider';
import { LanguageSwitcher } from '@/components/ui/language-switcher';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { t } = useLanguage();

  const navLinks = [
    { text: t('nav.home'), href: '#home' },
    { text: t('nav.about'), href: '#about' },
    { text: t('nav.projects'), href: '#projects' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-lg py-3'
          : 'bg-background/80 backdrop-blur-sm py-4'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
        <a 
          href="#" 
          className="transition-opacity duration-200 hover:opacity-80"
        >
          <img 
            src="/rahimradyLogo.png" 
            alt="Rahim Rady" 
            className="h-8 w-auto dark:brightness-200"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="text-foreground/80 hover:text-foreground font-medium transition-colors duration-200"
            >
              {link.text}
            </a>
          ))}

          <div className="flex items-center space-x-2 ml-4 border-l pl-4 border-border">
            <LanguageSwitcher />
            <Button variant="ghost" size="icon" asChild className="hover:bg-primary/10">
              <a href="https://github.com/Lomanelo" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={18} className="text-foreground" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild className="hover:bg-primary/10">
              <a href="https://www.linkedin.com/in/rahim-rady-0a9a7a248/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} className="text-foreground" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild className="hover:bg-primary/10">
              <a href="https://www.instagram.com/rahimrady/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram size={18} className="text-foreground" />
              </a>
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme} 
              aria-label="Toggle theme"
              className="hover:bg-primary/10"
            >
              {theme === 'dark' ? <SunMedium size={18} className="text-foreground" /> : <Moon size={18} className="text-foreground" />}
            </Button>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center md:hidden">
          <LanguageSwitcher />
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme} 
            className="mr-2 hover:bg-primary/10"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <SunMedium size={18} className="text-foreground" /> : <Moon size={18} className="text-foreground" />}
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setMobileMenuOpen(true)}
            className="hover:bg-primary/10"
            aria-label="Open menu"
          >
            <Menu className="text-foreground" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-background z-50 md:hidden"
          >
            <div className="flex flex-col h-full">
              <div className="flex justify-between items-center p-4 border-b border-border">
                <img 
                  src="/rahimradyLogo.png" 
                  alt="Rahim Rady" 
                  className="h-8 w-auto dark:brightness-200"
                />
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:bg-primary/10"
                  aria-label="Close menu"
                >
                  <X className="text-foreground" />
                </Button>
              </div>
              <nav className="flex flex-col p-4 space-y-6 pt-12">
                {navLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    className="text-lg text-foreground/80 hover:text-foreground font-medium transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.text}
                  </a>
                ))}
                <div className="flex space-x-4 pt-4 border-t border-border">
                  <Button variant="ghost" size="icon" asChild className="hover:bg-primary/10">
                    <a href="https://github.com/Lomanelo" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <Github size={20} className="text-foreground" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon" asChild className="hover:bg-primary/10">
                    <a href="https://www.linkedin.com/in/rahim-rady-0a9a7a248/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <Linkedin size={20} className="text-foreground" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon" asChild className="hover:bg-primary/10">
                    <a href="https://www.instagram.com/rahimrady/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <Instagram size={20} className="text-foreground" />
                    </a>
                  </Button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}