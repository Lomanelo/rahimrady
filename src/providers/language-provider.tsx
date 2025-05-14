import { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'hero.title': 'Web Developer & Designer',
    'hero.description': 'Building beautiful, responsive websites and applications with modern technologies and clean design.',
    'hero.viewProjects': 'View Projects',
    'hero.aboutMe': 'About Me',
    'about.title': 'About Me',
    'about.description': 'I\'m a passionate web and mobile developer with a focus on creating elegant, functional digital experiences. With expertise in modern technologies, I bring ideas to life through clean code and beautiful design.',
    'about.location': 'Based in Lyon, France, I specialize in building cross-platform solutions that deliver exceptional user experiences.',
    'skills.webDev.title': 'Web Development',
    'skills.webDev.description': 'Building responsive websites and applications with React, Next.js, and TypeScript.',
    'skills.mobileDev.title': 'Mobile Development',
    'skills.mobileDev.description': 'Creating cross-platform mobile apps using React Native, Expo, and Firebase.',
    'skills.fullStack.title': 'Full Stack',
    'skills.fullStack.description': 'Developing end-to-end solutions with modern frontend and backend technologies.',
    'journey.title': 'My Journey',
    'journey.description1': 'With experience in both web and mobile development, I\'ve worked on diverse projects from educational platforms to social networking apps. I specialize in creating cross-platform solutions using React, React Native, and modern development tools.',
    'journey.description2': 'My approach combines technical expertise with creative problem-solving, ensuring that every project not only functions flawlessly but also provides an exceptional user experience across all devices.',
    'projects.title': 'My Projects',
    'projects.description': 'Explore a selection of my recent work, showcasing my skills in web development, mobile development, design, and interactive experiences.',
    'projects.visit': 'Visit',
    'projects.featured': 'Featured',
    'footer.description': 'Building beautiful digital experiences with cutting-edge web technologies.',
    'footer.navigation': 'Navigation',
    'footer.contact': 'Contact',
    'footer.rights': 'All rights reserved.',
    'technical.title': 'Technical Skills',
    'technical.frontend': 'Frontend Development',
    'technical.backend': 'Backend & Database',
    'technical.mobile': 'Mobile Development',
    'technical.tools': 'Tools & Others',
    'technical.skills.responsiveDesign': 'Responsive Design',
    'technical.skills.crossPlatform': 'Cross-platform Development',
    'technical.skills.firebaseIntegration': 'Firebase Integration',
    'technical.skills.iosDevelopment': 'iOS Development',
    'projects.shytext.description': 'A React Native mobile app designed to help users connect with people nearby in a discreet and less awkward manner. Built with Expo and modern mobile development practices.',
    'projects.rouhalia.description': 'A website offering personalized healing and motivation sessions with a holistic approach, addressing mind, body, and spirit.',
    'projects.optimus.description': 'An online platform for an educational consultancy helping students pursue higher education opportunities abroad.'
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.projects': 'Projets',
    'hero.title': 'Développeur & Designer Web',
    'hero.description': 'Création de sites web et d\'applications responsives avec des technologies modernes et un design épuré.',
    'hero.viewProjects': 'Voir les Projets',
    'hero.aboutMe': 'À propos',
    'about.title': 'À propos de moi',
    'about.description': 'Je suis un développeur web et mobile passionné, axé sur la création d\'expériences numériques élégantes et fonctionnelles. Avec une expertise en technologies modernes, je donne vie aux idées à travers un code propre et un design soigné.',
    'about.location': 'Basé à Lyon, France, je me spécialise dans la création de solutions multiplateformes offrant des expériences utilisateur exceptionnelles.',
    'skills.webDev.title': 'Développement Web',
    'skills.webDev.description': 'Création de sites web et d\'applications responsives avec React, Next.js et TypeScript.',
    'skills.mobileDev.title': 'Développement Mobile',
    'skills.mobileDev.description': 'Création d\'applications mobiles multiplateformes avec React Native, Expo et Firebase.',
    'skills.fullStack.title': 'Full Stack',
    'skills.fullStack.description': 'Développement de solutions complètes avec des technologies frontend et backend modernes.',
    'journey.title': 'Mon Parcours',
    'journey.description1': 'Fort d\'une expérience en développement web et mobile, j\'ai travaillé sur divers projets, des plateformes éducatives aux applications de réseaux sociaux. Je me spécialise dans la création de solutions multiplateformes utilisant React, React Native et des outils de développement modernes.',
    'journey.description2': 'Mon approche combine expertise technique et résolution créative de problèmes, garantissant que chaque projet fonctionne parfaitement tout en offrant une expérience utilisateur exceptionnelle sur tous les appareils.',
    'projects.title': 'Mes Projets',
    'projects.description': 'Découvrez une sélection de mes travaux récents, démontrant mes compétences en développement web, mobile, design et expériences interactives.',
    'projects.visit': 'Visiter',
    'projects.featured': 'En vedette',
    'footer.description': 'Création d\'expériences numériques exceptionnelles avec des technologies web de pointe.',
    'footer.navigation': 'Navigation',
    'footer.contact': 'Contact',
    'footer.rights': 'Tous droits réservés.',
    'technical.title': 'Compétences Techniques',
    'technical.frontend': 'Développement Frontend',
    'technical.backend': 'Backend & Base de données',
    'technical.mobile': 'Développement Mobile',
    'technical.tools': 'Outils & Autres',
    'technical.skills.responsiveDesign': 'Design Responsive',
    'technical.skills.crossPlatform': 'Développement Multiplateforme',
    'technical.skills.firebaseIntegration': 'Intégration Firebase',
    'technical.skills.iosDevelopment': 'Développement iOS',
    'projects.shytext.description': 'Une application mobile React Native conçue pour aider les utilisateurs à se connecter avec des personnes à proximité de manière discrète et moins gênante. Développée avec Expo et des pratiques modernes de développement mobile.',
    'projects.rouhalia.description': 'Un site web proposant des séances personnalisées de guérison et de motivation avec une approche holistique, abordant l\'esprit, le corps et l\'âme.',
    'projects.optimus.description': 'Une plateforme en ligne pour un cabinet de conseil en éducation aidant les étudiants à poursuivre des opportunités d\'études supérieures à l\'étranger.'
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  const value = {
    language,
    setLanguage: (lang: Language) => {
      setLanguage(lang);
      localStorage.setItem('language', lang);
    },
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};