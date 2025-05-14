import { Github, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/providers/language-provider';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Rahim Rady</h3>
            <p className="text-muted-foreground mb-4 max-w-md">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" asChild aria-label="GitHub">
                <a href="https://github.com/Lomanelo" target="_blank" rel="noopener noreferrer">
                  <Github size={20} />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild aria-label="LinkedIn">
                <a href="https://www.linkedin.com/in/rahim-rady-0a9a7a248/" target="_blank" rel="noopener noreferrer">
                  <Linkedin size={20} />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild aria-label="Instagram">
                <a href="https://www.instagram.com/rahimrady/" target="_blank" rel="noopener noreferrer">
                  <Instagram size={20} />
                </a>
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-4">{t('footer.navigation')}</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-muted-foreground hover:text-foreground transition-colors">{t('nav.home')}</a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">{t('nav.about')}</a>
              </li>
              <li>
                <a href="#projects" className="text-muted-foreground hover:text-foreground transition-colors">{t('nav.projects')}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-muted-foreground">
                <Mail size={16} className="mr-2" />
                <a href="mailto:rahimrady@gmail.com" className="hover:text-foreground transition-colors">
                  rahimrady@gmail.com
                </a>
              </li>
              <li className="flex items-center text-muted-foreground">
                <Phone size={16} className="mr-2" />
                <a href="tel:+33634382785" className="hover:text-foreground transition-colors">
                  +33 6 34 38 27 85
                </a>
              </li>
              <li className="flex items-center text-muted-foreground">
                <MapPin size={16} className="mr-2" />
                <span>Lyon, France</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
          <p>© {currentYear} Rahim Rady. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}