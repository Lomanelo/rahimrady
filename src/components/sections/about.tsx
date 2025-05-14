'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Palette, Globe } from 'lucide-react';
import { HoverSpotlight } from '@/components/ui/hover-spotlight';
import { useLanguage } from '@/providers/language-provider';

interface SkillCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

function SkillCard({ icon, title, description, delay }: SkillCardProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className="bg-card p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow"
    >
      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-medium mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </motion.div>
  );
}

export function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { t } = useLanguage();

  const skills = [
    {
      icon: <Code2 size={24} />,
      title: t('skills.webDev.title'),
      description: t('skills.webDev.description'),
    },
    {
      icon: <Palette size={24} />,
      title: t('skills.mobileDev.title'),
      description: t('skills.mobileDev.description'),
    },
    {
      icon: <Globe size={24} />,
      title: t('skills.fullStack.title'),
      description: t('skills.fullStack.description'),
    },
  ];

  const technicalSkills = [
    {
      category: t('technical.frontend'),
      skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "React Native", "Expo"]
    },
    {
      category: t('technical.backend'),
      skills: ["Node.js", "Express", "Firebase", "RESTful APIs", "PostgreSQL"]
    },
    {
      category: t('technical.mobile'),
      skills: ["React Native", "Expo", t('technical.skills.iosDevelopment'), t('technical.skills.firebaseIntegration'), "Mobile UI/UX"]
    },
    {
      category: t('technical.tools'),
      skills: ["Git", "VS Code", "npm/yarn", t('technical.skills.responsiveDesign'), t('technical.skills.crossPlatform')]
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              ref={ref}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="text-left"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('about.title')}</h2>
              <p className="text-lg text-muted-foreground mb-6">
                {t('about.description')}
              </p>
              <p className="text-lg text-muted-foreground">
                {t('about.location')}
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden border border-primary/20">
                <img 
                  src="/CVAvatar.png" 
                  alt="Rahim Rady"
                  className="w-full h-auto"
                />
                <HoverSpotlight className="from-primary/20 via-primary/10 to-transparent" size={400} />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {skills.map((skill, index) => (
            <SkillCard
              key={index}
              icon={skill.icon}
              title={skill.title}
              description={skill.description}
              delay={index + 1}
            />
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-4">{t('journey.title')}</h3>
              <p className="text-muted-foreground mb-4">
                {t('journey.description1')}
              </p>
              <p className="text-muted-foreground">
                {t('journey.description2')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-card p-6 rounded-lg shadow-sm border"
            >
              <h3 className="text-xl font-bold mb-6">{t('technical.title')}</h3>
              <div className="space-y-6">
                {technicalSkills.map((category, index) => (
                  <div key={index}>
                    <h4 className="font-medium mb-2">{category.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}