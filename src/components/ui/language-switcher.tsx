import { Button } from '@/components/ui/button';
import { useLanguage } from '@/providers/language-provider';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-1">
      <Button
        variant={language === 'en' ? 'default' : 'ghost'}
        size="sm"
        className="text-xs font-medium"
        onClick={() => setLanguage('en')}
      >
        EN
      </Button>
      <Button
        variant={language === 'fr' ? 'default' : 'ghost'}
        size="sm"
        className="text-xs font-medium"
        onClick={() => setLanguage('fr')}
      >
        FR
      </Button>
    </div>
  );
}