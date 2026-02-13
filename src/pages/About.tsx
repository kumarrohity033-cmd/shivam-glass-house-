import { useState } from 'react';
import { supabaseHelpers } from '../lib/supabase';
import { motion } from 'framer-motion';

const About = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        const { error } = await supabaseHelpers.addEnquiry({
            customer_name: formData.name,
            customer_email: formData.email,
            customer_phone: formData.phone,
            message: formData.message,
            source: 'about_page',
        });
        setSubmitting(false);
        if (!error) {
            setSubmitted(true);
            setFormData({ name: '', email: '', phone: '', message: '' });
            setTimeout(() => setSubmitted(false), 5000);
        }
    };

    return (
        <main className="flex-grow flex flex-col bg-white">
            {/* About & Craftsmanship Section */}
            <section className="py-20 md:py-32 px-6">
                <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center gap-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="flex-1 flex flex-col gap-8"
                    >
                        <div className="inline-flex items-center gap-3 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-black text-primary w-fit uppercase tracking-widest">
                            <span className="material-symbols-outlined text-sm font-black">verified</span>
                            <span>10+ Years of Craftsmanship</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-[#111318] leading-[1.1] tracking-tight">
                            Precision Glass & <br />
                            <span className="text-primary italic">Aluminium solutions.</span>
                        </h1>
                        <p className="text-xl text-gray-500 font-medium leading-relaxed max-w-2xl">
                            Founded by <strong>Shivam Kumar</strong>, Shivam Glass House brings expert craftsmanship to Khagaria. We
                            specialize in premium aluminium fittings and toughened glass solutions that redefine modern architecture.
                        </p>

                        <div className="grid grid-cols-2 gap-10 mt-6 md:mt-10 border-t border-gray-100 pt-10">
                            <div>
                                <div className="text-5xl font-black text-[#111318] tracking-tighter">500+</div>
                                <div className="text-sm text-gray-400 font-black uppercase tracking-[0.2em] mt-2">Projects Delivered</div>
                            </div>
                            <div>
                                <div className="text-5xl font-black text-[#111318] tracking-tighter">100%</div>
                                <div className="text-sm text-gray-400 font-black uppercase tracking-[0.2em] mt-2">Quality Guarantee</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="flex-1 w-full relative"
                    >
                        <div className="absolute -inset-4 bg-primary/10 rounded-[4rem] blur-[60px] opacity-50"></div>
                        <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-2xl skew-y-1">
                            <img
                                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&h=1200&fit=crop"
                                className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
                                alt="Expert Work"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                            <div className="absolute bottom-10 left-10 p-8 bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 flex items-center gap-5">
                                <div className="size-14 rounded-2xl bg-primary flex items-center justify-center text-white shadow-xl shadow-primary/30">
                                    <span className="material-symbols-outlined text-3xl font-bold">person</span>
                                </div>
                                <div>
                                    <p className="text-white/60 text-xs font-black uppercase tracking-[0.3em]">Owner & Founder</p>
                                    <p className="text-white text-2xl font-black tracking-tight">Shivam Kumar</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-gray-50/50">
                <div className="max-w-[1280px] mx-auto px-6 text-center">
                    <span className="text-primary text-xs font-black uppercase tracking-[0.4em] mb-6 block">Our Standards</span>
                    <h2 className="text-4xl md:text-6xl font-black text-[#111318] tracking-tight mb-16">Uncompromising Quality</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: 'Certified Materials', desc: 'We only use top-grade aluminium and certified toughened glass.', icon: 'verified_user' },
                            { title: 'Master Installers', desc: 'Every project is overseen by experts with minimum 10 years experience.', icon: 'engineering' },
                            { title: 'After-Sales Support', desc: 'Our relationship doesn\'t end at delivery. We provide long-term care.', icon: 'support_agent' }
                        ].map((f, i) => (
                            <div key={i} className="bg-white p-12 rounded-[3rem] border border-gray-100 flex flex-col gap-6 text-left shadow-sm hover:shadow-2xl transition-all">
                                <div className="size-16 rounded-2xl bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/20">
                                    <span className="material-symbols-outlined text-3xl font-bold">{f.icon}</span>
                                </div>
                                <h3 className="text-2xl font-black text-[#111318] tracking-tight mt-2">{f.title}</h3>
                                <p className="text-gray-500 font-medium leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact & Map Section */}
            <section className="py-24 px-6" id="contact">
                <div className="max-w-[1280px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

                        {/* Contact Details */}
                        <div className="lg:col-span-5 flex flex-col gap-10">
                            <div>
                                <h2 className="text-5xl font-black text-[#111318] tracking-tight leading-tight">Get in <span className="text-primary">Touch.</span></h2>
                                <p className="text-gray-500 text-lg font-medium mt-6 leading-relaxed">
                                    Visit our workshop in Khagaria or drop us a message. We usually respond within 2 hours.
                                </p>
                            </div>

                            <div className="flex flex-col gap-6">
                                {[
                                    { label: 'Chat for Estimate', value: '+91 87792 53734', sub: 'WhatsApp Active Now', icon: 'chat', color: 'bg-green-500', link: 'https://wa.me/918779253734' },
                                    { label: 'Direct Call', value: '+91 87792 53734', sub: '9 AM - 7 PM (Mon-Sat)', icon: 'phone_in_talk', color: 'bg-primary', link: 'tel:+918779253734' },
                                    { label: 'Email Requirements', value: 'shivamglass@gmail.com', sub: 'Official Queries', icon: 'alternate_email', color: 'bg-[#111318]', link: 'mailto:shivamglasshouse@gmail.com' }
                                ].map((c, i) => (
                                    <a key={i} href={c.link} target="_blank" className="group flex items-center gap-6 p-6 rounded-3xl bg-gray-50 border border-transparent hover:border-primary/20 hover:bg-white hover:shadow-xl transition-all">
                                        <div className={`size-14 rounded-2xl ${c.color} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                                            <span className="material-symbols-outlined font-bold text-2xl">{c.icon}</span>
                                        </div>
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-1">{c.label}</p>
                                            <p className="text-xl font-black text-[#111318] tracking-tight leading-none mb-1">{c.value}</p>
                                            <p className="text-[10px] font-bold text-primary tracking-widest uppercase">{c.sub}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-7">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-gray-200 border border-gray-100"
                            >
                                <h3 className="text-3xl font-black text-[#111318] tracking-tight mb-8">Send Requirements</h3>

                                {submitted ? (
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
                                        <div className="size-20 rounded-full bg-green-500 text-white flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-200">
                                            <span className="material-symbols-outlined text-4xl font-black">done_all</span>
                                        </div>
                                        <h4 className="text-2xl font-black text-[#111318]">Message Sent!</h4>
                                        <p className="text-gray-500 font-medium mt-2">Shivam will contact you shortly.</p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="flex flex-col gap-2">
                                                <label className="text-xs font-black uppercase tracking-widest text-[#111318] ml-2">Name</label>
                                                <input required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="h-14 rounded-2xl bg-gray-50 border border-transparent px-6 font-bold focus:bg-white focus:border-primary outline-none transition-all" placeholder="Amit Kumar" />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label className="text-xs font-black uppercase tracking-widest text-[#111318] ml-2">Phone</label>
                                                <input required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="h-14 rounded-2xl bg-gray-50 border border-transparent px-6 font-bold focus:bg-white focus:border-primary outline-none transition-all" placeholder="+91 XXXXX XXXXX" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-[#111318] ml-2">Requirement Type</label>
                                            <select className="h-14 rounded-2xl bg-gray-50 border border-transparent px-6 font-bold focus:bg-white focus:border-primary outline-none transition-all appearance-none cursor-pointer">
                                                <option>Aluminium Doors & Windows</option>
                                                <option>Glass Partition work</option>
                                                <option>Mirror & Design work</option>
                                                <option>Maintenance & Repair</option>
                                            </select>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-[#111318] ml-2">Message</label>
                                            <textarea required value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} rows={4} className="rounded-2xl bg-gray-50 border border-transparent p-6 font-bold focus:bg-white focus:border-primary outline-none transition-all resize-none" placeholder="Explain your requirements..." />
                                        </div>
                                        <button disabled={submitting} className="h-16 rounded-2xl bg-primary text-white text-lg font-black hover:bg-primary/90 transition-all shadow-xl shadow-blue-500/20 active:scale-95 mt-4 disabled:opacity-50">
                                            {submitting ? 'Sending...' : 'Schedule Consultation'}
                                        </button>
                                    </form>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Workshop Location */}
            <section className="h-[500px] w-full relative">
                <div className="absolute inset-0 grayscale opacity-40">
                    <img
                        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&h=800&fit=crop"
                        className="w-full h-full object-cover"
                        alt="Maps Background"
                    />
                </div>
                <div className="absolute inset-0 flex items-center justify-center p-6">
                    <div className="bg-white/90 backdrop-blur-2xl p-10 md:p-14 rounded-[3.5rem] shadow-2xl border border-white/20 text-center max-w-lg">
                        <div className="size-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-8 animate-bounce">
                            <span className="material-symbols-outlined text-4xl font-bold">location_on</span>
                        </div>
                        <h3 className="text-3xl font-black text-[#111318] tracking-tight mb-2">Our Material Shop</h3>
                        <p className="text-gray-500 font-bold mb-8">Main Market Area, Station Road, <br /> Khagaria, Bihar 851204</p>
                        <a href="https://maps.google.com" target="_blank" className="bg-[#111318] text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-primary transition-all shadow-xl">Open in Google Maps</a>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
