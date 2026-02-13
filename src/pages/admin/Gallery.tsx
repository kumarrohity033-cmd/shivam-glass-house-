import React, { useEffect, useState } from 'react';
import { supabaseHelpers } from '../../lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, X, Image as ImageIcon, Upload, Loader2 } from 'lucide-react';

const CATEGORIES = [
    'Aluminium Sliding Doors',
    'Windows',
    'Office Glass Partitions',
    'Mirror Fitting Work',
];

const AdminGallery: React.FC = () => {
    const [images, setImages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [newImage, setNewImage] = useState({ image_url: '', caption: '', category: CATEGORIES[0] });

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = async () => {
        setLoading(true);
        try {
            const { data, error } = await supabaseHelpers.getGalleryImages();
            if (error) throw error;
            setImages(data || []);
        } catch (err: any) {
            console.error('Error fetching gallery:', err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        setUploading(true);
        try {
            const { error } = await supabaseHelpers.addGalleryImage(newImage);
            if (error) throw error;
            setIsAdding(false);
            setNewImage({ image_url: '', caption: '', category: CATEGORIES[0] });
            fetchImages();
        } catch (err: any) {
            alert('Error adding image: ' + err.message);
        } finally {
            setUploading(false);
        }
    };

    const handleUpload = async (file: File) => {
        setUploading(true);
        try {
            const url = await supabaseHelpers.uploadImage(file);
            setNewImage({ ...newImage, image_url: url });
        } catch (err: any) {
            alert('Upload failed: ' + err.message + '\nMake sure the "gallery" bucket is created in Supabase Storage with public access.');
        } finally {
            setUploading(false);
        }
    };

    const onFileDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) handleUpload(file);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this image?')) {
            const { error } = await supabaseHelpers.deleteGalleryImage(id);
            if (error) alert('Error deleting: ' + error.message);
            fetchImages();
        }
    };

    if (loading && images.length === 0) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Gallery Management</h1>
                    <p className="text-gray-500 text-sm">Upload and manage your project portfolio images.</p>
                </div>
                <button
                    onClick={() => setIsAdding(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-500/20"
                >
                    <Plus size={20} />
                    Upload Image
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {images.length === 0 ? (
                    <div className="col-span-full py-20 bg-white/5 rounded-[2rem] border-2 border-dashed border-white/5 text-center">
                        <p className="text-gray-500 font-bold italic">Gallery is empty. Start uploading project photos!</p>
                    </div>
                ) : images.map((img) => (
                    <div key={img.id} className="glass-card group relative aspect-square rounded-[2rem] overflow-hidden border border-white/5">
                        <img src={img.image_url} alt={img.caption} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all p-4 flex flex-col justify-end gap-2">
                            <p className="text-white text-xs font-bold truncate">{img.caption || 'No Caption'}</p>
                            <span className="text-blue-400 text-[10px] uppercase font-black tracking-widest">{img.category}</span>
                            <button
                                onClick={() => handleDelete(img.id)}
                                className="mt-2 w-full bg-red-500 text-white py-1.5 rounded-lg text-xs font-bold hover:bg-red-600 transition-all flex items-center justify-center gap-2"
                            >
                                <Trash2 size={12} />
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <AnimatePresence>
                {isAdding && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-[#0f172a]/95 backdrop-blur-md flex items-center justify-center p-6"
                        onClick={() => !uploading && setIsAdding(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-[#1e1e38] w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl border border-white/5"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-white">Upload Project Image</h2>
                                <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-white/5 rounded-full text-gray-500">
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleAdd} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Image File</label>
                                    <div
                                        onDragOver={(e) => e.preventDefault()}
                                        onDrop={onFileDrop}
                                        className="group relative h-40 w-full bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-blue-500/50 transition-all overflow-hidden"
                                    >
                                        {newImage.image_url ? (
                                            <>
                                                <img src={newImage.image_url} className="absolute inset-0 w-full h-full object-cover opacity-40" />
                                                <div className="relative z-10 flex flex-col items-center gap-2">
                                                    <Upload size={24} className="text-blue-400" />
                                                    <span className="text-xs text-white font-bold">Drop to change image</span>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="flex flex-col items-center gap-2 text-gray-500">
                                                <Upload size={32} />
                                                <span className="text-sm font-bold">Drag & Drop Image</span>
                                                <span className="text-[10px] uppercase tracking-widest">or click to upload</span>
                                            </div>
                                        )}
                                        <input
                                            type="file"
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                            onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])}
                                        />
                                        {uploading && (
                                            <div className="absolute inset-0 bg-[#1e1e38]/80 flex items-center justify-center z-20">
                                                <Loader2 className="animate-spin text-blue-500" />
                                            </div>
                                        )}
                                    </div>
                                    <input
                                        type="text"
                                        value={newImage.image_url}
                                        onChange={(e) => setNewImage({ ...newImage, image_url: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-gray-400 focus:outline-none mt-2"
                                        placeholder="Or paste URL here..."
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Caption / Title</label>
                                    <input
                                        type="text"
                                        value={newImage.caption}
                                        onChange={(e) => setNewImage({ ...newImage, caption: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all border border-white/10"
                                        placeholder="e.g. Modern Office Sliding Door"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Category</label>
                                    <select
                                        value={newImage.category}
                                        onChange={(e) => setNewImage({ ...newImage, category: e.target.value })}
                                        className="w-full bg-[#1a1a2e] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                                    >
                                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    disabled={uploading || !newImage.image_url}
                                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-4 rounded-xl font-bold shadow-xl shadow-blue-500/20 mt-4 transition-all flex items-center justify-center gap-2"
                                >
                                    {uploading ? <Loader2 className="animate-spin" /> : <ImageIcon size={20} />}
                                    Publish to Gallery
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminGallery;
