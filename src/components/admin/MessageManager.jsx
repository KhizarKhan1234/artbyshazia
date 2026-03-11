import { useState, useEffect } from "react";
import { Mail, Trash2, CheckCircle, Clock, Loader2, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import API from "@/api/axios";

const MessageManager = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchMessages = async () => {
        setLoading(true);
        try {
            const { data } = await API.get("/messages");
            setMessages(data || []);
        } catch (error) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    const markAsRead = async (id) => {
        try {
            await API.patch(`/messages/${id}/read`);
            setMessages(messages.map(m => (m._id === id ? { ...m, read: true } : m)));
            toast({ title: "Message marked as read" });
        } catch (error) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    const deleteMessage = async (id) => {
        try {
            await API.delete(`/messages/${id}`);
            setMessages(messages.filter(m => m._id !== id));
            toast({ title: "Message deleted" });
        } catch (error) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="font-serif text-2xl">Messages</h2>
                    <p className="font-lato text-sm text-muted-foreground mt-0.5">
                        {messages.length} message{messages.length !== 1 ? "s" : ""} received
                    </p>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="animate-spin text-primary" />
                </div>
            ) : messages.length === 0 ? (
                <div className="bg-card border border-border rounded-2xl p-12 text-center">
                    <MessageSquare size={48} className="mx-auto text-muted-foreground mb-4 opacity-20" />
                    <p className="font-serif text-lg text-muted-foreground">No messages yet</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {messages.map((msg) => (
                        <div
                            key={msg._id}
                            className={`bg-card border border-border rounded-2xl p-6 shadow-soft transition-all ${!msg.read ? "border-l-4 border-l-primary" : ""
                                }`}
                        >
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-serif text-lg">{msg.name}</h4>
                                        {!msg.read && (
                                            <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">
                                                New
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Mail size={14} />
                                        <a href={`mailto:${msg.email}`} className="font-lato text-sm hover:text-primary transition-colors">
                                            {msg.email}
                                        </a>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Clock size={14} />
                                        <p className="font-lato text-xs">
                                            {new Date(msg.createdAt).toLocaleDateString()} at {new Date(msg.createdAt).toLocaleTimeString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    {!msg.read && (
                                        <button
                                            onClick={() => markAsRead(msg._id)}
                                            className="p-2 rounded-xl hover:bg-muted text-primary transition-colors"
                                            title="Mark as read"
                                        >
                                            <CheckCircle size={18} />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => deleteMessage(msg._id)}
                                        className="p-2 rounded-xl hover:bg-muted text-destructive transition-colors"
                                        title="Delete message"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="mt-4 p-4 bg-muted/30 rounded-xl">
                                <p className="font-garamond text-lg italic whitespace-pre-wrap text-foreground/80">
                                    "{msg.message}"
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MessageManager;
