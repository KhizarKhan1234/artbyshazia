import { useState } from "react";
import { Mail, Phone, Send, Instagram, Facebook } from "lucide-react";
import API from "@/api/axios";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/messages", form);
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, hsl(350 50% 97%) 0%, hsl(38 70% 97%) 50%, hsl(40 60% 98%) 100%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-script text-primary text-xl mb-3">Let's Connect</p>
          <h2 className="font-serif text-5xl md:text-6xl font-normal mb-6">
            Get in <span className="italic text-gradient-rose">Touch</span>
          </h2>
          <div className="watercolor-divider max-w-xs mx-auto mb-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="font-serif text-2xl font-normal">Reach Out Directly</h3>

            <a
              href="mailto:shazianayyar123@gmail.com"
              className="flex items-center gap-4 p-5 bg-card rounded-2xl shadow-soft border border-border hover:shadow-card hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <Mail size={20} />
              </div>
              <div>
                <p className="font-lato text-xs text-muted-foreground uppercase tracking-widest mb-1">Email</p>
                <p className="font-garamond text-lg">shazianayyar8@gmail.com</p>
              </div>
            </a>

            <a
              href="tel:03464362680"
              className="flex items-center gap-4 p-5 bg-card rounded-2xl shadow-soft border border-border hover:shadow-card hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <Phone size={20} />
              </div>
              <div>
                <p className="font-lato text-xs text-muted-foreground uppercase tracking-widest mb-1">Phone</p>
                <p className="font-garamond text-lg">+92 346 436 2680</p>
              </div>
            </a>

            <div className="flex gap-4">
              <a href="https://www.instagram.com/nayyarshazia/" className="flex items-center gap-2 px-5 py-3 bg-card rounded-full shadow-soft border border-border text-muted-foreground hover:text-primary transition-all">
                <Instagram size={18} />
                <span className="font-lato text-sm">Instagram</span>
              </a>
              <a href="https://www.facebook.com/shazia.nayyar/" className="flex items-center gap-2 px-5 py-3 bg-card rounded-full shadow-soft border border-border text-muted-foreground hover:text-primary transition-all">
                <Facebook size={18} />
                <span className="font-lato text-sm">Facebook</span>
              </a>
            </div>
          </div>

          <div className="bg-card rounded-3xl p-8 shadow-card border border-border">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-10 gap-5">
                <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
                  <Send size={24} className="text-primary" />
                </div>
                <h3 className="font-serif text-2xl">Thank You!</h3>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2 border border-primary text-primary rounded-full font-lato text-sm tracking-widest uppercase hover:bg-accent transition-all"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="font-lato text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-background border border-border rounded-xl px-4 py-3"
                  />
                </div>
                <div>
                  <label className="font-lato text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-background border border-border rounded-xl px-4 py-3"
                  />
                </div>
                <div>
                  <label className="font-lato text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
