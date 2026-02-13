import React, { useState } from 'react';
import {
    Search,
    Trash2,
    CheckCircle,
    Clock,
    MessageCircle,
    Filter
} from 'lucide-react';

const Enquiries: React.FC = () => {
    const [filter, setFilter] = useState('All');

    const enquiries = [
        { id: 1, name: 'Amit Kumar', phone: '9876543210', service: 'Aluminium Doors', message: 'I need a quote for a 7x4 aluminium door.', status: 'New', time: '2024-05-10 10:30 AM' },
        { id: 2, name: 'Sanjay Sharma', phone: '8877665544', service: 'Glass Partition', message: 'Looking for office glass partitions in Khagaria.', status: 'Contacted', time: '2024-05-09 04:15 PM' },
        { id: 3, name: 'Vikash Singh', phone: '7766554433', service: 'Mirrors', message: 'Need custom mirrors for a new shop.', status: 'Completed', time: '2024-05-08 02:00 PM' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Enquiry Management</h1>
                    <p className="text-gray-500 text-sm">Manage and track customer requests from your website.</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-1 flex">
                    {['All', 'New', 'Contacted', 'Completed'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setFilter(tab)}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filter === tab
                                ? 'bg-[#3b82f6] text-white shadow-lg shadow-blue-500/20'
                                : 'text-gray-500 hover:text-white'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            <div className="glass-card overflow-hidden">
                {/* Table Header / Action Bar */}
                <div className="p-4 border-b border-white/5 bg-white/5 flex flex-col md:flex-row justify-between gap-4">
                    <div className="relative flex-grow max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                        <input
                            type="text"
                            placeholder="Search by name or service..."
                            className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-2 text-sm text-white focus:border-[#3b82f6] outline-none transition-all"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2 bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-white">
                            <Filter size={18} />
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold text-gray-400 hover:text-white">
                            Export CSV
                        </button>
                    </div>
                </div>

                {/* List */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em] bg-white/2">
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Service</th>
                                <th className="px-6 py-4">Message</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/2">
                            {enquiries.map((enq) => (
                                <tr key={enq.id} className="hover:bg-white/2 transition-colors">
                                    <td className="px-6 py-5">
                                        <div className="font-bold text-white text-sm">{enq.name}</div>
                                        <div className="text-gray-500 text-xs mt-1">{enq.phone}</div>
                                        <div className="text-[10px] text-gray-600 mt-1 uppercase tracking-wider">{enq.time}</div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-300 text-[10px] font-bold">
                                            {enq.service}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 max-w-xs">
                                        <p className="text-gray-400 text-xs truncate lg:whitespace-normal">{enq.message}</p>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold ${enq.status === 'New' ? 'bg-blue-500/10 text-blue-500' :
                                            enq.status === 'Contacted' ? 'bg-yellow-500/10 text-yellow-500' :
                                                'bg-green-500/10 text-green-500'
                                            }`}>
                                            {enq.status === 'New' ? <Clock size={10} /> : <CheckCircle size={10} />}
                                            {enq.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex gap-2">
                                            <a
                                                href={`https://wa.me/91${enq.phone}?text=Hello ${enq.name}, replying to your enquiry regarding ${enq.service}.`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500 hover:text-white transition-all"
                                                title="Reply on WhatsApp"
                                            >
                                                <MessageCircle size={16} />
                                            </a>
                                            <button className="p-2 bg-white/5 text-gray-500 rounded-lg hover:text-white">
                                                <CheckCircle size={16} />
                                            </button>
                                            <button className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Enquiries;
