import { FaWhatsapp } from "react-icons/fa"
import { Button } from "../components/ui/button";

interface FloatingWhatsAppProps {
  phoneNumber: string;
  message?: string;
}

const FloatingWhatsApp = ({ 
  phoneNumber, 
  message = "Hello! I'm interested in your tours." 
}: FloatingWhatsAppProps) => {
  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <Button
      onClick={handleClick}
      size="lg"
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-whatsapp p-0 shadow-lg transition-all hover:bg-whatsapp-hover hover:scale-110 hover:shadow-xl animate-fade-in animate-scale-in animate-[pulse_3s_ease-in-out_infinite]"
      aria-label="Contact us on WhatsApp"
    >
<FaWhatsapp className="h-16 w-16 text-green-500 animate-[bounce_2s_ease-in-out_infinite]" />
    </Button>
  );
};

export default FloatingWhatsApp;
