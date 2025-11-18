
import { Globe, User, Heart, LogIn, X, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import { useLanguage, Language } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'العربية', flag: '🇹🇳' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
];

export const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const { favoriteTours, favoriteCategories } = useFavorites();
  const currentLang = languages.find((l) => l.code === language);
  const totalFavorites = favoriteTours.length + favoriteCategories.length;

  const [showLogin, setShowLogin] = useState(false);
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (showLogin) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showLogin]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group cursor-pointer">
          <img src={logo} alt="JH.Tunisia Travel" className="h-16 w-16 object-contain" />
          <div className="flex flex-col">
            <h1 className="text-lg font-bold text-primary transition-all group-hover:text-secondary leading-tight">
              JH.Tunisia Travel
            </h1>
            <span className="text-xs text-muted-foreground">Tunisia Travel</span>
          </div>
        </Link>
        
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="gap-2 hover:bg-primary/10 transition-all hover:scale-105 relative">
            <Link to="/favorites">
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline">{t('favorites')}</span>
              {totalFavorites > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalFavorites}
                </span>
              )}
            </Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="gap-2 hover:bg-primary/10 transition-all hover:scale-105">
            <Link to="/profile">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">{t('profile')}</span>
            </Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2 hover:bg-primary/10 transition-all hover:scale-105">
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline font-medium">{currentLang?.flag} {currentLang?.name}</span>
                <span className="sm:hidden text-lg">{currentLang?.flag}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <span>{lang.flag}</span>
                  <span>{lang.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
            <Link to="/auth">

          <Button
            variant="ghost"
            size="sm"
            className="gap-2 hover:bg-primary/10 transition-all hover:scale-105"
            // onClick={() => {
            //   setShowLogin(true);
            //   setStep(1);
            // }}
          >       
            <LogIn className="h-4 w-4" />
            <span className="hidden sm:inline">{t('Login')}</span>
          </Button>
          </Link>
        </div>
      </div>

      {/* LOGIN MODAL */}
      {showLogin && (
        <div className="fixed inset-0 h-screen bg-black/50 backdrop-blur-md z-[60] flex items-center justify-center overflow-hidden" onClick={() => setShowLogin(false)}>
          <div className="bg-white w-[420px] max-w-[90vw] p-8 rounded-2xl shadow-xl relative text-center" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowLogin(false)}
              className="absolute left-4 top-4 text-gray-600 hover:text-black"
              aria-label="Fermer"
            >
              <X size={20} />
            </button>

            {/* STEP 1 — ENTER EMAIL */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-bold mb-2 text-center">S'inscrire ou se connecter</h2>
                <p className="text-sm text-gray-600 mb-4 text-center">
                  Passez commande plus facilement et accédez à vos billets depuis n'importe quel appareil.
                </p>

                <div className="flex justify-center gap-4 mb-6">
                  <button className="w-14 h-14 rounded-full border flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </button>
                  <button className="w-14 h-14 rounded-full border flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                  </button>
                  <button className="w-14 h-14 rounded-full border flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                      <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      <path fill="#ffffff" d="M16.671 15.346l.532-3.47h-3.328v-2.25c0-.949.465-1.874 1.956-1.874h1.513V5.8s-1.374-.235-2.686-.235c-2.741 0-4.533 1.662-4.533 4.669v2.25H7.078v3.47h3.047v8.385a12.09 12.09 0 003.75-.61v-7.775h2.796z"/>
                    </svg>
                  </button>
                </div>

                <input
                  type="email"
                  placeholder="Adresse e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border rounded-lg p-2 mb-4"
                />

                <button
                  onClick={() => email && setStep(2)}
                  className={`w-full py-2 rounded-lg text-white ${
                    email ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300 cursor-not-allowed'
                  }`}
                >
                  Continuer avec un compte
                </button>
              </div>
            )}

            {/* STEP 2 — SIGNUP FORM */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-bold mb-4 text-center">Inscrivez-vous</h2>

                <p className="text-sm text-gray-700 mb-1 text-left font-medium">{email}</p>
                <button onClick={() => setStep(1)} className="text-blue-600 text-sm underline mb-4 block text-left cursor-pointer">
                  Modifier
                </button>

                <input
                  type="text"
                  placeholder="Nom complet"
                  className="w-full border rounded-lg p-2 mb-4"
                />

                <div className="relative mb-4">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Mot de passe"
                    className="w-full border rounded-lg p-2 pr-10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <button className="w-full py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                  Créer un compte
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
