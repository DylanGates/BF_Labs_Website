'use client'
import { motion } from "motion/react";
import { CheckCircle2, Rocket, Zap, Shield, TrendingUp, ArrowRight } from "lucide-react";

export default function CTASection() {
    const features = [
        { icon: <Zap className="size-5" />, text: "Lightning-fast setup in under 10 minutes" },
        { icon: <Shield className="size-5" />, text: "Enterprise-grade security & compliance" },
        { icon: <TrendingUp className="size-5" />, text: "Proven to increase productivity by 3x" },
    ];

    const benefits = [
        "30-day money-back guarantee",
        "24/7 priority customer support",
        "Free onboarding & training",
        "Regular feature updates included",
        "Cancel anytime, no questions asked",
        "Dedicated success manager",
    ];

    return (
        <div className="px-4 md:px-16 lg:px-24 xl:px-32 mt-40 mb-20">
            <div className="relative max-w-6xl mx-auto">
                {/* Background gradient blurs */}
                <div className="absolute -z-10 size-[500px] -top-40 -right-20 bg-pink-500/30 blur-[200px] rounded-full"></div>
                <div className="absolute -z-10 size-[400px] -bottom-40 -left-20 bg-pink-600/20 blur-[180px] rounded-full"></div>

                <motion.div 
                    className="relative bg-gradient-to-br from-pink-900/40 via-pink-950/60 to-slate-950/80 rounded-3xl p-8 md:p-12 lg:p-16 border border-pink-900/50 backdrop-blur-sm overflow-hidden"
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-pink-600/10 rounded-full blur-3xl"></div>

                    <div className="relative z-10">
                        {/* Badge */}
                        <motion.div 
                            className="inline-flex items-center gap-2 px-4 py-2 bg-pink-600/20 border border-pink-500/30 rounded-full mb-6"
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1, type: "spring", stiffness: 280, damping: 70 }}
                        >
                            <Rocket className="size-4 text-pink-400" />
                            <span className="text-sm text-pink-200 font-medium">Join 10,000+ happy customers</span>
                        </motion.div>

                        {/* Main heading */}
                        <motion.h2 
                            className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-white via-pink-100 to-pink-300 text-transparent bg-clip-text mb-6 max-w-3xl"
                            initial={{ y: 80, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                        >
                            Ready to transform your workflow?
                        </motion.h2>

                        {/* Subheading */}
                        <motion.p 
                            className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl"
                            initial={{ y: 80, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 70, mass: 1 }}
                        >
                            Start your free 30-day trial today. No credit card required. No setup fees. 
                            Experience the difference that thousands of teams already trust.
                        </motion.p>

                        {/* Key features grid */}
                        <motion.div 
                            className="grid md:grid-cols-3 gap-6 mb-12"
                            initial={{ y: 80, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                        >
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3 bg-pink-950/30 border border-pink-900/30 rounded-xl p-4 backdrop-blur-sm">
                                    <div className="text-pink-400">
                                        {feature.icon}
                                    </div>
                                    <p className="text-slate-200 text-sm font-medium">{feature.text}</p>
                                </div>
                            ))}
                        </motion.div>

                        {/* CTA buttons */}
                        <motion.div 
                            className="flex flex-col sm:flex-row gap-4 mb-12"
                            initial={{ y: 80, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                        >
                            <button className="group px-8 py-4 bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-700 hover:to-pink-800 text-white rounded-full text-base font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-pink-900/50 hover:shadow-xl hover:shadow-pink-900/70 active:scale-95">
                                Start Free Trial
                                <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="px-8 py-4 bg-transparent border-2 border-pink-600 hover:bg-pink-600/10 text-pink-100 rounded-full text-base font-semibold transition-all duration-300 active:scale-95">
                                Schedule a Demo
                            </button>
                        </motion.div>

                        {/* Benefits list */}
                        <motion.div 
                            className="border-t border-pink-900/30 pt-8"
                            initial={{ y: 80, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 70, mass: 1 }}
                        >
                            <p className="text-slate-400 text-sm mb-4 font-medium">What's included in your trial:</p>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                {benefits.map((benefit, index) => (
                                    <motion.div 
                                        key={index} 
                                        className="flex items-center gap-2 text-slate-300"
                                        initial={{ x: -20, opacity: 0 }}
                                        whileInView={{ x: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.7 + index * 0.05, duration: 0.4 }}
                                    >
                                        <CheckCircle2 className="size-5 text-pink-500 flex-shrink-0" />
                                        <span className="text-sm">{benefit}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Trust indicators */}
                        <motion.div 
                            className="mt-10 text-center"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8, duration: 0.6 }}
                        >
                            <p className="text-slate-400 text-sm">
                                Trusted by companies at <span className="text-pink-400 font-semibold">Google</span>, 
                                <span className="text-pink-400 font-semibold"> Microsoft</span>, and 
                                <span className="text-pink-400 font-semibold"> Amazon</span>
                            </p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}