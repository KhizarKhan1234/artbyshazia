import { Instagram, Facebook, Mail, Settings } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  // TypeScript annotation (: string) hata di gayi hai
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      className="relative overflow-hidden py-16"
      style={{
        background:
          "linear-gradient(135deg, hsl(20 15% 12%) 0%, hsl(350 20% 15%) 100%)",
      }}
    >
      {/* Watercolor blob */}
      <div
        className="absolute top-0 right-0 w-80 h-80 pointer-events-none opacity-10 blur-3xl rounded-full"
        style={{ background: "hsl(350 80% 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 pointer-events-none opacity-10 blur-3xl rounded-full"
        style={{ background: "hsl(38 80% 70%)" }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <p className="font-script text-4xl text-primary">Shazia Nayyar</p>
            <p className="font-garamond italic text-sm" style={{ color: "hsl(40 30% 70%)" }}>
              Water Colour Artist · Creative Illustrator
              <br />
              Art Storyteller · Visual Dreamer
            </p>
            <div className="flex gap-3 mt-2">
              <a
                href="https://www.instagram.com/nayyarshazia/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 hover:bg-primary hover:border-primary"
                style={{ borderColor: "hsl(40 30% 30%)", color: "hsl(40 30% 70%)" }}
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/shazia.nayyar/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 hover:bg-primary hover:border-primary"
                style={{ borderColor: "hsl(40 30% 30%)", color: "hsl(40 30% 70%)" }}
              >
                <Facebook size={16} />
              </a>
              <a
                href="mailto:shazianayyar8@gmail.com"
                className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 hover:bg-primary hover:border-primary"
                style={{ borderColor: "hsl(40 30% 30%)", color: "hsl(40 30% 70%)" }}
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-lato text-xs uppercase tracking-widest mb-5" style={{ color: "hsl(40 30% 50%)" }}>
              Explore
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", id: "home" },
                { label: "About the Artist", id: "about" },
                { label: "Gallery", id: "gallery" },
                { label: "Achievements", id: "exhibitions" },
                { label: "Artist Statement", id: "statement" },
                { label: "Contact", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="font-garamond text-base transition-colors duration-200 hover:text-primary"
                    style={{ color: "hsl(40 30% 65%)" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-lato text-xs uppercase tracking-widest mb-5" style={{ color: "hsl(40 30% 50%)" }}>
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:shazianayyar8@gmail.com"
                className="block font-garamond text-base hover:text-primary transition-colors duration-200"
                style={{ color: "hsl(40 30% 65%)" }}
              >
                shazianayyar8@gmail.com
              </a>
              <a
                href="tel:03464362680"
                className="block font-garamond text-base hover:text-primary transition-colors duration-200"
                style={{ color: "hsl(40 30% 65%)" }}
              >
                +92 346 436 2680
              </a>
              <p className="font-garamond text-sm italic" style={{ color: "hsl(40 30% 45%)" }}>
                Lahore, Pakistan
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-8"
          style={{
            background:
              "linear-gradient(90deg, transparent, hsl(40 30% 30%), transparent)",
          }}
        />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-lato text-xs" style={{ color: "hsl(40 30% 40%)" }}>
            © {new Date().getFullYear()} Shazia Nayyar. All artwork and content rights reserved.
            {" | "}
            Powered by{" "}
            <a
              href="https://khizarkhanportfolio.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors duration-200 underline decoration-dotted"
            >
              Khizar Khan
            </a>
          </p>
          <div className="flex items-center gap-4">
            <p className="font-script text-primary text-xl opacity-60">Painted with Love</p>
            <Link
              to="/admin/login"
              className="font-lato text-xs flex items-center gap-1 transition-colors duration-200"
              style={{ color: "hsl(40 30% 35%)" }}
              title="Admin"
            >
              <Settings size={11} /> Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
