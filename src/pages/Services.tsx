import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabaseHelpers } from '../lib/supabase';
import { motion } from 'framer-motion';

const Services = () => {
    const { serviceId } = useParams();
    const [services, setServices] = useState<any[]>([]);
    const [selectedService, setSelectedService] = useState<any | null>(null);
    const [serviceImages, setServiceImages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const { data: servicesData } = await supabaseHelpers.getServices();
            setServices(servicesData || []);

            if (serviceId) {
                const service = servicesData?.find((s: any) => s.id === serviceId);
                setSelectedService(service || null);
                if (service) {
                    const { data: images } = await supabaseHelpers.getServiceImages(serviceId);
                    setServiceImages(images || []);
                }
            }
            setLoading(false);
        };
        fetchData();
    }, [serviceId]);

    if (serviceId && loading) {
        return (
            <div className="flex-1 flex items-center justify-center min-h-[60vh]">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (serviceId && selectedService) {
        return (
            <main className="flex-1 bg-white">
                <div className="px-4 md:px-10 py-8 max-w-[1280px] mx-auto">
                    <Link to="/services" className="inline-flex items-center gap-2 text-primary font-black hover:gap-3 transition-all mb-10">
                        <span className="material-symbols-outlined font-bold">arrow_back</span>
                        <span>Back to Services</span>
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                            <div className="flex flex-col gap-6">
                                <div className="relative overflow-hidden rounded-[2.5rem] bg-gray-100 aspect-video shadow-2xl">
                                    <img
                                        src={serviceImages.length > 0 ? serviceImages[0].image_url : selectedService.image_url}
                                        alt={selectedService.name}
                                        className="w-full h-full object-cover"
                                    />
                                    {serviceImages.length === 0 && !selectedService.image_url && (
                                        <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                                            <span className="material-symbols-outlined text-6xl">image</span>
                                        </div>
                                    )}
                                </div>
                                {serviceImages.length > 1 && (
                                    <div className="grid grid-cols-3 gap-6">
                                        {serviceImages.slice(1, 4).map((img, i) => (
                                            <div key={i} className="aspect-square rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                                                <img src={img.image_url} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-8">
                            <div>
                                <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-4 block">Service Details</span>
                                <h1 className="text-4xl md:text-6xl font-black text-[#111318] leading-tight tracking-tight">
                                    {selectedService.name}
                                </h1>
                                <p className="text-gray-500 text-xl font-medium leading-relaxed mt-6">
                                    {selectedService.description}
                                </p>
                            </div>

                            <div className="bg-gray-50 rounded-3xl p-8 flex flex-col gap-6 border border-gray-100">
                                <h3 className="font-black text-[#111318] text-lg uppercase tracking-wider">Premium Standards</h3>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {['Expert Fitting', 'Durable Finish', 'Custom Sizing', 'Warranty Included'].map((item) => (
                                        <li key={item} className="flex items-center gap-3 text-gray-600 font-bold text-sm">
                                            <span className="size-6 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                                                <span className="material-symbols-outlined text-xs font-black">check</span>
                                            </span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <a
                                    href={`https://wa.me/918779253734?text=Hi, I am interested in ${selectedService.name}.`}
                                    target="_blank"
                                    className="flex items-center justify-center gap-3 rounded-2xl h-14 px-8 bg-[#25D366] text-white text-base font-black shadow-xl"
                                >
                                    <span className="material-symbols-outlined font-bold">chat</span>
                                    <span>Quick Quote</span>
                                </a>
                                <a
                                    href="tel:+918779253734"
                                    className="flex items-center justify-center gap-3 rounded-2xl h-14 px-8 border-2 border-gray-100 text-[#111318] text-base font-black"
                                >
                                    <span className="material-symbols-outlined font-bold">call</span>
                                    <span>Call Team</span>
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="flex-grow">
            <section className="bg-white py-16 md:py-24 px-6 border-b border-gray-100">
                <div className="max-w-[1280px] mx-auto text-center flex flex-col items-center gap-6">
                    <span className="text-primary text-xs font-black uppercase tracking-[0.4em]">Our Expertise</span>
                    <h1 className="text-4xl md:text-7xl font-black tracking-tight text-[#111318]">
                        Quality Fabrication
                    </h1>
                    <p className="text-gray-500 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
                        From modern aluminium sliding doors to professional office partitions, we deliver excellence in every project.
                    </p>
                </div>
            </section>

            <section className="py-16 md:py-24 px-6 bg-gray-50/50">
                <div className="max-w-[1280px] mx-auto">
                    {loading ? (
                        <div className="text-center py-20">
                            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {services.map((service, i) => (
                                <motion.div
                                    key={service.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link
                                        to={`/services/${service.id}`}
                                        className="group flex flex-col bg-white rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
                                    >
                                        <div className="h-64 w-full relative overflow-hidden">
                                            {service.image_url ? (
                                                <img
                                                    src={service.image_url}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-300">
                                                    <span className="material-symbols-outlined text-6xl">window</span>
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                        </div>
                                        <div className="p-8 flex flex-col gap-3">
                                            <h3 className="text-2xl font-black text-[#111318] tracking-tight">{service.name}</h3>
                                            <p className="text-gray-500 text-base font-medium leading-relaxed line-clamp-2">
                                                {service.description}
                                            </p>
                                            <div className="mt-4 flex items-center gap-2 text-primary font-black text-sm uppercase tracking-widest">
                                                Explore <span className="material-symbols-outlined font-black text-xs">arrow_forward</span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}

                            {/* Fallback instructions if no services from DB */}
                            {services.length === 0 && !loading && (
                                <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-gray-100 p-10">
                                    <span className="material-symbols-outlined text-6xl text-gray-200 mb-6 block">inventory_2</span>
                                    <h3 className="text-2xl font-black text-[#111318] mb-2">Our Services are being Updated</h3>
                                    <p className="text-gray-500 font-medium mb-8">We offer Aluminium Doors, Windows, Glass Partitions, Mirrors and more.</p>
                                    <a
                                        href="https://wa.me/918779253734"
                                        className="inline-flex items-center gap-2 rounded-2xl h-14 px-8 bg-primary text-white font-black shadow-xl"
                                    >
                                        Inquire about Services <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                    </a>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </section>

            {/* Workshop CTA */}
            <section className="py-20 px-6">
                <div className="max-w-[1280px] mx-auto rounded-[3rem] bg-[#111318] p-10 md:p-20 text-center flex flex-col items-center gap-8 shadow-2xl overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]"></div>
                    <h2 className="text-white text-3xl md:text-5xl font-black tracking-tight max-w-2xl leading-tight">
                        Need a Specific Size or Design?
                    </h2>
                    <p className="text-white/60 text-lg md:text-xl font-medium max-w-2xl">
                        We specialize in custom orders. Send us your measurements on WhatsApp for an instant estimate.
                    </p>
                    <a
                        href="https://wa.me/918779253734?text=Hi, I need a custom glass or aluminium design."
                        className="rounded-2xl h-16 px-10 bg-primary text-white text-lg font-black hover:bg-primary/90 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
                    >
                        <span className="material-symbols-outlined font-bold">design_services</span>
                        <span>Get Custom Estimate</span>
                    </a>
                </div>
            </section>
        </main>
    );
};

export default Services;
