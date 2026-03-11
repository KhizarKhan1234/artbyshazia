import heroBg from "@/assets/hero-bg.jpg";
import defaultArtistProfile from "@/assets/artist-profile.jpg";
import { useState, useEffect } from "react";
import API from "@/api/axios";

const Hero = () => {
  const [artistProfile, setArtistProfile] = useState(defaultArtistProfile);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await API.get("/settings");
        if (data.profilePictureUrl) {
          setArtistProfile(data.profilePictureUrl);
        }
      } catch (error) {
        console.error("Failed to load settings", error);
      }
    };
    fetchSettings();
  }, []);
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, hsl(40 80% 97%) 0%, hsl(350 60% 96%) 50%, hsl(38 70% 96%) 100%)",
      }}
    >
      {/* Watercolor BG overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.35,
        }}
      />

      {/* Decorative brush SVG top-right */}
      <svg
        className="absolute top-0 right-0 w-96 h-96 pointer-events-none opacity-20"
        viewBox="0 0 400 400"
        fill="none"
      >
        <ellipse cx="320" cy="80" rx="180" ry="100" fill="hsl(350, 80%, 85%)" />
        <ellipse cx="350" cy="120" rx="120" ry="70" fill="hsl(38, 80%, 80%)" />
      </svg>

      {/* Decorative brush SVG bottom-left */}
      <svg
        className="absolute bottom-0 left-0 w-80 h-80 pointer-events-none opacity-15"
        viewBox="0 0 400 400"
        fill="none"
      >
        <ellipse cx="80" cy="320" rx="160" ry="90" fill="hsl(38, 80%, 80%)" />
        <ellipse cx="50" cy="350" rx="100" ry="60" fill="hsl(350, 80%, 85%)" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <div className="order-2 md:order-1">
          {/* Script accent */}
          <p className="font-script text-primary text-xl mb-3 animate-fade-up opacity-0 delay-100">
            Welcome to the world of
          </p>

          {/* Main Name */}
          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-normal leading-tight mb-4 animate-fade-up opacity-0 delay-200">
            Shazia
            <br />
            <span className="text-gradient-rose italic">Nayyar</span>
          </h1>

          {/* Tagline */}
          <div className="flex items-center gap-3 mb-8 animate-fade-up opacity-0 delay-300">
            <div className="w-8 h-px bg-primary opacity-60" />
            <p className="font-garamond text-lg text-muted-foreground italic tracking-wide">
              Water Colour Artist · Creative Illustrator · Art Storyteller · Visual Dreamer
            </p>
          </div>

          {/* Intro paragraph */}
          <p className="font-lato text-base text-muted-foreground leading-relaxed max-w-lg mb-10 animate-fade-up opacity-0 delay-400">
            A passionate watercolour artist whose creative journey is deeply rooted in heritage,
            education, and a profound love for nature. Daughter of the renowned poet Mr. Kaleem
            Usmani (Late), she captures the poetry of nature through delicate and expressive
            watercolour techniques — exhibited nationally and internationally.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 animate-fade-up opacity-0 delay-500">
            <button
              onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3 bg-primary text-primary-foreground font-lato text-sm tracking-widest uppercase rounded-full hover:shadow-hover transition-all duration-300 hover:scale-105"
            >
              View Gallery
            </button>
            <button
              onClick={scrollToAbout}
              className="px-8 py-3 border border-primary text-primary font-lato text-sm tracking-widest uppercase rounded-full hover:bg-accent transition-all duration-300"
            >
              About the Artist
            </button>
          </div>
        </div>

        {/* Profile Image */}
        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative animate-fade-up opacity-0 delay-300">
            {/* Decorative rings */}
            <div className="absolute -inset-4 rounded-full border border-primary/20" />
            <div className="absolute -inset-8 rounded-full border border-primary/10" />
            {/* Golden blob shape */}
            <div
              className="absolute inset-0 rounded-full opacity-30 blur-2xl"
              style={{
                background: "radial-gradient(circle, hsl(38, 80%, 85%) 30%, hsl(350, 60%, 85%) 70%)",
                transform: "scale(1.1)",
              }}
            />
            <div
              className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-hover border-4"
              style={{ borderColor: "hsl(350 45% 85%)" }}
            >
              <img
                src={artistProfile}
                alt="Shazia Nayyar - Watercolour Artist"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Floating badge */}
            <div
              className="absolute -bottom-4 -right-4 bg-card rounded-2xl px-4 py-3 shadow-card border border-border animate-float"
            >
              <p className="font-script text-primary text-sm">Artist & Storyteller</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors animate-fade-in opacity-0 delay-600"
      >
        <span className="font-lato text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-primary/40 animate-shimmer" />
      </button>
    </section>
  );
};

export default Hero;
