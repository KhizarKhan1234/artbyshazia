import { Award, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import API from "@/api/axios";

const Exhibitions = () => {
  const [certs, setCerts] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const { data } = await API.get("/certificates");
        setCerts(data || []);
      } catch (err) {
        console.error("Error fetching certificates:", err);
      }
    };
    fetchCerts();
  }, []);

  // Filter out any hidden certificates
  const visibleCerts = certs.filter((cert) => !cert.isHidden);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = (e) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + visibleCerts.length) % visibleCerts.length);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % visibleCerts.length);
  };

  return (
    <section id="exhibitions" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, hsl(38 70% 97%) 0%, hsl(0 0% 100%) 50%, hsl(350 50% 97%) 100%)",
        }}
      />

      {/* Gold accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 gold-divider" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="font-script text-primary text-xl mb-3">A Life on Display</p>
          <h2 className="font-serif text-5xl md:text-6xl font-normal mb-6">
            Certificates &{" "}
            <span className="italic text-gradient-rose">Awards</span>
          </h2>
          <div className="watercolor-divider max-w-xs mx-auto mb-6" />
          <p className="font-garamond italic text-lg text-muted-foreground max-w-2xl mx-auto">
            From the cultural halls of Pakistan to international galleries abroad, Shazia Nayyar's
            work has touched hearts across continents.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCerts.length > 0 ? (
            visibleCerts.map((cert, index) => (
              <div
                key={cert._id || cert.id}
                className="relative group bg-card rounded-2xl p-4 shadow-soft hover:shadow-hover transition-all duration-500 hover:-translate-y-1 border border-border/20 cursor-pointer flex flex-col pt-5"
                onClick={() => openLightbox(index)}
              >
                {/* Gold/rose accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-golden/80 to-rose-deep/80 rounded-t-2xl" />

                {/* Image Frame */}
                <div className="rounded-xl overflow-hidden bg-muted/10 mb-4 h-48 relative border border-border/20 flex-shrink-0">
                  <img
                    src={cert.image_url}
                    alt={cert.title}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="relative z-10 px-1 pb-1 text-foreground flex-1 flex flex-col">
                  {cert.type && (
                    <span className="font-lato text-[10px] tracking-widest uppercase mb-1 block text-primary">
                      {cert.type}
                    </span>
                  )}
                  <h3 className="font-serif text-lg font-medium mb-1 leading-snug">
                    {cert.title}
                  </h3>
                  {(cert.issuer || cert.year) && (
                    <div className="flex justify-between items-center mt-auto pt-2 border-t border-border mt-2">
                      <p className="font-lato text-xs text-muted-foreground truncate">
                        {cert.issuer}
                      </p>
                      {cert.year && (
                        <p className="font-lato text-[11px] text-primary/80 tracking-widest uppercase ml-2 flex-shrink-0">
                          {cert.year}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="inline-flex flex-col items-center gap-4 bg-card rounded-3xl px-10 py-8 shadow-soft border border-border mx-auto">
                <Award size={32} className="text-primary opacity-70" />
                <h3 className="font-serif text-2xl font-normal">Certificates & Awards</h3>
                <p className="font-lato text-sm text-muted-foreground max-w-sm text-center leading-relaxed">
                  Certificates are currently being updated. Please check back soon!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 lightbox-overlay flex flex-col items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors z-[60]"
          >
            <X size={36} />
          </button>

          <div
            className="relative max-w-4xl w-full h-full max-h-[85vh] flex items-center justify-center animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={visibleCerts[lightboxIndex].image_url}
              alt={visibleCerts[lightboxIndex].title}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />

            <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-2 md:-mx-16 pointer-events-none">
              <button
                onClick={prevImage}
                className="pointer-events-auto text-white/80 hover:text-white transition-colors bg-black/40 backdrop-blur-md rounded-full p-3 hover:bg-black/60 shadow-lg"
              >
                <ChevronLeft size={32} />
              </button>
              <button
                onClick={nextImage}
                className="pointer-events-auto text-white/80 hover:text-white transition-colors bg-black/40 backdrop-blur-md rounded-full p-3 hover:bg-black/60 shadow-lg"
              >
                <ChevronRight size={32} />
              </button>
            </div>
          </div>

          <div className="text-center mt-6 z-[60] text-white">
            <h3 className="font-serif text-2xl font-normal drop-shadow-md mb-2">
              {visibleCerts[lightboxIndex].title}
            </h3>
            {visibleCerts[lightboxIndex].type && (
              <p className="font-lato text-sm text-gray-300 tracking-widest uppercase">
                {visibleCerts[lightboxIndex].type}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Gold accent line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 gold-divider" />
    </section>
  );
};

export default Exhibitions;
