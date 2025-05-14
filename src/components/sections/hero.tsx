'use client';

import { motion } from 'framer-motion';
import { SplineScene } from '@/components/ui/splite';
import { Button } from '@/components/ui/button';
import { ArrowRight, Github, Instagram, Linkedin } from 'lucide-react';
import { HoverSpotlight } from '@/components/ui/hover-spotlight';
import { Spotlight } from '@/components/ui/spotlight';
import { useLanguage } from '@/providers/language-provider';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section 
      id="home"
      className="min-h-screen flex flex-col items-center justify-center pt-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-small-white/[0.2] -z-10" />
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      <div className="container mx-auto px-4 pt-24 md:pt-0 relative z-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="md:pr-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Rahim Rady
                <div className="text-primary mt-2">{t('hero.title')}</div>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-md">
                {t('hero.description')}
              </p>
              
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" className="group">
                  <a href="#projects">
                    {t('hero.viewProjects')}
                    <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="#about">
                    {t('hero.aboutMe')}
                  </a>
                </Button>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                  <a href="https://github.com/Lomanelo" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github size={20} />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href="https://www.linkedin.com/in/rahim-rady-0a9a7a248/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin size={20} />
                  </a>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <a href="https://www.instagram.com/rahimrady/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <Instagram size={20} />
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
          
          <div className="hidden md:block relative h-[600px] bg-muted/30 rounded-lg">
            <SplineScene 
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
            <HoverSpotlight className="from-primary/20 via-primary/10 to-transparent" size={300} />
          </div>
        </div>
      </div>
    </section>
  );
}