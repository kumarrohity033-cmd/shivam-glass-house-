import React, { useEffect, useState } from 'react';
import { supabaseHelpers } from '../../lib/supabase';
import { Save, Loader2, CheckCircle } from 'lucide-react';

const Profile: React.FC = () => {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const { data, error } = await supabaseHelpers.getProfile();
            if (error) throw error;
            setProfile(data);
        } catch (err: any) {
            console.error('Error fetching profile:', err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setSaved(false);
        try {
            const { error } = await supabaseHelpers.updateProfile(profile.id, profile);
            if (error) throw error;
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (err: any) {
            alert('Error saving profile: ' + err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20 text-white">
                <Loader2 className="w-12 h-12 animate-spin text-blue-500" />
            </div>
        );
    }

    const fields = [
        { label: 'Business Name', key: 'business_name', type: 'text' },
        { label: 'Owner Name', key: 'owner_name', type: 'text' },
        { label: 'Tagline', key: 'tagline', type: 'text' },
        { label: 'Phone Number', key: 'phone', type: 'text' },
        { label: 'WhatsApp Number', key: 'whatsapp_number', type: 'text' },
        { label: 'Email Address', key: 'email', type: 'email' },
        { label: 'Business Address', key: 'address', type: 'text' },
        { label: 'Instagram Link', key: 'instagram_link', type: 'text' },
        { label: 'Facebook Link', key: 'facebook_link', type: 'text' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Business Profile</h1>
                    <p className="text-gray-500 text-sm">Update your contact details and business information.</p>
                </div>
                {saved && (
                    <div className="flex items-center gap-2 text-green-400 font-bold bg-green-500/10 px-4 py-2 rounded-lg border border-green-500/20">
                        <CheckCircle size={18} />
                        Changes Saved!
                    </div>
                )}
            </div>

            <div className="glass-card overflow-hidden">
                <form onSubmit={handleSave} className="p-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {fields.map((field) => (
                            <div key={field.key} className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">{field.label}</label>
                                <input
                                    type={field.type}
                                    value={profile[field.key] || ''}
                                    onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                                    placeholder={`Enter ${field.label.toLowerCase()}...`}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">About Business</label>
                        <textarea
                            rows={4}
                            value={profile.about_text || ''}
                            onChange={(e) => setProfile({ ...profile, about_text: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all"
                            placeholder="Tell customers about your business..."
                        />
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={saving}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-500/20"
                        >
                            {saving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                            Save All Profile Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;
