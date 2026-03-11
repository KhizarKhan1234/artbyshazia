import { useState, useEffect, useRef } from "react";
import { Upload, Loader2, X, Pencil, Trash2, Eye, EyeOff, Plus, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import API from "@/api/axios";

const CATEGORIES = ["Nature Studies", "Landscapes", "Wildlife", "Experimental", "Portraits", "Abstract"];

const GalleryManager = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const fileRef = useRef(null);
  const { toast } = useToast();

  const emptyForm = { title: "", description: "", category: "Nature Studies" };
  const [form, setForm] = useState(emptyForm);
  const [previewFile, setPreviewFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const fetchImages = async () => {
    setLoading(true);
    try {
      const { data } = await API.get("/gallery");
      setImages(data || []);
    } catch (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
    setLoading(false);
  };

  useEffect(() => { fetchImages(); }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("category", form.category);
    if (previewFile) {
      formData.append("image", previewFile);
    }

    try {
      if (editingId) {
        await API.put(`/gallery/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        toast({ title: "✓ Updated successfully" });
      } else {
        if (!previewFile) {
          toast({ title: "Please select an image", variant: "destructive" });
          setUploading(false);
          return;
        }
        await API.post("/gallery", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        toast({ title: "✓ Artwork added to gallery" });
      }
      resetForm();
      fetchImages();
    } catch (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }

    setUploading(false);
  };

  const resetForm = () => {
    setForm(emptyForm);
    setPreviewFile(null);
    setPreviewUrl("");
    setEditingId(null);
    setShowForm(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  const startEdit = (img) => {
    setForm({ title: img.title, description: img.description || "", category: img.category });
    setPreviewUrl(img.image_url);
    setPreviewFile(null);
    setEditingId(img.id || img._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const togglePublish = async (img) => {
    try {
      const id = img.id || img._id;
      await API.put(`/gallery/${id}`, { is_published: !img.is_published });
      fetchImages();
      toast({ title: img.is_published ? "Hidden" : "Published" });
    } catch (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  const deleteImage = async (img) => {
    try {
      const id = img.id || img._id;
      await API.delete(`/gallery/${id}`);
      toast({ title: "Deleted successfully" });
      setDeleteConfirm(null);
      fetchImages();
    } catch (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl">Gallery Artworks</h2>
          <p className="font-lato text-sm text-muted-foreground mt-0.5">{images.length} artwork{images.length !== 1 ? "s" : ""} in collection</p>
        </div>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-xl font-lato text-sm tracking-wide hover:bg-primary/90 transition-all">
          <Plus size={16} /> Add Artwork
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-serif text-lg">{editingId ? "Edit Artwork" : "Add New Artwork"}</h3>
            <button onClick={resetForm} className="text-muted-foreground hover:text-foreground transition-colors"><X size={18} /></button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="font-lato text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Artwork Image</label>
                <div className="border-2 border-dashed border-border rounded-xl p-4 text-center cursor-pointer hover:border-primary/50 transition-colors" onClick={() => fileRef.current?.click()}>
                  {previewUrl ? <img src={previewUrl} alt="Preview" className="max-h-48 mx-auto rounded-lg object-contain" /> : <div className="py-6"><ImageIcon size={32} className="mx-auto text-muted-foreground mb-2" /><p className="font-lato text-sm text-muted-foreground">Click to upload</p></div>}
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </div>
              </div>

              <div>
                <label className="font-lato text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Title *</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background" />
              </div>

              <div>
                <label className="font-lato text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background">
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={resetForm} className="px-6 py-2.5 rounded-xl font-lato text-sm">Cancel</button>
              <button type="submit" disabled={uploading} className="bg-primary text-primary-foreground px-8 py-2.5 rounded-xl font-lato text-sm flex items-center gap-2">
                {uploading && <Loader2 size={16} className="animate-spin" />}
                {editingId ? "Update" : "Add Artwork"}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" /></div> : (
        <div className="grid md:grid-cols-3 gap-4">
          {images.map((img) => (
            <div key={img.id} className="bg-card border border-border rounded-2xl overflow-hidden group relative shadow-soft">
              <img src={img.image_url} alt="" className="w-full aspect-square object-cover" />
              <div className="p-3">
                <h4 className="font-serif text-sm truncate">{img.title}</h4>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{img.category}</span>
                  <div className="flex gap-1">
                    <button onClick={() => startEdit(img)} className="p-1.5 rounded-md hover:bg-muted"><Pencil size={12} /></button>
                    <button onClick={() => togglePublish(img)} className="p-1.5 rounded-md hover:bg-muted">{img.is_published ? <Eye size={12} /> : <EyeOff size={12} />}</button>
                    <button onClick={() => setDeleteConfirm(img.id)} className="p-1.5 rounded-md hover:bg-muted text-destructive"><Trash2 size={12} /></button>
                  </div>
                </div>
              </div>
              {deleteConfirm === img.id && (
                <div className="absolute inset-0 bg-background/90 flex flex-col items-center justify-center p-4 z-10">
                  <p className="text-xs mb-3">Delete artwork?</p>
                  <div className="flex gap-2">
                    <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1 bg-muted rounded text-[10px]">No</button>
                    <button onClick={() => deleteImage(img)} className="px-3 py-1 bg-destructive text-white rounded text-[10px]">Yes</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GalleryManager;
