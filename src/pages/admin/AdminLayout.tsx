import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    MessageSquare,
    Image as ImageIcon,
    Settings,
    LogOut,
    ExternalLink,
    User,
    Briefcase
} from 'lucide-react';

interface AdminLayoutProps {
    children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/1234/admin/dashboard' },
        { name: 'Enquiries', icon: <MessageSquare size={20} />, path: '/1234/admin/enquiries' },
        { name: 'Gallery', icon: <ImageIcon size={20} />, path: '/1234/admin/gallery' },
        { name: 'Services', icon: <Briefcase size={20} />, path: '/1234/admin/services' },
        { name: 'Business Profile', icon: <User size={20} />, path: '/1234/admin/profile' },
        { name: 'Settings', icon: <Settings size={20} />, path: '/1234/admin/settings' },
    ];

    const handleLogout = () => {
        localStorage.removeItem('admin_auth');
        navigate('/1234/admin/login');
    };

    return (
        <div className="min-h-screen bg-[#0f172a] flex">
            {/* Sidebar */}
            <aside className="w-64 bg-[#1a1a2e] border-r border-white/5 hidden lg:flex flex-col fixed h-full z-30">
                <div className="p-8">
                    <Link to="/" className="flex flex-col">
                        <span className="text-xl font-bold tracking-tight text-white">ADMIN <span className="text-[#3b82f6]">PANEL</span></span>
                        <span className="text-[10px] tracking-[0.2em] text-gray-500 font-medium">SHIVAM GLASS HOUSE</span>
                    </Link>
                </div>

                <nav className="flex-grow px-4 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${location.pathname === item.path
                                    ? 'bg-[#3b82f6] text-white shadow-lg shadow-blue-500/20'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            {item.icon}
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-8 border-t border-white/5 space-y-4">
                    <Link to="/" className="flex items-center gap-4 px-4 py-3 text-gray-400 hover:text-white transition-all">
                        <ExternalLink size={20} />
                        <span className="font-medium">View Website</span>
                    </Link>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-4 px-4 py-3 text-red-400 hover:text-red-300 transition-all w-full"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow lg:ml-64 p-8">
                <div className="container mx-auto max-w-6xl">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
