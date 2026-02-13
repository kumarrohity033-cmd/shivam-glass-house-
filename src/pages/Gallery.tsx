import { useEffect, useState } from 'react';
import { supabaseHelpers } from '../lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
    'All',
    'Aluminium Sliding Doors',
    'Windows',
    'Office Glass Partitions',
    'Mirror Fitting Work',
];

const Gallery = () => {
    const [images, setImages] = useState<any[]>([]);
    const [filteredImages, setFilteredImages] = useState<any[]>([]);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [loading, setLoading] = useState(true);
    const [lightboxImage, setLightboxImage] = useState<any | null>(null);

    useEffect(() => {
        const fetchImages = async () => {
            setLoading(true);
            const { data, error } = await supabaseHelpers.getGalleryImages();
            if (!error && data) {
                setImages(data);
                setFilteredImages(data);
            }
            setLoading(false);
        };
        fetchImages();
    }, []);

    useEffect(() => {
        if (selectedCategory === 'All') {
            setFilteredImages(images);
        } else {
            setFilteredImages(images.filter((img) => img.category === selectedCategory));
        }
    }, [selectedCategory, images]);

    return (
        <main className="flex-1 flex flex-col items-center py-16 md:py-24 px-4 md:px-10 bg-white">
            <div className="w-full max-w-[1280px] flex flex-col gap-12 md:gap-20">
                {/* Page Header */}
                <div className="flex flex-col items-center text-center gap-6 max-w-4xl mx-auto">
                    <span className="text-primary text-xs font-black uppercase tracking-[0.4em]">Portfolio</span>
                    <h1 className="text-5xl md:text-7xl font-black text-[#111318] tracking-tight leading-tight">
                        Recent Masterpieces
                    </h1>
                    <p className="text-gray-500 text-lg md:text-xl font-medium leading-relaxed max-w-2xl">
                        A showcase of our precision work in modern architecture across Bihar. Every project is a testament to our quality.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-4">
                    {CATEGORIES.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-8 py-3 rounded-2xl text-sm font-black transition-all active:scale-95 ${selectedCategory === category
                                    ? 'bg-[#111318] text-white shadow-2xl'
                                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-[#111318]'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Mosaic Grid */}
                {loading ? (
                    <div className="text-center py-20 flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Loading Showcase</p>
                    </div>
                ) : (
                    <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 pb-20">
                        <AnimatePresence mode='popLayout'>
                            {filteredImages.length > 0 ? (
                                filteredImages.map((image, i) => (
                                    <motion.div
                                        layout
                                        key={image.id || i}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.4 }}
                                        onClick={() => setLightboxImage(image)}
                                        className="group relative break-inside-avoid rounded-[2.5rem] overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100"
                                    >
                                        <img
                                            alt={image.caption || 'Project Showcase'}
                                            className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                                            src={image.image_url}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                                            <span className="text-blue-300 text-xs font-black uppercase tracking-[0.2em] mb-2">
                                                {image.category || 'Craftsmanship'}
                                            </span>
                                            <h3 className="text-white text-xl font-black tracking-tight">{image.caption || 'Shivam Glass House'}</h3>
                                            <div className="mt-4 flex items-center justify-center size-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white self-end">
                                                <span className="material-symbols-outlined font-bold">zoom_in</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="col-span-full py-20 text-center bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-100">
                                    <span className="material-symbols-outlined text-6xl text-gray-200 mb-4 block">image_search</span>
                                    <p className="text-gray-400 font-bold text-lg italic">No masterpieces found in this category yet.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                )}

                {/* CTA Section */}
                <section className="mt-10 overflow-hidden rounded-[3.5rem] bg-primary relative p-12 md:p-24 text-center">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:30px_30px]"></div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="relative z-10 flex flex-col items-center gap-8 max-w-2xl mx-auto"
                    >
                        <h2 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
                            Ready for Your Own <br /> Showcase Project?
                        </h2>
                        <p className="text-white/80 text-lg md:text-xl font-medium">
                            Join 500+ satisfied clients across Bihar. We bring your vision to life with precision and style.
                        </p>
                        <a
                            href="tel:+918779253734"
                            className="bg-white text-primary hover:bg-gray-100 transition-all font-black text-xl px-12 py-5 rounded-2xl shadow-2xl active:scale-95"
                        >
                            Start Your Project
                        </a>
                    </motion.div>
                </section>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111318]/95 backdrop-blur-md p-6"
                        onClick={() => setLightboxImage(null)}
                    >
                        <motion.button
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-10 right-10 text-white hover:text-primary transition-all p-2 bg-white/10 rounded-full border border-white/20"
                        >
                            <span className="material-symbols-outlined text-4xl">close</span>
                        </motion.button>

                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="max-w-7xl w-full flex flex-col items-center"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/10">
                                <img
                                    src={lightboxImage.image_url}
                                    className="max-h-[70vh] w-auto block object-contain"
                                    alt={lightboxImage.caption}
                                />
                            </div>
                            <div className="mt-10 text-center">
                                <span className="text-primary text-xs font-black uppercase tracking-[0.5em] mb-2 block">{lightboxImage.category}</span>
                                <h3 className="text-white text-3xl font-black tracking-tight">{lightboxImage.caption}</h3>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
};

export default Gallery;
