import { Link } from "react-router-dom";
import logoImage from "@/assets/logo.png";

export const Logo = ({ variant = "dark" }: { variant?: "dark" | "light" }) => {
  return (
    <Link to="/" className="flex items-start gap-0 group -ml-6 -mt-1 md:ml-0 md:mt-0" aria-label="Home Nepal Solution home">
      <img
        src={logoImage}
        alt="Home Nepal Solution logo"
        width={160}
        height={60}
        className="object-contain"
        style={{
          width: "160px",
          height: "60px",
          objectFit: "contain",
          display: "block",
          marginLeft: "-8px",
          border: "none",
          background: "transparent",
        }}
      />
    </Link>
  );
};
