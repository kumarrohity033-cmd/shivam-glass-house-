import React, { useEffect, useState } from 'react';
import { supabaseHelpers } from '../../lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Save, Upload, Loader2 } from 'lucide-react';

const AdminServices: React.FC = () => {
    const [services, setServices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingService, setEditingService] = useState<any | null>(null);
    const [isAdding, setIsAdding] = useState(false);
    const [serviceImages, setServiceImages] = useState<any[]>([]);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        setLoading(true);
        try {
            const { data, error } = await supabaseHelpers.getServices();
            if (error) throw error;
            setServices(data || []);
        } catch (err: any) {
            console.error('Error fetching services:', err.message);
            alert('Error fetching services: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = async (service: any) => {
        setEditingService({ ...service });
        setIsAdding(false);
        try {
            const { data, error } = await supabaseHelpers.getServiceImages(service.id);
            if (error) throw error;
            setServiceImages(data || []);
        } catch (err: any) {
            console.error('Error fetching service images:', err.message);
        }
    };

    const handleAdd = () => {
        setEditingService({ name: '', description: '', image_url: '' });
        setIsAdding(true);
        setServiceImages([]);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this service?')) {
            const { error } = await supabaseHelpers.deleteService(id);
            if (error) alert('Error deleting service: ' + error.message);
            fetchServices();
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setUploading(true);
        try {
            if (isAdding) {
                const { error } = await supabaseHelpers.addService(editingService);
                if (error) throw error;
            } else {
                const { error } = await supabaseHelpers.updateService(editingService.id, editingService);
                if (error) throw error;
            }
            setEditingService(null);
            setIsAdding(false);
            fetchServices();
        } catch (err: any) {
            alert('Error saving service: ' + err.message);
        } finally {
            setUploading(false);
        }
    };

    const onFileDrop = async (e: React.DragEvent, type: 'main' | 'detail') => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (!file) return;
        await handleUpload(file, type);
    };

    const handleUpload = async (file: File, type: 'main' | 'detail') => {
        setUploading(true);
        try {
            const url = await supabaseHelpers.uploadImage(file);
            if (type === 'main') {
                setEditingService({ ...editingService, image_url: url });
            } else if (editingService?.id) {
                const { error } = await supabaseHelpers.addGalleryImage({
                    service_id: editingService.id,
                    image_url: url,
                    category: editingService.name,
                    caption: `${editingService.name} Detail`
                });
                if (error) throw error;
                const { data } = await supabaseHelpers.getServiceImages(editingService.id);
                setServiceImages(data || []);
            }
        } catch (err: any) {
            alert('Upload failed: ' + err.message + '\nMake sure the "gallery" bucket is created in Supabase Storage with public access.');
        } finally {
            setUploading(false);
        }
    };

    const handleDeleteImage = async (id: string) => {
        await supabaseHelpers.deleteGalleryImage(id);
        if (editingService?.id) {
            const { data } = await supabaseHelpers.getServiceImages(editingService.id);
            setServiceImages(data || []);
        }
    };

    if (loading && !editingService) {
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
                    <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Services Management</h1>
                    <p className="text-gray-500 text-sm">Update your service cards and descriptions.</p>
                </div>
                <button
                    onClick={handleAdd}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-500/20"
                >
                    <Plus size={20} />
                    Add New Service
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.length === 0 ? (
                    <div className="col-span-full py-20 bg-white/5 rounded-[2rem] border-2 border-dashed border-white/5 text-center">
                        <p className="text-gray-500 font-bold italic">No services listed. Click 'Add New Service' to get started.</p>
                    </div>
                ) : services.map((service) => (
                    <div key={service.id} className="glass-card overflow-hidden group border border-white/5">
                        <div className="h-48 relative overflow-hidden">
                            <img src={service.image_url} alt={service.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e38] to-transparent"></div>
                            <div className="absolute bottom-4 left-6">
                                <h3 className="text-xl font-bold text-white">{service.name}</h3>
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            <p className="text-gray-400 text-sm line-clamp-2">{service.description}</p>
                            <div className="flex gap-3 pt-2">
                                <button
                                    onClick={() => handleEdit(service)}
                                    className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg border border-white/10 transition-all text-sm font-medium"
                                >
                                    <Edit2 size={16} className="text-blue-400" />
                                    Edit Service
                                </button>
                                <button
                                    onClick={() => handleDelete(service.id)}
                                    className="w-12 flex items-center justify-center bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white py-2 rounded-lg border border-red-500/20 transition-all"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <AnimatePresence>
                {editingService && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-[#0f172a]/95 backdrop-blur-md flex justify-end"
                        onClick={() => !uploading && setEditingService(null)}
                    >
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="w-full max-w-2xl bg-[#1e1e38] h-full shadow-2xl p-8 overflow-y-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold text-white">
                                    {isAdding ? 'Add New Service' : 'Edit Service'}
                                </h2>
                                <button
                                    onClick={() => setEditingService(null)}
                                    className="p-2 hover:bg-white/10 rounded-full text-gray-400"
                                    disabled={uploading}
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleSave} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Service Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={editingService.name}
                                        onChange={(e) => setEditingService({ ...editingService, name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                                        placeholder="e.g. Aluminium Sliding Doors"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Description</label>
                                    <textarea
                                        required
                                        rows={4}
                                        value={editingService.description}
                                        onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                                        placeholder="Describe the service..."
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Main Preview Image</label>
                                    <div
                                        onDragOver={(e) => e.preventDefault()}
                                        onDrop={(e) => onFileDrop(e, 'main')}
                                        className="group relative h-40 w-full bg-white/5 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-blue-500/50 transition-all overflow-hidden"
                                    >
                                        {editingService.image_url ? (
                                            <>
                                                <img src={editingService.image_url} className="absolute inset-0 w-full h-full object-cover opacity-40" />
                                                <div className="relative z-10 flex flex-col items-center gap-2">
                                                    <Upload size={24} className="text-blue-400" />
                                                    <span className="text-xs text-white font-bold">Drop to change image</span>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="flex flex-col items-center gap-2 text-gray-500">
                                                <Upload size={32} />
                                                <span className="text-sm font-bold">Drag & Drop Main Image</span>
                                                <span className="text-[10px] uppercase tracking-widest">or click to upload</span>
                                            </div>
                                        )}
                                        <input
                                            type="file"
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                            onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0], 'main')}
                                        />
                                        {uploading && (
                                            <div className="absolute inset-0 bg-[#1e1e38]/80 flex items-center justify-center z-20">
                                                <Loader2 className="animate-spin text-blue-500" />
                                            </div>
                                        )}
                                    </div>
                                    <input
                                        type="text"
                                        value={editingService.image_url}
                                        onChange={(e) => setEditingService({ ...editingService, image_url: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-gray-400 focus:outline-none mt-2"
                                        placeholder="Or paste URL here..."
                                    />
                                </div>

                                {!isAdding && (
                                    <div className="pt-4">
                                        <div className="flex justify-between items-center mb-4">
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Detail Gallery Images (Min 3-4)</label>
                                        </div>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                            {serviceImages.map((img) => (
                                                <div key={img.id} className="aspect-square rounded-xl overflow-hidden relative group border border-white/5">
                                                    <img src={img.image_url} className="w-full h-full object-cover" alt="Detail" />
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDeleteImage(img.id)}
                                                        className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all shadow-lg"
                                                    >
                                                        <Trash2 size={12} />
                                                    </button>
                                                </div>
                                            ))}
                                            <div className="relative aspect-square rounded-xl bg-white/5 border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-1 hover:border-blue-500/50 transition-all cursor-pointer">
                                                <Plus size={24} className="text-gray-500" />
                                                <span className="text-[10px] text-gray-500 font-bold uppercase">Add Photo</span>
                                                <input
                                                    type="file"
                                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                                    onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0], 'detail')}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="pt-8">
                                    <button
                                        type="submit"
                                        disabled={uploading}
                                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-500/20"
                                    >
                                        {uploading ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                                        {isAdding ? 'Create Service' : 'Save All Changes'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminServices;
