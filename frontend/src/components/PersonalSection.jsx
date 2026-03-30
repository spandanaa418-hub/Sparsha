import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Images, VideoCamera, Upload, Trash, X } from "@phosphor-icons/react";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const categories = ["family", "friends", "memories"];

export default function PersonalSection() {
  const [gallery, setGallery] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [uploading, setUploading] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  const fetchGallery = useCallback(async () => {
    try {
      const params = activeCategory !== "all" ? { category: activeCategory } : {};
      const res = await axios.get(`${API}/gallery`, { params });
      setGallery(res.data);
    } catch (e) {
      console.error("Failed to fetch gallery:", e);
    }
  }, [activeCategory]);

  useEffect(() => {
    fetchGallery();
  }, [fetchGallery]);

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("category", activeCategory === "all" ? "memories" : activeCategory);
        formData.append("caption", file.name.split(".")[0]);
        await axios.post(`${API}/upload`, formData);
      }
      fetchGallery();
    } catch (e) {
      console.error("Upload failed:", e);
    }
    setUploading(false);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/gallery/${id}`);
      fetchGallery();
      if (lightbox) setLightbox(null);
    } catch (e) {
      console.error("Delete failed:", e);
    }
  };

  const openLightbox = (item, idx) => {
    setLightbox(item);
    setLightboxIdx(idx);
  };

  const navigateLightbox = (dir) => {
    const filtered = activeCategory === "all" ? gallery : gallery.filter(g => g.category === activeCategory);
    const newIdx = (lightboxIdx + dir + filtered.length) % filtered.length;
    setLightboxIdx(newIdx);
    setLightbox(filtered[newIdx]);
  };

  const filteredGallery = activeCategory === "all" ? gallery : gallery.filter(g => g.category === activeCategory);
  const imageItems = filteredGallery.filter(g => g.content_type?.startsWith("image/"));
  const videoItems = filteredGallery.filter(g => g.content_type?.startsWith("video/"));

  return (
    <section id="personal" data-testid="personal-section" className="py-24 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs tracking-[0.2em] uppercase font-mono text-primary mb-3">Life</p>
          <h2 className="text-3xl md:text-4xl tracking-tight font-bold text-foreground">Personal Moments</h2>
          <p className="text-base text-muted-foreground mt-3 max-w-xl">
            Family, friends, and cherished memories captured in photos and videos.
          </p>
        </motion.div>

        {/* Controls */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <div className="flex gap-2">
            {["all", ...categories].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-white border-primary"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <label className="ml-auto inline-flex items-center gap-2 px-4 py-2 bg-primary text-white text-xs font-mono uppercase tracking-wider cursor-pointer hover:bg-primary/90 transition-colors">
            <Upload size={14} weight="bold" />
            {uploading ? "Uploading..." : "Upload"}
            <input
              data-testid="gallery-upload"
              type="file"
              multiple
              accept="image/*,video/*"
              onChange={handleUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>

        {/* Image Gallery */}
        {imageItems.length > 0 && (
          <div className="mt-10">
            <div className="flex items-center gap-2 mb-6">
              <Images size={20} className="text-primary" />
              <h3 data-testid="moments-carousel" className="text-lg font-semibold text-foreground">Photos</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {imageItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="group relative aspect-square overflow-hidden border border-border cursor-pointer"
                  onClick={() => openLightbox(item, idx)}
                >
                  <img
                    src={`${API}/files/${item.storage_path || ''}`}
                    alt={item.caption || item.original_filename}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-end">
                    <div className="p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 w-full">
                      <p className="text-white text-xs font-mono truncate">{item.caption || item.original_filename}</p>
                      <p className="text-white/60 text-xs capitalize">{item.category}</p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                    className="absolute top-2 right-2 p-1.5 bg-red-500/80 text-white rounded-none opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash size={14} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Video Gallery */}
        {videoItems.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-2 mb-6">
              <VideoCamera size={20} className="text-primary" />
              <h3 data-testid="video-player" className="text-lg font-semibold text-foreground">Videos</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {videoItems.map((item) => (
                <div key={item.id} className="relative border border-border group">
                  <video
                    controls
                    className="w-full aspect-video bg-black"
                    preload="metadata"
                  >
                    <source src={`${API}/files/${item.storage_path || ''}`} type={item.content_type} />
                  </video>
                  <div className="p-3 flex justify-between items-center">
                    <p className="text-xs font-mono text-muted-foreground truncate">{item.caption || item.original_filename}</p>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1 text-red-500 hover:text-red-400 transition-colors"
                    >
                      <Trash size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {gallery.length === 0 && (
          <div className="mt-16 text-center py-20 border border-dashed border-border">
            <Images size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground text-sm">No photos or videos yet. Upload your first memory!</p>
          </div>
        )}

        {/* Lightbox */}
        {lightbox && (
          <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
            <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full">
              <X size={24} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }} className="absolute left-4 text-white p-3 hover:bg-white/10 rounded-full text-2xl">&lt;</button>
            <button onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }} className="absolute right-4 text-white p-3 hover:bg-white/10 rounded-full text-2xl">&gt;</button>
            <img
              src={`${API}/files/${lightbox.storage_path || ''}`}
              alt={lightbox.caption}
              className="max-h-[85vh] max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-6 text-center">
              <p className="text-white text-sm font-mono">{lightbox.caption || lightbox.original_filename}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
