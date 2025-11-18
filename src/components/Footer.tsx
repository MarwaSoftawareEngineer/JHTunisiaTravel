import { Facebook, Instagram } from "lucide-react";
import { Button } from "./ui/button";
import logo from '../assets/logo.png';

const Footer = () => {  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      url: "https://facebook.com",
      hoverColor: "hover:text-blue-500",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com",
      hoverColor: "hover:text-pink-500",
    },
    {
      name: "TikTok",
      icon: () => (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      ),
      url: "https://tiktok.com",
      hoverColor: "hover:text-foreground",
    },
  ];

  return (
    <footer className="w-full border-t bg-background py-8 animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-2 mb-4">
                      <img src={logo} alt="JH.Tunisia Travel" className="h-16 w-16 object-contain" />

            <h3 className="text-xl font-playfair font-bold text-primary">JH.Tunisia Travel</h3>
          </div>
        <div className="flex flex-col items-center justify-center space-y-6">
          {/* Social Media Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <Button
                key={social.name}
                variant="ghost"
                size="icon"
                asChild
                className={`h-12 w-12 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg`}
              >
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <social.icon />
                </a>
              </Button>
            ))}
          </div>
        

          {/* Copyright */}
          <div className="text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Your gateway to North African adventures.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
