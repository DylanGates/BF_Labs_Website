'use client'
import { motion } from "motion/react";
import { MapPin, Phone, Mail, MessageCircle, Facebook, Twitter, Linkedin, Youtube, Globe } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        countryCode: 'US',
        message: '',
        services: [] as string[]
    });

    const services = [
        "Website design",
        "Content creation",
        "UX design",
        "Strategy & consulting",
        "User research",
        "Other"
    ];

    const handleServiceToggle = (service: string) => {
        setFormData(prev => ({
            ...prev,
            services: prev.services.includes(service)
                ? prev.services.filter(s => s !== service)
                : [...prev.services, service]
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Handle form submission
    };

    return (
        <div className="min-h-screen pt-32 pb-20 px-4 md:px-16 lg:px-24 xl:px-32">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-[400px_1fr] gap-8">
                    {/* Left Sidebar - Contact Info */}
                    <motion.div 
                        className="bg-linear-to-br from-pink-900 via-pink-950 to-slate-950 rounded-3xl p-8 lg:p-10 text-white relative overflow-hidden"
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Decorative blur */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl"></div>
                        
                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-3">Get in touch</h2>
                            <p className="text-pink-100 mb-10 leading-relaxed">
                                We'd love to hear from you. Our friendly team is always here to chat.
                            </p>

                            {/* Chat to us */}
                            <div className="mb-8">
                                <div className="flex items-start gap-4">
                                    <div className="size-12 bg-pink-800/50 rounded-lg flex items-center justify-center shrink-0">
                                        <MessageCircle className="size-6 text-pink-300" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg mb-1">Chat to us</h3>
                                        <p className="text-pink-100 text-sm mb-2">Our friendly team is here to help.</p>
                                        <a href="mailto:hi@company.com" className="text-pink-300 hover:text-pink-200 transition text-sm">
                                            hi@company.com
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Office */}
                            <div className="mb-8">
                                <div className="flex items-start gap-4">
                                    <div className="size-12 bg-pink-800/50 rounded-lg flex items-center justify-center shrink-0">
                                        <MapPin className="size-6 text-pink-300" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg mb-1">Office</h3>
                                        <p className="text-pink-100 text-sm mb-2">Come say hello at our office HQ.</p>
                                        <p className="text-pink-300 text-sm">
                                            100 Smith Street<br />
                                            Collingwood VIC 3066 AU
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="mb-12">
                                <div className="flex items-start gap-4">
                                    <div className="size-12 bg-pink-800/50 rounded-lg flex items-center justify-center shrink-0">
                                        <Phone className="size-6 text-pink-300" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg mb-1">Phone</h3>
                                        <p className="text-pink-100 text-sm mb-2">Mon-Fri from 8am to 5pm.</p>
                                        <a href="tel:+15550000000" className="text-pink-300 hover:text-pink-200 transition text-sm">
                                            +1 (555) 000-0000
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Social Media */}
                            <div className="flex gap-3 border-t border-pink-800/50 pt-8">
                                <a href="#" className="size-10 bg-pink-800/50 hover:bg-pink-700 rounded-lg flex items-center justify-center transition-colors">
                                    <Facebook className="size-5" />
                                </a>
                                <a href="#" className="size-10 bg-pink-800/50 hover:bg-pink-700 rounded-lg flex items-center justify-center transition-colors">
                                    <Twitter className="size-5" />
                                </a>
                                <a href="#" className="size-10 bg-pink-800/50 hover:bg-pink-700 rounded-lg flex items-center justify-center transition-colors">
                                    <Linkedin className="size-5" />
                                </a>
                                <a href="#" className="size-10 bg-pink-800/50 hover:bg-pink-700 rounded-lg flex items-center justify-center transition-colors">
                                    <Youtube className="size-5" />
                                </a>
                                <a href="#" className="size-10 bg-pink-800/50 hover:bg-pink-700 rounded-lg flex items-center justify-center transition-colors">
                                    <Globe className="size-5" />
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side - Contact Form */}
                    <motion.div 
                        className="bg-slate-950/50 border border-slate-800 rounded-3xl p-8 lg:p-12"
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                            Level up your brand
                        </h2>
                        <p className="text-slate-400 mb-8">
                            You can reach us anytime via{' '}
                            <a href="mailto:hi@company.com" className="text-pink-500 hover:text-pink-400 transition">
                                hi@company.com
                            </a>
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* First name and Last name */}
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-slate-300 text-sm font-medium mb-2">
                                        First name <span className="text-pink-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="First name"
                                        value={formData.firstName}
                                        onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                                        className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-pink-600 focus:outline-none transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-slate-300 text-sm font-medium mb-2">
                                        Last name <span className="text-pink-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Last name"
                                        value={formData.lastName}
                                        onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                                        className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-pink-600 focus:outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-slate-300 text-sm font-medium mb-2">
                                    Email <span className="text-pink-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    required
                                    placeholder="you@company.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-pink-600 focus:outline-none transition-colors"
                                />
                            </div>

                            {/* Phone number */}
                            <div>
                                <label className="block text-slate-300 text-sm font-medium mb-2">
                                    Phone number
                                </label>
                                <div className="flex gap-2">
                                    <select
                                        value={formData.countryCode}
                                        onChange={(e) => setFormData(prev => ({ ...prev, countryCode: e.target.value }))}
                                        className="px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:border-pink-600 focus:outline-none transition-colors"
                                    >
                                        <option value="US">US</option>
                                        <option value="UK">UK</option>
                                        <option value="AU">AU</option>
                                        <option value="CA">CA</option>
                                    </select>
                                    <input
                                        type="tel"
                                        placeholder="+1 (555) 000-0000"
                                        value={formData.phone}
                                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                                        className="flex-1 px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-pink-600 focus:outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-slate-300 text-sm font-medium mb-2">
                                    Message <span className="text-pink-500">*</span>
                                </label>
                                <textarea
                                    required
                                    rows={4}
                                    placeholder="Leave us a message..."
                                    value={formData.message}
                                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-pink-600 focus:outline-none transition-colors resize-none"
                                />
                            </div>

                            {/* Services */}
                            <div>
                                <label className="block text-slate-300 text-sm font-medium mb-3">
                                    Services
                                </label>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {services.map((service) => (
                                        <label
                                            key={service}
                                            className="flex items-center gap-3 cursor-pointer group"
                                        >
                                            <div className="relative">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.services.includes(service)}
                                                    onChange={() => handleServiceToggle(service)}
                                                    className="peer sr-only"
                                                />
                                                <div className="size-5 border-2 border-slate-600 rounded peer-checked:bg-pink-600 peer-checked:border-pink-600 transition-colors flex items-center justify-center">
                                                    <svg className="size-3 text-white hidden peer-checked:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                            </div>
                                            <span className="text-slate-300 group-hover:text-white transition-colors">
                                                {service}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Submit button */}
                            <button
                                type="submit"
                                className="w-full py-3.5 bg-pink-600 hover:bg-pink-700 active:scale-[0.98] text-white font-semibold rounded-lg transition-all shadow-lg shadow-pink-900/30"
                            >
                                Get started
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
