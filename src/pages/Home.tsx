import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { supabaseHelpers } from '../lib/supabase';

const Home = () => {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            const { data } = await supabaseHelpers.getProfile();
            setProfile(data);
            setLoading(false);
        };
        fetchProfile();
    }, []);

    const highlights = [
        { title: 'Custom Design', desc: 'Tailored solutions to fit your specific space and style requirements.', icon: 'design_services' },
        { title: 'Strong & Durable', desc: 'High-grade aluminium and toughened glass built to withstand time.', icon: 'shield' },
        { title: 'Residential & Commercial', desc: 'Serving both modern homes and professional office spaces.', icon: 'apartment' },
        { title: 'Affordable Pricing', desc: 'Competitive market rates without compromising on quality.', icon: 'currency_rupee' },
    ];

    const services = [
        { name: 'Aluminium Doors', desc: 'Premium sliding and hinged doors for a modern look.', image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&h=600&fit=crop' },
        { name: 'Glass Partition', desc: 'Professional office and home partitions for privacy and style.', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop' },
        { name: 'Custom Mirrors', desc: 'High-quality mirrors with precision cutting and fitting.', image: 'https://images.unsplash.com/photo-1558603668-6570496b66f8?w=800&h=600&fit=crop' },
    ];

    return (
        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 md:px-10 py-6 md:py-10 flex flex-col gap-10 md:gap-16">
            {/* Hero Section */}
            <section>
                <div className="relative overflow-hidden rounded-[2rem] bg-gray-900 text-white shadow-2xl">
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                        <img
                            alt="Modern aluminium sliding doors"
                            className="h-full w-full object-cover opacity-60 scale-105"
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&h=800&fit=crop"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent"></div>
                    </div>

                    <div className="relative z-10 flex min-h-[550px] md:min-h-[600px] flex-col justify-center px-6 py-12 md:px-16 lg:px-20 max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex flex-col gap-6"
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-blue-200 text-xs font-black uppercase tracking-[0.2em] w-fit backdrop-blur-md">
                                Serving Khagaria & Beyond
                            </span>
                            <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight drop-shadow-2xl">
                                {profile?.tagline || 'Premium Aluminium & Glass Solutions'}
                            </h1>
                            <p className="text-gray-200 text-lg md:text-xl font-medium leading-relaxed max-w-2xl opacity-90">
                                {profile?.about_text || 'Transform your home or office with durable, stylish, and custom-made designs. Expert craftsmanship you can trust for years.'}
                            </p>

                            <div className="flex flex-wrap gap-4 mt-4">
                                <a
                                    href={`https://wa.me/${(profile?.whatsapp_number || "8779253734").replace(/\D/g, '')}`}
                                    target="_blank"
                                    className="flex items-center justify-center gap-3 rounded-2xl h-14 px-8 bg-[#25D366] hover:bg-[#128C7E] text-white text-base font-black transition-all shadow-xl shadow-green-500/20 active:scale-95"
                                >
                                    <span className="material-symbols-outlined font-bold">chat</span>
                                    <span>WhatsApp Quote</span>
                                </a>
                                <a
                                    href={`tel:${profile?.phone || "+918779253734"}`}
                                    className="flex items-center justify-center gap-3 rounded-2xl h-14 px-8 bg-white hover:bg-gray-100 text-[#111318] text-base font-black transition-all shadow-xl active:scale-95"
                                >
                                    <span className="material-symbols-outlined font-bold">call</span>
                                    <span>Call Now</span>
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Highlights */}
            <section className="py-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {highlights.map((h, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group flex flex-col gap-5 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all hover:border-primary/20"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                                <span className="material-symbols-outlined text-3xl font-bold">{h.icon}</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <h3 className="text-[#111318] text-xl font-black leading-tight tracking-tight">{h.title}</h3>
                                <p className="text-gray-500 text-sm font-medium leading-relaxed opacity-80">
                                    {h.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Services Preview */}
            <section className="flex flex-col gap-10 py-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="max-w-3xl">
                        <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-3 block">Expertise</span>
                        <h2 className="text-[#111318] text-4xl md:text-5xl font-black leading-tight tracking-tight">
                            Our Craftsmanship
                        </h2>
                        <p className="text-gray-500 text-lg font-medium mt-4 leading-relaxed">
                            Explore our range of glass and aluminium fabrication services designed for both durability and modern aesthetics.
                        </p>
                    </div>
                    <Link to="/services" className="group text-primary font-black flex items-center gap-2 hover:gap-3 transition-all">
                        Explore Our Solutions <span className="material-symbols-outlined font-bold">arrow_forward</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((s, i) => (
                        <Link
                            key={i}
                            to="/services"
                            className="group flex flex-col rounded-[2.5rem] overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500"
                        >
                            <div className="h-64 w-full relative overflow-hidden">
                                <img
                                    alt={s.name}
                                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    src={s.image}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                                <div className="absolute top-6 right-6">
                                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                                        <span className="material-symbols-outlined text-sm font-bold">open_in_new</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-8 flex flex-col gap-3">
                                <h3 className="text-[#111318] text-2xl font-black tracking-tight">{s.name}</h3>
                                <p className="text-gray-500 text-base font-medium leading-relaxed opacity-80">
                                    {s.desc}
                                </p>
                                <div className="mt-4 flex items-center gap-2 text-primary font-bold text-sm">
                                    Full Project Details <span className="w-5 h-[2px] bg-primary/30 group-hover:w-10 transition-all duration-300"></span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Workshop/Location Preview */}
            <section className="py-10">
                <div className="relative overflow-hidden rounded-[3rem] bg-primary p-1 md:p-2 shadow-2xl shadow-blue-500/20">
                    <div className="bg-white rounded-[2.8rem] flex flex-col lg:flex-row overflow-hidden">
                        <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center gap-8">
                            <div>
                                <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-4 block">Visit Us</span>
                                <h2 className="text-[#111318] text-4xl md:text-5xl font-black leading-tight tracking-tight">
                                    Located in the <br /> Heart of the City
                                </h2>
                                <p className="text-gray-500 text-lg font-medium mt-6 leading-relaxed">
                                    Our fully equipped workshop is ready to handle projects of any scale. Visit us for a free material consultation.
                                </p>
                            </div>

                            <div className="flex flex-col gap-6">
                                <div className="flex items-start gap-5">
                                    <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                        <span className="material-symbols-outlined font-bold">location_on</span>
                                    </div>
                                    <div>
                                        <p className="font-black text-lg text-[#111318]">Workshop Address</p>
                                        <p className="text-gray-500 font-medium whitespace-pre-line">{profile?.address || 'Khagaria, Bihar 851204'}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-5">
                                    <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                        <span className="material-symbols-outlined font-bold">schedule</span>
                                    </div>
                                    <div>
                                        <p className="font-black text-lg text-[#111318]">Working Hours</p>
                                        <p className="text-gray-500 font-medium">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile?.address || "Shivam Glass House")}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center justify-center gap-3 rounded-2xl h-14 px-10 bg-primary text-white text-base font-black hover:bg-primary/90 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
                                >
                                    Visit Our Showroom
                                </a>
                            </div>
                        </div>

                        <div className="lg:w-1/2 h-[400px] lg:h-auto relative">
                            <img
                                src="https://images.unsplash.com/photo-1590487988256-9ed24133863e?w=800&h=800&fit=crop"
                                alt="Workshop interior"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-primary/10 backdrop-grayscale-[0.5]"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="py-20 text-center flex flex-col items-center gap-8">
                <h2 className="text-[#111318] text-5xl md:text-7xl font-black leading-tight tracking-tight">
                    Ready to Start <br className="hidden md:block" /> Your Project?
                </h2>
                <p className="text-gray-500 text-xl font-medium max-w-3xl leading-relaxed">
                    Whether it's a small window repair or a complete overhaul, we provide premium service and competitive pricing.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 mt-4 w-full max-w-lg justify-center px-4">
                    <Link
                        to="/contact"
                        className="flex items-center justify-center rounded-2xl h-16 px-10 bg-primary text-white text-lg font-black hover:bg-primary/90 transition-all shadow-2xl shadow-blue-500/30 w-full sm:w-auto active:scale-95"
                    >
                        Discuss Your Vision
                    </Link>
                    <a
                        href={`tel:${profile?.phone || "+918779253734"}`}
                        className="flex items-center justify-center gap-3 rounded-2xl h-16 px-10 bg-white border-2 border-gray-100 text-[#111318] text-lg font-black hover:border-primary/50 transition-all w-full sm:w-auto active:scale-95"
                    >
                        <span className="material-symbols-outlined font-bold text-primary">call</span>
                        Contact Team
                    </a>
                </div>
            </section>
        </main>
    );
};

export default Home;
