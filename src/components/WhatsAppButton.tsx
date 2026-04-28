import { MessageCircle } from "lucide-react";

export const WhatsAppButton = () => (
  <a
    href="https://wa.me/977000000000?text=Hello%20Home%20Nepal%20Solution"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with us on WhatsApp"
    className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-elegant hover:scale-110 transition-smooth animate-float"
  >
    <MessageCircle className="w-7 h-7" />
  </a>
);
