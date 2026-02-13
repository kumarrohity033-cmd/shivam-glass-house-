import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const supabaseHelpers = {
    // Services
    getServices: () => supabase.from('services').select('*').order('name'),
    addService: (service: any) => supabase.from('services').insert([service]).select(),
    updateService: (id: string, service: any) => supabase.from('services').update(service).eq('id', id),
    deleteService: (id: string) => supabase.from('services').delete().eq('id', id),

    // Gallery / Service Images
    getServiceImages: (serviceId: string) =>
        supabase.from('gallery_images').select('*').eq('service_id', serviceId),
    getGalleryImages: () => supabase.from('gallery_images').select('*').order('created_at', { ascending: false }),
    addGalleryImage: (image: any) => supabase.from('gallery_images').insert([image]),
    deleteGalleryImage: (id: string) => supabase.from('gallery_images').delete().eq('id', id),

    // Enquiries
    addEnquiry: (enquiry: any) => supabase.from('enquiries').insert([enquiry]),

    // Storage
    uploadImage: async (file: File) => {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('gallery')
            .upload(filePath, file);

        if (uploadError) {
            throw uploadError;
        }

        const { data: { publicUrl } } = supabase.storage
            .from('gallery')
            .getPublicUrl(filePath);

        return publicUrl;
    },

    // Business Profile
    getProfile: () => supabase.from('business_profile').select('*').single(),
    updateProfile: (id: string, profile: any) => supabase.from('business_profile').update(profile).eq('id', id),

    // Initial Setup
    setupInitialData: async () => {
        const { data: existingData } = await supabaseHelpers.getServices();
        if (existingData && existingData.length > 0) return;

        const defaultServices = [
            { name: 'Aluminium Doors', description: 'Premium sliding and hinged doors for a modern look. Strong, stylish and custom built.', image_url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800' },
            { name: 'Sliding Windows', description: 'Durable and smooth-operating sliding windows for homes and commercial use.', image_url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800' },
            { name: 'Glass Partition', description: 'Modern glass partitions for offices and homes. Provides privacy with an open feel.', image_url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800' },
            { name: 'Mirror Fitting', description: 'High-quality mirrors with precision cutting and fitting for bathrooms and gyms.', image_url: 'https://images.unsplash.com/photo-1558603668-6570496b66f8?w=800' },
        ];

        await supabaseHelpers.addService(defaultServices);

        const defaultGallery = [
            { category: 'Aluminium Sliding Doors', caption: 'Luxury Villa Project', image_url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800' },
            { category: 'Windows', caption: 'Modern Apartment Windows', image_url: 'https://images.unsplash.com/photo-1621293954908-d81149c0dd07?w=800' },
            { category: 'Office Glass Partitions', caption: 'Corporate Office Setup', image_url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800' },
        ];

        for (const item of defaultGallery) {
            await supabaseHelpers.addGalleryImage(item);
        }
    }
};
