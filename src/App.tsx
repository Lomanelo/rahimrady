import { ThemeProvider } from '@/providers/theme-provider';
import { LanguageProvider } from '@/providers/language-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero';
import { AboutSection } from '@/components/sections/about';
import { ProjectsSection } from '@/components/sections/projects';

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider defaultTheme="dark">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
          </main>
          <Footer />
        </div>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;