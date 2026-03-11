import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Images, Award, LogOut, Home, Loader2, ShieldAlert, Palette, Settings, MessageSquare } from "lucide-react";
import GalleryManager from "@/components/admin/GalleryManager.jsx";
import CertificatesManager from "@/components/admin/CertificatesManager.jsx";
import SettingsManager from "@/components/admin/SettingsManager.jsx";
import MessageManager from "@/components/admin/MessageManager.jsx";

// TypeScript 'type Tab' yahan se delete kar di gayi hai

const AdminDashboard = () => {
  const { user, isAdmin, loading, signOut } = useAuth();

  // Generics <Tab> hata kar simple useState rakha hai
  const [activeTab, setActiveTab] = useState("gallery");
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/admin/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 size={28} className="animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    navigate("/admin/login");
    return null;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center max-w-sm">
          <ShieldAlert size={48} className="text-destructive mx-auto mb-4" />
          <h2 className="font-serif text-2xl mb-2">Access Denied</h2>
          <p className="font-lato text-sm text-muted-foreground mb-6">
            Your account does not have admin privileges. Please contact the site owner.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-lato text-sm hover:bg-primary/90 transition-all"
          >
            Return to Portfolio
          </button>
        </div>
      </div>
    );
  }

  // Array se TypeScript ki type definition hata di hai
  const tabs = [
    { id: "gallery", label: "Gallery", icon: <Images size={16} /> },
    { id: "certificates", label: "Certificates", icon: <Award size={16} /> },
    { id: "messages", label: "Messages", icon: <MessageSquare size={16} /> },
    { id: "settings", label: "Settings", icon: <Settings size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blush/10 via-background to-golden/10">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Palette size={16} className="text-primary" />
            </div>
            <div>
              <p className="font-script text-lg text-rose-deep leading-none">Shazia Nayyar</p>
              <p className="font-lato text-xs text-muted-foreground tracking-widest uppercase leading-tight">Admin Panel</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground font-lato text-xs tracking-wide px-3 py-2 rounded-lg hover:bg-muted transition-all"
            >
              <Home size={14} /> Portfolio
            </button>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 text-muted-foreground hover:text-destructive font-lato text-xs tracking-wide px-3 py-2 rounded-lg hover:bg-destructive/10 transition-all"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-card rounded-2xl border border-border p-5 mb-6 flex items-center gap-4 shadow-soft">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Palette size={20} className="text-primary" />
          </div>
          <div>
            <p className="font-serif text-base">Welcome back, Admin</p>
            <p className="font-lato text-xs text-muted-foreground">{user.email}</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6 bg-muted/50 p-1 rounded-xl w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-lato text-sm tracking-wide transition-all duration-200 ${activeTab === tab.id
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground"
                }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
        <div>
          {activeTab === "gallery" && <GalleryManager />}
          {activeTab === "certificates" && <CertificatesManager />}
          {activeTab === "messages" && <MessageManager />}
          {activeTab === "settings" && <SettingsManager />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
