import React from 'react';
import { motion } from 'framer-motion';
import {
    MessageSquare,
    MousePointer2,
    Image as ImageIcon,
    Briefcase,
    TrendingUp,
    Clock,
    ExternalLink,
    Settings,
    ArrowRight,
    Play,
    Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabaseHelpers } from '../../lib/supabase';

const Dashboard: React.FC = () => {
    const [initializing, setInitializing] = React.useState(false);

    const handleInitialize = async () => {
        if (!window.confirm('This will add professional default services and gallery images if they are missing. Proceed?')) return;
        setInitializing(true);
        try {
            await supabaseHelpers.setupInitialData();
            alert('Website initialized with professional defaults! Please refresh.');
            window.location.reload();
        } catch (err: any) {
            alert('Setup failed: ' + err.message);
        } finally {
            setInitializing(false);
        }
    };

    const stats = [
        { label: 'Total Enquiries', value: '24', icon: <MessageSquare className="text-blue-500" />, trend: '+12% from last week' },
        { label: 'WhatsApp Clicks', value: '156', icon: <MousePointer2 className="text-green-500" />, trend: '+5% from last week' },
        { label: 'Gallery Images', value: '42', icon: <ImageIcon className="text-purple-500" />, trend: '2 new today' },
        { label: 'Services Listed', value: '6', icon: <Briefcase className="text-orange-500" />, trend: 'Active' },
    ];

    const recentEnquiries = [
        { name: 'Amit Kumar', phone: '9876543210', service: 'Aluminium Doors', time: '2 hours ago' },
        { name: 'Sanjay Sharma', phone: '8877665544', service: 'Glass Partition', time: '5 hours ago' },
        { name: 'Vikash Singh', phone: '7766554433', service: 'Mirrors', time: 'Yesterday' },
    ];

    return (
        <div className="space-y-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Dashboard Overview</h1>
                    <p className="text-gray-500 text-sm">Welcome back, Shailendra. Here's what's happening today.</p>
                </div>
                <div className="flex gap-4">
                    <button className="bg-white/5 border border-white/10 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-all flex items-center gap-2">
                        <ExternalLink size={16} />
                        Visit Website
                    </button>
                    <button
                        onClick={handleInitialize}
                        disabled={initializing}
                        className="bg-white/5 border border-white/10 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-all flex items-center gap-2"
                    >
                        {initializing ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
                        Initialize Website Data
                    </button>
                    <button className="bg-[#3b82f6] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#2563eb] transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20">
                        Refresh Stats
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-6"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-xl shadow-inner">
                                {stat.icon}
                            </div>
                            <TrendingUp size={16} className="text-gray-600" />
                        </div>
                        <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</h3>
                        <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
                        <p className="text-[10px] text-gray-500 font-medium">{stat.trend}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Recent Enquiries */}
                <div className="lg:col-span-8">
                    <div className="glass-card overflow-hidden">
                        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                            <h3 className="font-bold text-white flex items-center gap-2">
                                <Clock size={18} className="text-[#3b82f6]" />
                                Recent Enquiries
                            </h3>
                            <button className="text-[#3b82f6] text-xs font-bold hover:underline">View All</button>
                        </div>
                        <div className="divide-y divide-white/5">
                            {recentEnquiries.map((enq, i) => (
                                <div key={i} className="p-6 flex items-center justify-between hover:bg-white/5 transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-xs">
                                            {enq.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-white font-bold text-sm">{enq.name}</p>
                                            <p className="text-gray-500 text-xs">{enq.phone}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="inline-block px-3 py-1 rounded-full bg-[#3b82f6]/10 text-[#3b82f6] text-[10px] font-bold mb-1">
                                            {enq.service}
                                        </span>
                                        <p className="text-gray-600 text-[10px] uppercase font-bold tracking-widest leading-none">{enq.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="lg:col-span-4">
                    <div className="glass-card p-6">
                        <h3 className="font-bold text-white mb-6">Quick Actions</h3>
                        <div className="space-y-4">
                            {[
                                { label: 'Add Gallery Image', icon: <ImageIcon size={18} />, color: 'text-blue-500', path: '/1234/admin/gallery' },
                                { label: 'Update Services', icon: <Briefcase size={18} />, color: 'text-orange-500', path: '/1234/admin/services' },
                                { label: 'Business Profile', icon: <Settings size={18} />, color: 'text-gray-400', path: '/1234/admin/profile' },
                            ].map((action, i) => (
                                <Link
                                    key={i}
                                    to={action.path}
                                    className="w-full flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all text-sm group"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={action.color}>{action.icon}</span>
                                        <span className="text-gray-300 font-medium">{action.label}</span>
                                    </div>
                                    <ArrowRight size={14} className="text-gray-600 group-hover:text-[#3b82f6] transition-all transform group-hover:translate-x-1" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
