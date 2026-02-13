import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, Lock, Mail, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminLogin: React.FC = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate login for now
        if (email && password) {
            localStorage.setItem('admin_auth', 'true');
            navigate('/1234/admin/dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-4">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#3b82f6]/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-[#3b82f6]/5 rounded-full blur-[100px]"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card w-full max-w-md p-8 md:p-12 relative z-10"
            >
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-[#3b82f6]/10 rounded-2xl flex items-center justify-center text-[#3b82f6] mx-auto mb-6">
                        <Lock size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">Admin Login</h1>
                    <p className="text-gray-500 text-sm">Welcome back, Shailendra Sharma</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@shivamglass.com"
                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-5 py-4 text-white placeholder:text-gray-700 focus:border-[#3b82f6] outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-12 py-4 text-white placeholder:text-gray-700 focus:border-[#3b82f6] outline-none transition-all"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn-primary w-full py-4 text-lg flex justify-center items-center gap-3 shadow-xl shadow-blue-500/10"
                    >
                        <LogIn size={20} />
                        Secure Login
                    </button>
                </form>

                <div className="mt-8 text-center text-xs text-gray-600">
                    <p>© 2024 Shivam Glass House Admin Panel</p>
                </div>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
