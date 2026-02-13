import { Link, useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabaseHelpers } from '../lib/supabase';

const Footer = () => {
    const location = useLocation();
    const [profile, setProfile] = useState<any>(null);
    const isDarkLayout = location.pathname.startsWith('/1234/admin');

    useEffect(() => {
        if (!isDarkLayout) {
            const fetchProfile = async () => {
                const { data } = await supabaseHelpers.getProfile();
                setProfile(data);
            };
            fetchProfile();
        }
    }, [isDarkLayout]);

    if (isDarkLayout) return null;

    return (
        <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
                    {/* Brand Column */}
                    <div className="flex flex-col gap-6">
                        <Link to="/" className="flex items-center gap-3 text-primary">
                            <div className="size-10 flex items-center justify-center bg-primary/10 rounded-xl text-primary shadow-inner">
                                <span className="material-symbols-outlined text-2xl font-bold">window</span>
                            </div>
                            <h2 className="text-[#111318] text-xl font-black leading-tight tracking-tight">
                                {profile?.business_name || 'Shivam Glass House'}
                            </h2>
                        </Link>
                        <p className="text-gray-500 font-medium leading-relaxed">
                            {profile?.about_text || 'Premium aluminium and glass solutions. Specializing in doors, windows, and custom glass work.'}
                        </p>
                        <div className="flex gap-4">
                            {profile?.instagram_link && (
                                <a href={profile.instagram_link} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:text-primary hover:bg-primary/10 transition-all">
                                    <Instagram size={20} />
                                </a>
                            )}
                            {profile?.facebook_link && (
                                <a href={profile.facebook_link} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:text-primary hover:bg-primary/10 transition-all">
                                    <Facebook size={20} />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col gap-6">
                        <h3 className="text-[#111318] text-sm font-black uppercase tracking-[0.2em]">Quick Links</h3>
                        <ul className="flex flex-col gap-4">
                            {['Home', 'Services', 'Projects', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link
                                        to={item === 'Projects' ? '/gallery' : item === 'Contact' ? '/contact' : `/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
                                        className="text-gray-500 font-bold hover:text-primary transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="w-0 h-[2px] bg-primary group-hover:w-4 transition-all"></span>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services Column */}
                    <div className="flex flex-col gap-6">
                        <h3 className="text-[#111318] text-sm font-black uppercase tracking-[0.2em]">Services</h3>
                        <ul className="flex flex-col gap-4">
                            {['Aluminium Doors', 'Glass Partitions', 'Custom Mirrors', 'UPVC Windows'].map((item) => (
                                <li key={item}>
                                    <Link to="/services" className="text-gray-500 font-bold hover:text-primary transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className="flex flex-col gap-6">
                        <h3 className="text-[#111318] text-sm font-black uppercase tracking-[0.2em]">Contact Us</h3>
                        <ul className="flex flex-col gap-5">
                            <li className="flex items-start gap-4">
                                <div className="size-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <p className="text-[#111318] font-bold text-sm">Call Us</p>
                                    <p className="text-gray-500 font-medium italic">{profile?.phone || '+91 87792 53734'}</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="size-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <p className="text-[#111318] font-bold text-sm">Email</p>
                                    <p className="text-gray-500 font-medium underline">{profile?.email || 'shivamglasshouse@gmail.com'}</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="size-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <p className="text-[#111318] font-bold text-sm">Workshop</p>
                                    <p className="text-gray-500 font-medium whitespace-pre-line text-xs">{profile?.address || 'Khagaria, Bihar 851204'}</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-sm font-medium">
                        © {new Date().getFullYear()} {profile?.business_name || 'Shivam Glass House'}. All rights reserved.
                    </p>
                    <div className="flex gap-8">
                        <Link to="/1234/admin/login" className="text-xs font-black text-gray-400 hover:text-primary transition-colors tracking-widest uppercase">Admin Portal</Link>
                        <p className="text-xs font-black text-gray-400 tracking-widest uppercase">Designed in Khagaria</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
