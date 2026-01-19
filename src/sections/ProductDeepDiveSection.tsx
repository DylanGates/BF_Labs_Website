'use client'
import { motion } from "motion/react";
import { Zap, Shield, Globe, BarChart3, Users, Clock } from "lucide-react";
import Image from "next/image";

export default function ProductDeepDiveSection() {
    const features = [
        {
            icon: <Zap className="size-6" />,
            title: "Lightning Fast",
            description: "Load times under 100ms. Optimized for speed and performance across all devices.",
            stat: "10x faster"
        },
        {
            icon: <Shield className="size-6" />,
            title: "Enterprise Security",
            description: "Bank-level encryption, SOC 2 certified, and GDPR compliant. Your data is always safe.",
            stat: "99.9% uptime"
        },
        {
            icon: <Globe className="size-6" />,
            title: "Global CDN",
            description: "Distributed across 50+ data centers worldwide for optimal performance anywhere.",
            stat: "50+ regions"
        },
        {
            icon: <BarChart3 className="size-6" />,
            title: "Real-time Analytics",
            description: "Track every metric that matters with live dashboards and custom reports.",
            stat: "Live insights"
        },
        {
            icon: <Users className="size-6" />,
            title: "Team Collaboration",
            description: "Work together seamlessly with real-time updates, comments, and version control.",
            stat: "Unlimited users"
        },
        {
            icon: <Clock className="size-6" />,
            title: "Automated Workflows",
            description: "Save hours every week with intelligent automation and smart integrations.",
            stat: "10+ hrs saved"
        }
    ];

    return (
        <div id="product" className="px-4 md:px-16 lg:px-24 xl:px-32 py-20 md:py-32 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px]"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[200px]"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <motion.div 
                    className="text-center mb-20"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.p 
                        className="text-blue-500 font-semibold mb-3"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                    >
                        Product Deep Dive
                    </motion.p>
                    <motion.h2 
                        className="text-4xl md:text-5xl font-bold text-white mb-4"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        Powerful features, beautifully simple
                    </motion.h2>
                    <motion.p 
                        className="text-slate-400 text-lg max-w-2xl mx-auto"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                    >
                        Everything you need to scale your business, work smarter, and deliver exceptional results. Built for teams of all sizes.
                    </motion.p>
                </motion.div>

                {/* Product showcase image */}
                <motion.div 
                    className="mb-20 relative"
                    initial={{ y: 80, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 240, damping: 70 }}
                >
                    <div className="relative bg-slate-950/50 border border-slate-800 rounded-3xl p-4 backdrop-blur-sm">
                        <div className="aspect-video bg-linear-to-br from-slate-900 to-slate-950 rounded-2xl flex items-center justify-center overflow-hidden relative">
                            {/* Placeholder for product screenshot */}
                            <div className="absolute inset-0 bg-linear-to-br from-blue-500/20 to-purple-500/20"></div>
                            <div className="relative z-10 text-center p-8">
                                <div className="size-20 mx-auto mb-4 bg-blue-600 rounded-2xl flex items-center justify-center">
                                    <Zap className="size-10 text-white" />
                                </div>
                                <p className="text-slate-400 text-sm">Product Preview</p>
                                <p className="text-white font-semibold mt-2">Your product screenshot here</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            className="bg-slate-950/50 border border-slate-800 rounded-2xl p-8 hover:border-blue-600/50 transition-all group"
                            initial={{ y: 60, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, type: "spring", stiffness: 280, damping: 70 }}
                        >
                            {/* Icon */}
                            <div className="size-14 bg-blue-600/10 border border-blue-600/20 rounded-xl flex items-center justify-center text-blue-500 mb-6 group-hover:bg-blue-600/20 transition-colors">
                                {feature.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-slate-400 leading-relaxed mb-4 text-sm">
                                {feature.description}
                            </p>

                            {/* Stat */}
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-950/30 border border-blue-900/30 rounded-full">
                                <div className="size-2 bg-blue-500 rounded-full animate-pulse"></div>
                                <span className="text-blue-400 text-xs font-semibold">{feature.stat}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom info */}
                <motion.div 
                    className="mt-20 bg-slate-950/50 border border-slate-800 rounded-2xl p-8 md:p-12 text-center"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                >
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                        Want to see it in action?
                    </h3>
                    <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
                        Book a personalized demo with our team and discover how our platform can transform your workflow.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-lg font-semibold transition-all shadow-lg shadow-blue-900/30">
                            Schedule a demo
                        </button>
                        <button className="px-8 py-3.5 border-2 border-slate-700 hover:border-blue-600 text-slate-300 hover:text-white rounded-lg font-semibold transition-all">
                            Watch video tour
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
