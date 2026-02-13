import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabaseHelpers } from '../lib/supabase';

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [profile, setProfile] = useState<any>(null);
    const location = useLocation();

    const isDarkLayout = location.pathname.startsWith('/1234/admin');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);

        if (!isDarkLayout) {
            const fetchProfile = async () => {
                const { data } = await supabaseHelpers.getProfile();
                setProfile(data);
            };
            fetchProfile();
        }

        return () => window.removeEventListener('scroll', handleScroll);
    }, [isDarkLayout]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Projects', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    if (isDarkLayout) return null;

    return (
        <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm py-2'
            : 'bg-white/80 backdrop-blur-sm py-4'
            } border-b border-gray-100`}>
            <div className="px-4 md:px-10 max-w-[1280px] mx-auto flex items-center justify-between whitespace-nowrap">
                <Link to="/" className="flex items-center gap-3 text-primary">
                    <div className="size-9 flex items-center justify-center bg-primary/10 rounded-xl text-primary shadow-inner">
                        <span className="material-symbols-outlined text-2xl font-bold">window</span>
                    </div>
                    <div className="flex flex-col">
                        <h2 className="text-[#111318] text-lg lg:text-xl font-black leading-tight tracking-tight">
                            {profile?.business_name || 'Shivam Glass House'}
                        </h2>
                        <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest leading-none">
                            {profile?.tagline || 'Premium Solutions'}
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
                    <nav className="flex items-center gap-8 lg:gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`text-sm font-bold transition-all hover:text-primary ${location.pathname === link.path ? 'text-primary' : 'text-[#111318]'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                    <Link
                        to="/contact"
                        className="flex items-center justify-center rounded-xl h-11 px-6 bg-primary text-white hover:bg-primary/90 transition-all text-sm font-black shadow-lg shadow-blue-500/20 active:scale-95"
                    >
                        Get Quote
                    </Link>
                </div>

                {/* Mobile Menu Icon */}
                <button
                    className="md:hidden text-[#111318] p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <span className="material-symbols-outlined text-3xl">{mobileMenuOpen ? 'close' : 'menu'}</span>
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 px-4 py-8 animate-in slide-in-from-top duration-300">
                    <nav className="flex flex-col gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`text-lg font-bold ${location.pathname === link.path ? 'text-primary' : 'text-[#111318]'
                                    }`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/contact"
                            className="flex items-center justify-center w-full rounded-xl h-12 px-6 bg-primary text-white text-base font-black shadow-lg"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Get Quote
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navbar;
