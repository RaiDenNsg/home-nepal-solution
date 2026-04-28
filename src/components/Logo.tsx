import { Home } from "lucide-react";
import { Link } from "react-router-dom";

export const Logo = ({ variant = "dark" }: { variant?: "dark" | "light" }) => {
  const textColor = variant === "dark" ? "text-primary" : "text-white";
  return (
    <Link to="/" className="flex items-center gap-3 group" aria-label="Home Nepal Solution home">
      <div className="w-11 h-11 rounded-xl bg-gradient-cta flex items-center justify-center shadow-elegant group-hover:scale-105 transition-smooth">
        <Home className="w-6 h-6 text-white" strokeWidth={2.5} />
      </div>
      <div className="leading-tight">
        <div className={`font-heading font-bold text-base ${textColor}`}>Home Nepal</div>
        <div className="font-heading font-bold text-xs text-accent tracking-widest -mt-0.5">SOLUTION</div>
      </div>
    </Link>
  );
};
