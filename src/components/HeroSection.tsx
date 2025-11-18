import { Search } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useLanguage } from '../contexts/LanguageContext';
import sahara from '../assets/tunisia-sahara.jpg';
import eljam from '../assets/tunisia-el-djem.jpg';
import sidiBousid from '../assets/tunisia-sidi-bou-said.jpg';
import heroImage from '../assets/hero-tunisia.jpg';
import medina from '../assets/tunisia-medina.jpg';
import bizerta from '../assets/tunisia-bizerta.jpg';
import djerba from '../assets/tunisia-djerba-traditional.jpg';
import { useState, useEffect } from 'react';

export const HeroSection = () => {
  const { t } = useLanguage();
  const [currentImage, setCurrentImage] = useState(heroImage);

  useEffect(() => {
    const images = [sahara, sidiBousid, eljam, medina, bizerta , djerba];
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % images.length;
      setCurrentImage(images[currentIndex]);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center transform scale-105 transition-all duration-1000"
        style={{ backgroundImage: `url(${currentImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="absolute inset-0" style={{ background: 'var(--gradient-glow)' }} />
      </div>
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(203,161,53,0.1),transparent_50%)]" />
      
      <div className="relative z-10 container px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
  
          
          <h2 className="text-5xl md:text-7xl font-playfair font-black text-white drop-shadow-2xl leading-tight">
            {t('appName')}
          </h2>
          
          <p className="text-xl md:text-2xl text-white/90 font-light max-w-2xl mx-auto drop-shadow-lg">
            Experience the magic of Tunisia's culture, coast, and desert
          </p>
          
          <div className="flex gap-2 bg-white/98 backdrop-blur-md p-2.5 rounded-2xl shadow-2xl max-w-2xl mx-auto transform hover:scale-[1.02] transition-all hover:shadow-glow">
            <Input
              placeholder={t('search')}
              className="flex-1 border-0 focus-visible:ring-0 text-base h-12 px-4 bg-transparent"
            />
            <Button className="gap-2 h-12 px-6 rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:shadow-lg transition-all hover:scale-105">
              <Search className="h-5 w-5" />
              <span className="hidden sm:inline font-semibold">{t('searchButton')}</span>
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
