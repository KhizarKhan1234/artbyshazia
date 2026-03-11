import heroBg from "@/assets/hero-bg.jpg";

const ArtistStatement = () => {
  return (
    <section
      id="statement"
      className="py-24 md:py-32 relative overflow-hidden"
    >
      {/* Watercolor wash background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.2,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, hsl(40 80% 97% / 0.92) 0%, hsl(350 60% 96% / 0.88) 50%, hsl(38 70% 96% / 0.92) 100%)",
        }}
      />

      {/* Decorative large quotation marks */}
      <div className="absolute top-16 left-10 font-serif text-primary/10 text-[200px] leading-none select-none pointer-events-none">
        "
      </div>
      <div className="absolute bottom-10 right-10 font-serif text-primary/10 text-[200px] leading-none select-none pointer-events-none rotate-180">
        "
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Header */}
        <p className="font-script text-primary text-xl mb-3">In Her Own Words</p>
        <h2 className="font-serif text-5xl md:text-6xl font-normal mb-12">
          Artist <span className="italic text-gradient-rose">Statement</span>
        </h2>

        {/* Decorative brushstroke line */}
        <svg
          className="w-48 h-8 mx-auto mb-12 text-primary"
          viewBox="0 0 200 30"
          fill="none"
        >
          <path
            d="M10 20 Q50 5 100 15 Q150 25 190 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />
          <path
            d="M20 22 Q70 8 120 18 Q160 26 195 12"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.2"
          />
        </svg>

        {/* Statement text */}
        <div className="space-y-7">
          <p className="font-garamond text-xl md:text-2xl italic leading-relaxed text-foreground/90">
            "My watercolour practice is rooted in the quiet majesty of nature — in the way light
            filters through morning mist, the way petals hold the memory of rain, the way a bird
            on a branch embodies freedom and stillness at once."
          </p>

          <p className="font-garamond text-lg md:text-xl leading-relaxed text-muted-foreground">
            "Growing up surrounded by my father's poetry taught me that the most profound
            truths live not in grand declarations, but in the tender observation of small,
            beautiful things. Watercolour, with its unpredictable nature, its willingness to
            surprise even its maker, became the perfect language for this kind of seeing."
          </p>

          <p className="font-garamond text-lg md:text-xl leading-relaxed text-muted-foreground">
            "When I paint, I am not just placing pigment on paper. I am telling stories —
            of the landscapes that have held me, the flowers that have made me pause, the
            creatures that have reminded me that beauty is not reserved for grand gestures.
            Every wash of colour is a breath, every bloom a conversation with the world."
          </p>

          <p className="font-garamond text-xl md:text-2xl italic leading-relaxed text-foreground/90">
            "I paint because the world is infinitely more beautiful than we remember to notice.
            It is my deepest hope that my work gives you a moment to stop, to breathe, and
            to feel that beauty too."
          </p>
        </div>

        {/* Signature */}
        <div className="mt-14 flex flex-col items-center gap-3">
          <div className="watercolor-divider w-32" />
          <p className="font-script text-primary text-3xl">Shazia Nayyar</p>
          <p className="font-lato text-xs text-muted-foreground tracking-widest uppercase">
            Water Colour Artist · Lahore, Pakistan
          </p>
        </div>
      </div>
    </section>
  );
};

export default ArtistStatement;
