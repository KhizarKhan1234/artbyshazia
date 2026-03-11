import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
// Local fallback assets
import artwork1 from "@/assets/artwork-1.jpg";
import artwork2 from "@/assets/artwork-2.jpg";
import artwork3 from "@/assets/artwork-3.jpg";
import artwork4 from "@/assets/artwork-4.jpg";
import artwork5 from "@/assets/artwork-5.jpg";
import artwork6 from "@/assets/artwork-6.jpg";

import API from "@/api/axios";

const FALLBACK_ARTWORKS = [
  { id: "f1", src: artwork1, title: "Lotus in Bloom", description: "A study in purity — soft pinks and golden tones celebrate the timeless elegance of the lotus.", category: "Nature Studies" },
  { id: "f2", src: artwork2, title: "Misty Horizons", description: "Layered mountain silhouettes at dawn, rendered in atmospheric blues and lavender washes.", category: "Landscapes" },
  { id: "f3", src: artwork3, title: "Regal Presence", description: "The peacock's magnificent plumage brought to life through bold, intricate watercolour work.", category: "Wildlife" },
  { id: "f4", src: artwork4, title: "Garden of Whispers", description: "A symphony of garden roses and wildflowers in warm pinks and golden yellows.", category: "Nature Studies" },
  { id: "f5", src: artwork5, title: "Cherry Blossom Songs", description: "Colourful birds resting on flowering branches — a celebration of spring's fleeting joy.", category: "Wildlife" },
  { id: "f6", src: artwork6, title: "The Ancient Oak", description: "Autumn's golden embrace around an ancient tree — a meditation on time and resilience.", category: "Landscapes" },
];

const Gallery = () => {
  const [artworks, setArtworks] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        const { data } = await API.get("/gallery");

        if (data && data.length > 0) {
          const published = data.filter(img => img.is_published !== false);
          const mapped = published.map((img) => ({
            id: img._id || img.id,
            src: img.image_url,
            title: img.title,
            description: img.description || "",
            category: img.category,
          }));
          setArtworks(mapped);
          const cats = ["All", ...Array.from(new Set(mapped.map((a) => a.category)))];
          setCategories(cats);
        } else {
          setArtworks(FALLBACK_ARTWORKS);
          setCategories(["All", "Nature Studies", "Landscapes", "Wildlife", "Experimental"]);
        }
      } catch (error) {
        console.error("Error fetching gallery:", error);
        setArtworks(FALLBACK_ARTWORKS);
        setCategories(["All", "Nature Studies", "Landscapes", "Wildlife", "Experimental"]);
      }
    };
    fetchArtworks();
  }, []);

  const filtered = activeCategory === "All"
    ? artworks
    : artworks.filter((a) => a.category === activeCategory);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };
  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  return (
    <section id="gallery" className="py-24 md:py-32 relative overflow-hidden bg-gradient-section">
      <div className="absolute top-0 right-0 w-72 h-72 opacity-10 blur-3xl rounded-full pointer-events-none" style={{ background: "hsl(38 80% 75%)" }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 opacity-10 blur-3xl rounded-full pointer-events-none" style={{ background: "hsl(350 80% 75%)" }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-script text-primary text-xl mb-3">Painted with the Heart</p>
          <h2 className="font-serif text-5xl md:text-6xl font-normal mb-6">
            The <span className="italic text-gradient-rose">Gallery</span>
          </h2>
          <div className="watercolor-divider max-w-xs mx-auto mb-10" />

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full font-lato text-xs tracking-widest uppercase transition-all duration-300 ${activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "bg-card border border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((artwork, idx) => (
            <div
              key={artwork.id}
              className="break-inside-avoid relative group cursor-pointer bg-card rounded-2xl p-4 shadow-soft hover:shadow-hover transition-all duration-500 hover:-translate-y-1 border border-border/20 flex flex-col mb-6 pt-5"
              onClick={() => openLightbox(idx)}
            >
              {/* Gold/rose accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-golden/80 to-rose-deep/80 rounded-t-2xl" />

              {/* Image Frame */}
              <div className="rounded-xl overflow-hidden relative border border-border/20 mb-4 bg-muted/10">
                <img
                  src={artwork.src}
                  alt={artwork.title}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Text Area */}
              <div className="px-1 pb-1 text-foreground flex flex-col space-y-1">
                {artwork.category && (
                  <span className="font-lato text-[10px] tracking-widest uppercase text-primary">
                    {artwork.category}
                  </span>
                )}
                <h3 className="font-serif text-lg font-medium">{artwork.title}</h3>
                {artwork.description && (
                  <p className="font-lato text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {artwork.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground font-garamond italic text-xl">
            No artworks in this category yet — more coming soon.
          </div>
        )}
      </div>

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 lightbox-overlay flex items-center justify-center p-4" onClick={closeLightbox}>
          <div className="relative max-w-4xl w-full animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <button onClick={closeLightbox} className="absolute -top-12 right-0 text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              <X size={28} />
            </button>
            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].title}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="font-serif text-2xl text-primary-foreground mb-1">{filtered[lightboxIndex].title}</h3>
              <p className="font-garamond italic text-primary-foreground/70 text-base">{filtered[lightboxIndex].description}</p>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4 pointer-events-none">
              <button onClick={prevImage} className="pointer-events-auto text-primary-foreground/80 hover:text-primary-foreground transition-colors bg-foreground/30 rounded-full p-2 hover:bg-foreground/50">
                <ChevronLeft size={28} />
              </button>
              <button onClick={nextImage} className="pointer-events-auto text-primary-foreground/80 hover:text-primary-foreground transition-colors bg-foreground/30 rounded-full p-2 hover:bg-foreground/50">
                <ChevronRight size={28} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
