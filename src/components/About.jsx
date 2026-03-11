import defaultArtistProfile from "@/assets/artist-profile.jpg";
import { useState, useEffect } from "react";
import API from "@/api/axios";

const timelineItems = [
  {
    year: "Early Years",
    title: "Literary Heritage",
    description:
      "Born into a world of poetry and art, Shazia grew up as the daughter of Mr. Kaleem Usmani (Late), the renowned poet who penned iconic national songs. This literary upbringing shaped her artistic sensibility and deep love for storytelling.",
    icon: "✦",
  },
  {
    year: "Teaching Career",
    title: "Educator at Heart",
    description:
      "Shazia dedicated years of her life to education, serving as a teacher at Beaconhouse School Lahore and later at the prestigious Karachi Grammar School. Her time in classrooms nurtured not only students but also her own creative spirit.",
    icon: "✦",
  },
  {
    year: "Artistic Calling",
    title: "Embracing the Brush",
    description:
      "Heeding the call of her creative soul, Shazia transitioned into full-time artistry. She honed her watercolour technique through rigorous study at Artefacto under world-class mentors, where her distinctive voice as a painter truly emerged.",
    icon: "✦",
  },
  {
    year: "Recognition",
    title: "International Presence",
    description:
      "Her work has been exhibited nationally and internationally — from galleries in Pakistan to exhibitions in Saudi Arabia and the United States. Each painting is a poem, a story told through the fluid dance of pigment and water.",
    icon: "✦",
  },
];

const About = () => {
  const [artistProfile, setArtistProfile] = useState(defaultArtistProfile);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await API.get("/settings");
        if (data.aboutPictureUrl) {
          setArtistProfile(data.aboutPictureUrl);
        }
      } catch (error) {
        console.error("Failed to load settings", error);
      }
    };
    fetchSettings();
  }, []);

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, hsl(40 60% 98%) 0%, hsl(350 50% 97%) 50%, hsl(38 60% 97%) 100%)",
        }}
      />

      {/* Watercolor blob decorations */}
      <div
        className="absolute top-20 right-0 w-96 h-96 pointer-events-none opacity-10 blur-3xl rounded-full"
        style={{ background: "hsl(350 80% 75%)" }}
      />
      <div
        className="absolute bottom-20 left-0 w-80 h-80 pointer-events-none opacity-10 blur-3xl rounded-full"
        style={{ background: "hsl(38 80% 75%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="font-script text-primary text-xl mb-3">The Story Behind the Art</p>
          <h2 className="font-serif text-5xl md:text-6xl font-normal mb-6">
            About the <span className="italic text-gradient-rose">Artist</span>
          </h2>
          <div className="watercolor-divider max-w-xs mx-auto" />
        </div>

        {/* Bio + Photo Grid */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          {/* Photo */}
          <div className="relative">
            <div
              className="absolute -top-4 -left-4 w-full h-full rounded-3xl opacity-20"
              style={{ background: "var(--gradient-gold)" }}
            />
            <img
              src={artistProfile}
              alt="Shazia Nayyar in her studio"
              className="relative w-full rounded-3xl shadow-card object-cover"
              style={{ maxHeight: "540px" }}
            />
            {/* Quote overlay */}
            <div
              className="absolute -bottom-6 -right-6 bg-card rounded-2xl p-5 shadow-card max-w-xs border border-border"
            >
              <p className="font-garamond italic text-base text-muted-foreground leading-relaxed">
                "Art is the language my soul speaks when words are not enough."
              </p>
              <p className="font-script text-primary text-sm mt-2">— Shazia Nayyar</p>
            </div>
          </div>

          {/* Bio text */}
          <div>
            <h3 className="font-serif text-3xl font-normal mb-6">
              A Life Woven in <span className="italic text-gradient-rose">Art & Words</span>
            </h3>
            <div className="space-y-5 font-lato text-muted-foreground leading-relaxed">
              <p>
                Shazia Nayyar's story is one of heritage meeting passion. As the daughter of
                Mr. Kaleem Usmani (Late) — the celebrated poet whose words echo through Pakistan's
                national consciousness — she grew up in an atmosphere where creative expression
                was as natural as breathing.
              </p>
              <p>
                Before fully embracing her life as an artist, Shazia served as an educator at
                two of Pakistan's most distinguished institutions: Beaconhouse School in Lahore
                and Karachi Grammar School. These years of dedicated teaching not only shaped
                young minds but also deepened her own understanding of beauty, discipline, and
                creative growth.
              </p>
              <p>
                The transition from educator to full-time artist came as an answer to a calling
                she could no longer quiet. Under the guidance of world-class mentors at Artefacto,
                she refined her watercolour technique — learning to let pigment breathe, bleed,
                and bloom on paper in ways that mirror the unpredictable grace of nature itself.
              </p>
              <p>
                Today, Shazia's work stands as testament to a life richly lived — her paintings
                are love letters to the natural world, each one a story waiting to be felt.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3 className="font-serif text-3xl text-center mb-12 font-normal">
            Her <span className="italic text-gradient-rose">Journey</span>
          </h3>
          <div className="relative">
            {/* Center line */}
            <div className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

            <div className="space-y-8">
              {timelineItems.map((item, idx) => (
                <div
                  key={idx}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                >
                  {/* Content card */}
                  <div className="flex-1">
                    <div
                      className={`bg-card rounded-2xl p-6 shadow-soft border border-border hover:shadow-card transition-all duration-300 ${idx % 2 === 0 ? "md:text-right" : "md:text-left"
                        }`}
                    >
                      <span className="font-lato text-xs text-primary uppercase tracking-widest mb-1 block">
                        {item.year}
                      </span>
                      <h4 className="font-serif text-xl mb-3">{item.title}</h4>
                      <p className="font-lato text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center icon */}
                  <div className="hidden md:flex items-center justify-center w-10 h-10 flex-shrink-0 rounded-full bg-accent border-2 border-primary/30 text-primary text-xs z-10">
                    {item.icon}
                  </div>

                  {/* Empty space for the other side */}
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
