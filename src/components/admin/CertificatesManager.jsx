import { useState, useEffect, useRef } from "react";
import { Upload, Loader2, X, Trash2, Plus, Award as AwardIcon, Edit, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import API from "@/api/axios";

const CertificatesManager = () => {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const fileRef = useRef(null);
  const { toast } = useToast();

  const emptyForm = { title: "", certificate_type: "", issuer: "", year: "", isHidden: false };
  const [form, setForm] = useState(emptyForm);
  const [previewFile, setPreviewFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchCerts = async () => {
    setLoading(true);
    try {
      const { data } = await API.get("/certificates");
      setCerts(data || []);
    } catch (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
    setLoading(false);
  };

  useEffect(() => { fetchCerts(); }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!previewFile && !editingId) {
      toast({ title: "Please select an image", variant: "destructive" });
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("type", form.certificate_type);
    formData.append("issuer", form.issuer);
    formData.append("year", form.year);
    formData.append("isHidden", form.isHidden);
    if (previewFile) {
      formData.append("image", previewFile);
    }

    try {
      if (editingId) {
        await API.put(`/certificates/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        toast({ title: "✓ Updated successfully!" });
      } else {
        await API.post("/certificates", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        toast({ title: "✓ Uploaded successfully!" });
      }
      resetForm();
      fetchCerts();
    } catch (err) {
      toast({ title: "Error", description: err.response?.data?.error || "Operation failed", variant: "destructive" });
    }
    setUploading(false);
  };

  const handleEdit = (cert) => {
    setForm({
      title: cert.title || "",
      certificate_type: cert.type || "",
      issuer: cert.issuer || "",
      year: cert.year || "",
      isHidden: cert.isHidden || false
    });
    setEditingId(cert._id || cert.id);
    setPreviewUrl(cert.image_url);
    setShowForm(true);
  };

  const toggleHide = async (cert) => {
    try {
      const id = cert._id || cert.id;
      await API.patch(`/certificates/${id}/toggle-hide`);
      toast({ title: cert.isHidden ? "✓ Certificate is now visible" : "✓ Certificate is hidden from public" });
      fetchCerts();
    } catch (err) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setPreviewFile(null);
    setPreviewUrl("");
    setShowForm(false);
    setEditingId(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const deleteCert = async (cert) => {
    try {
      const id = cert._id || cert.id;
      await API.delete(`/certificates/${id}`);
      toast({ title: "Deleted successfully" });
      setDeleteConfirm(null);
      fetchCerts();
    } catch (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl">Certificates & Awards</h2>
          <p className="font-lato text-sm text-muted-foreground mt-0.5">{certs.length} certificates in collection</p>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-xl font-lato text-sm tracking-wide hover:bg-primary/90 transition-all">
          <Plus size={16} /> Add Certificate
        </button>
      </div>

      {showForm && (
        <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-serif text-lg">{editingId ? "Edit Certificate" : "Add New Certificate"}</h3>
            <button onClick={resetForm} className="text-muted-foreground hover:text-foreground transition-colors"><X size={18} /></button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="font-lato text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Certificate Image</label>
                <div className="border-2 border-dashed border-border rounded-xl p-4 text-center cursor-pointer hover:border-primary/50 transition-colors" onClick={() => fileRef.current?.click()}>
                  {previewUrl ? <img src={previewUrl} alt="Preview" className="max-h-48 mx-auto rounded-lg object-contain" /> : <div className="py-6"><AwardIcon size={32} className="mx-auto text-muted-foreground mb-2" /><p className="font-lato text-sm text-muted-foreground">Click to upload</p></div>}
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </div>
              </div>

              <div>
                <label className="font-lato text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Title *</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background" />
              </div>

              <div>
                <label className="font-lato text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Type</label>
                <input value={form.certificate_type} onChange={(e) => setForm({ ...form, certificate_type: e.target.value })} placeholder="e.g. Achievement, Participation" className="w-full px-4 py-2.5 rounded-xl border border-border bg-background" />
              </div>

              <div>
                <label className="font-lato text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Issuer</label>
                <input value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background" />
              </div>

              <div>
                <label className="font-lato text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Year</label>
                <input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background" />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={resetForm} className="px-6 py-2.5 rounded-xl font-lato text-sm">Cancel</button>
              <button type="submit" disabled={uploading} className="bg-primary text-primary-foreground px-8 py-2.5 rounded-xl font-lato text-sm flex items-center gap-2">
                {uploading && <Loader2 size={16} className="animate-spin" />}
                {editingId ? "Update" : "Upload"} Certificate
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" /></div> : (
        <div className="grid md:grid-cols-3 gap-4">
          {certs.map((cert) => (
            <div key={cert._id || cert.id} className={`bg-card border border-border rounded-2xl overflow-hidden group relative shadow-soft ${cert.isHidden ? 'opacity-60 grayscale-[0.3]' : ''}`}>
              <img src={cert.image_url} alt="" className="w-full aspect-[4/3] object-cover" />
              {cert.isHidden && (
                <div className="absolute top-2 right-2 bg-background/90 text-foreground px-2 py-1 rounded text-[10px] font-bold tracking-widest uppercase flex items-center gap-1 shadow-sm">
                  <EyeOff size={10} /> Hidden
                </div>
              )}
              <div className="p-3">
                <h4 className="font-serif text-sm truncate">{cert.title}</h4>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{cert.type || cert.year}</span>
                  <div className="flex gap-1">
                    <button onClick={() => toggleHide(cert)} className="p-1.5 rounded-md hover:bg-muted text-muted-foreground" title={cert.isHidden ? "Show" : "Hide"}>
                      {cert.isHidden ? <Eye size={12} /> : <EyeOff size={12} />}
                    </button>
                    <button onClick={() => handleEdit(cert)} className="p-1.5 rounded-md hover:bg-muted text-muted-foreground" title="Edit"><Edit size={12} /></button>
                    <button onClick={() => setDeleteConfirm(cert._id || cert.id)} className="p-1.5 rounded-md hover:bg-muted text-destructive" title="Delete"><Trash2 size={12} /></button>
                  </div>
                </div>
              </div>
              {deleteConfirm === (cert._id || cert.id) && (
                <div className="absolute inset-0 bg-background/90 flex flex-col items-center justify-center p-4 z-10">
                  <p className="text-xs mb-3">Delete certificate?</p>
                  <div className="flex gap-2">
                    <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1 bg-muted rounded text-[10px]">No</button>
                    <button onClick={() => deleteCert(cert)} className="px-3 py-1 bg-destructive text-white rounded text-[10px]">Yes</button>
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

export default CertificatesManager;
