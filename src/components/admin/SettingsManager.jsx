import { useState, useEffect, useRef } from "react";
import { Loader2, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import API from "@/api/axios";

const SettingsManager = () => {
    const [profilePic, setProfilePic] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");
    const [aboutPic, setAboutPic] = useState(null);
    const [aboutPreviewUrl, setAboutPreviewUrl] = useState("");
    const [uploading, setUploading] = useState({ profile: false, about: false });
    const profileRef = useRef(null);
    const aboutRef = useRef(null);
    const { toast } = useToast();

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await API.get("/settings");
                if (data.profilePictureUrl) {
                    setProfilePic(data.profilePictureUrl);
                    setPreviewUrl(data.profilePictureUrl);
                }
                if (data.aboutPictureUrl) {
                    setAboutPic(data.aboutPictureUrl);
                    setAboutPreviewUrl(data.aboutPictureUrl);
                }
            } catch (error) {
                console.error("Failed to load settings", error);
            }
        };
        fetchSettings();
    }, []);

    const handleFileChange = (e, type) => {
        const file = e.target.files?.[0];
        if (file) {
            if (type === 'profile') {
                setPreviewUrl(URL.createObjectURL(file));
                handleUpload(file, 'profilePictureUrl', 'profile');
            } else if (type === 'about') {
                setAboutPreviewUrl(URL.createObjectURL(file));
                handleUpload(file, 'aboutPictureUrl', 'about');
            }
        }
    };

    const handleUpload = async (file, key, loadingKey) => {
        setUploading(prev => ({ ...prev, [loadingKey]: true }));
        const formData = new FormData();
        formData.append("image", file);
        formData.append("key", key);

        try {
            const { data } = await API.post("/settings/upload", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (loadingKey === 'profile') {
                setProfilePic(data.value);
                setPreviewUrl(data.value);
            } else {
                setAboutPic(data.value);
                setAboutPreviewUrl(data.value);
            }

            toast({ title: "Image updated successfully!" });
        } catch (error) {
            toast({ title: "Failed to update image", variant: "destructive" });
        }
        setUploading(prev => ({ ...prev, [loadingKey]: false }));
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="font-serif text-2xl">Site Settings</h2>
                <p className="font-lato text-sm text-muted-foreground mt-0.5">Manage global website settings</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
                    <h3 className="font-serif text-lg mb-4">Hero Section Image</h3>
                    <div className="flex flex-col items-center">
                        <div className="w-40 h-40 rounded-full border-4 border-muted overflow-hidden bg-background mb-4">
                            {previewUrl ? (
                                <img src={previewUrl} alt="Hero Profile" className="w-full h-full object-cover object-top" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                                    <ImageIcon size={40} />
                                </div>
                            )}
                        </div>
                        <div className="flex-1 space-y-4 text-center">
                            <p className="font-lato text-sm text-muted-foreground leading-relaxed">
                                This picture will be shown in the Hero section on the main website.
                            </p>
                            <input
                                type="file"
                                ref={profileRef}
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleFileChange(e, 'profile')}
                            />
                            <button
                                onClick={() => profileRef.current?.click()}
                                disabled={uploading.profile}
                                className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-lato text-sm flex items-center justify-center gap-2 w-full"
                            >
                                {uploading.profile && <Loader2 size={16} className="animate-spin" />}
                                {uploading.profile ? "Uploading..." : "Change Image"}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
                    <h3 className="font-serif text-lg mb-4">About Section Image</h3>
                    <div className="flex flex-col items-center">
                        <div className="w-40 h-56 rounded-xl border-4 border-muted overflow-hidden bg-background mb-4">
                            {aboutPreviewUrl ? (
                                <img src={aboutPreviewUrl} alt="About Config" className="w-full h-full object-cover object-top" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                                    <ImageIcon size={40} />
                                </div>
                            )}
                        </div>
                        <div className="flex-1 space-y-4 text-center">
                            <p className="font-lato text-sm text-muted-foreground leading-relaxed">
                                This picture will be shown in the About the Artist section.
                            </p>
                            <input
                                type="file"
                                ref={aboutRef}
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleFileChange(e, 'about')}
                            />
                            <button
                                onClick={() => aboutRef.current?.click()}
                                disabled={uploading.about}
                                className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-lato text-sm flex items-center justify-center gap-2 w-full"
                            >
                                {uploading.about && <Loader2 size={16} className="animate-spin" />}
                                {uploading.about ? "Uploading..." : "Change Image"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsManager;
