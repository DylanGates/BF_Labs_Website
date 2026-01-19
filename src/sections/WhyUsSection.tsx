'use client'
import { motion } from "motion/react";
import { Zap, TrendingUp, Download, Star } from "lucide-react";

export default function WhyUsSection() {
    const stats = [
        {
            icon: <Zap className="size-6" />,
            number: "400+",
            label: "Projects completed",
            color: "from-purple-400 to-purple-600"
        },
        {
            icon: <TrendingUp className="size-6" />,
            number: "600%",
            label: "Return on investment",
            color: "from-blue-400 to-blue-600"
        },
        {
            icon: <Download className="size-6" />,
            number: "10k",
            label: "Global downloads",
            color: "from-purple-400 to-purple-600"
        },
        {
            icon: <Star className="size-6" />,
            number: "200+",
            label: "5-star reviews",
            color: "from-blue-400 to-blue-600"
        }
    ];

    return (
        <div id="why-us" className="px-4 md:px-16 lg:px-24 xl:px-32 py-20 md:py-32">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left side - Content */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <motion.h2 
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1, duration: 0.5 }}
                        >
                            Build something great
                        </motion.h2>
                        <motion.p 
                            className="text-slate-400 text-lg mb-8 max-w-md"
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                        >
                            Everything you need to build modern UI and great products.
                        </motion.p>
                        <motion.div 
                            className="flex flex-wrap gap-4"
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                        >
                            <button className="px-8 py-3 border-2 border-slate-700 hover:border-blue-600 text-slate-300 hover:text-white rounded-lg font-semibold transition-all">
                                Demo
                            </button>
                            <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-lg font-semibold transition-all shadow-lg shadow-blue-900/30">
                                Get started
                            </button>
                        </motion.div>
                    </motion.div>

                    {/* Right side - Stats Grid */}
                    <motion.div 
                        className="grid grid-cols-2 gap-6"
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="bg-slate-950/50 border border-slate-800 rounded-2xl p-6 hover:border-blue-600/50 transition-all group"
                                initial={{ y: 40, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + index * 0.1, type: "spring", stiffness: 280, damping: 70 }}
                            >
                                {/* Icon */}
                                <div className={`size-12 bg-linear-to-br ${stat.color} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-blue-900/20`}>
                                    {stat.icon}
                                </div>

                                {/* Number */}
                                <div className={`text-4xl font-bold bg-linear-to-r ${stat.color} text-transparent bg-clip-text mb-1`}>
                                    {stat.number}
                                </div>

                                {/* Label */}
                                <div className="text-slate-400 text-sm">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
