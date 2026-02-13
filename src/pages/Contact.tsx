import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageSquare, Send, Clock, CheckCircle2, Loader2 } from 'lucide-react';
import { supabaseHelpers } from '../lib/supabase';

const Contact: React.FC = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        const entry = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            interested_in: formData.get('service'),
            message: formData.get('message'),
        };

        try {
            await supabaseHelpers.addEnquiry(entry);
            setIsSubmitted(true);
            setTimeout(() => setIsSubmitted(false), 5000);
        } catch (err) {
            alert('Something went wrong. Please try again.');
        }
    };

    if (loading) {
        return (
            <div className="pt-24 min-h-screen bg-[#0f172a] flex items-center justify-center">
                <Loader2 className="animate-spin text-blue-500 w-12 h-12" />
            </div>
        );
    }

    const contactOptions = [
        {
            icon: <Phone className="text-blue-500" />,
            label: "Call Us Now",
            value: profile?.phone || "8779253734",
            link: `tel:${profile?.phone || "8779253734"}`,
            desc: "Available 9 AM - 8 PM"
        },
        {
            icon: <MessageSquare className="text-green-500" />,
            label: "WhatsApp Chat",
            value: profile?.whatsapp_number || "+91 8779253734",
            link: `https://wa.me/${(profile?.whatsapp_number || "8779253734").replace(/\D/g, '')}`,
            desc: "Instant reply on quotes"
        },
        {
            icon: <Mail className="text-purple-500" />,
            label: "Email Address",
            value: profile?.email || "info@shivamglass.com",
            link: `mailto:${profile?.email || "info@shivamglass.com"}`,
            desc: "Business enquiries"
        }
    ];

    return (
        <div className="pt-24 min-h-screen bg-[#0f172a]">
            {/* Page Header */}
            <section className="py-20">
                <div className="container mx-auto px-4 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tight"
                    >
                        Get In <span className="text-[#3b82f6]">Touch</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 max-w-2xl mx-auto text-lg"
                    >
                        Have a project in mind? Contact us for a free measurement and quotation.
                        We are here to help you solve your aluminium and glass needs.
                    </motion.p>
                </div>
            </section>

            <section className="pb-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                        {/* Contact Info & Map */}
                        <div className="lg:col-span-5 space-y-8">
                            <div className="grid grid-cols-1 gap-6">
                                {contactOptions.map((opt, i) => (
                                    <motion.a
                                        key={i}
                                        href={opt.link}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="glass-card p-6 flex items-center gap-6 group hover:border-[#3b82f6]/40 transition-all"
                                    >
                                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-xl shadow-lg border border-white/5 group-hover:scale-110 transition-transform">
                                            {opt.icon}
                                        </div>
                                        <div>
                                            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">{opt.label}</p>
                                            <p className="text-white font-bold text-lg">{opt.value}</p>
                                            <p className="text-gray-600 text-[11px] mt-1">{opt.desc}</p>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>

                            {/* Office Location */}
                            <div className="glass-card p-8">
                                <div className="flex items-center gap-4 mb-6">
                                    <MapPin className="text-[#3b82f6]" size={28} />
                                    <h3 className="text-xl font-bold text-white">Our Location</h3>
                                </div>
                                <p className="text-gray-400 mb-8 leading-relaxed whitespace-pre-wrap">
                                    {profile?.address || "Buddh Nagar, Road No. 14,\nKhagaria, Bihar, India"}
                                </p>
                                <div className="aspect-video w-full rounded-2xl overflow-hidden glass-card p-2">
                                    <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-500 italic text-sm text-center p-4">
                                        [ Google Maps Integration ] <br />
                                        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile?.address || "Shivam Glass House")}`} target="_blank" rel="noopener noreferrer" className="text-[#3b82f6] underline mt-2 inline-block not-italic">View on Google Maps</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-7">
                            <div className="glass-card p-8 md:p-12 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#3b82f6]/5 rounded-full blur-[50px]"></div>

                                <h3 className="text-2xl font-bold text-white mb-8">Send us a Message</h3>

                                {isSubmitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="py-20 text-center"
                                    >
                                        <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 mx-auto mb-6">
                                            <CheckCircle2 size={48} />
                                        </div>
                                        <h4 className="text-2xl font-bold text-white mb-4">Message Sent Successfully!</h4>
                                        <p className="text-gray-400">Thank you for reaching out. We'll get back to you shortly.</p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Full Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    required
                                                    placeholder="Your Name"
                                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-700 focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] outline-none transition-all"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Phone Number</label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    required
                                                    placeholder="Your Phone Number"
                                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-700 focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] outline-none transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Service Required</label>
                                            <select name="service" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-[#3b82f6] outline-none transition-all appearance-none cursor-pointer">
                                                <option className="bg-[#0f172a]" value="Aluminium Doors">Aluminium Doors</option>
                                                <option className="bg-[#0f172a]" value="Aluminium Windows">Aluminium Windows</option>
                                                <option className="bg-[#0f172a]" value="Sliding Windows">Sliding Windows</option>
                                                <option className="bg-[#0f172a]" value="Glass Partition">Glass Partition</option>
                                                <option className="bg-[#0f172a]" value="Mirrors & Design">Mirrors & Design</option>
                                                <option className="bg-[#0f172a]" value="Other">Other Business Query</option>
                                            </select>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Your Message</label>
                                            <textarea
                                                name="message"
                                                rows={4}
                                                placeholder="I'm interested in..."
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-700 focus:border-[#3b82f6] focus:ring-1 focus:ring-[#3b82f6] outline-none transition-all resize-none"
                                            ></textarea>
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn-primary w-full py-5 text-lg flex justify-center items-center gap-3 shadow-xl shadow-blue-500/20"
                                        >
                                            <Send size={20} />
                                            Send Message Now
                                        </button>

                                        <div className="flex items-center justify-center gap-2 text-gray-500 text-xs mt-4">
                                            <Clock size={14} />
                                            <span>Response time: Usually within 2 hours</span>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
