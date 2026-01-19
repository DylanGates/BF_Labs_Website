'use client'
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function HowItWorksSection() {
    const steps = [
        {
            number: "01",
            title: "Sign up in seconds",
            description: "Create your account with just an email. No credit card required for your 30-day free trial.",
            icon: "✨"
        },
        {
            number: "02",
            title: "Customize your workspace",
            description: "Set up your profile, invite team members, and configure settings to match your workflow.",
            icon: "🎯"
        },
        {
            number: "03",
            title: "Start collaborating",
            description: "Begin working with your team immediately. Our intuitive interface requires zero training.",
            icon: "🚀"
        },
        {
            number: "04",
            title: "Scale and grow",
            description: "As your needs evolve, easily upgrade and add features without disrupting your workflow.",
            icon: "📈"
        }
    ];

    return (
        <div id="how-it-works" className="px-4 md:px-16 lg:px-24 xl:px-32 py-20 md:py-32">
            <div className="max-w-7xl mx-auto">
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
                        How it works
                    </motion.p>
                    <motion.h2 
                        className="text-4xl md:text-5xl font-bold text-white mb-4"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        Get started in 4 simple steps
                    </motion.h2>
                    <motion.p 
                        className="text-slate-400 text-lg max-w-2xl mx-auto"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                    >
                        From signup to full productivity in minutes. We've streamlined the onboarding process so you can focus on what matters.
                    </motion.p>
                </motion.div>

                {/* Steps Grid */}
                <div className="relative">
                    {/* Connection line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-linear-to-r from-blue-600/0 via-blue-600/50 to-blue-600/0 -translate-y-1/2"></div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                className="relative bg-slate-950/50 border border-slate-800 rounded-2xl p-8 hover:border-blue-600/50 transition-all group"
                                initial={{ y: 80, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15, type: "spring", stiffness: 280, damping: 70 }}
                            >
                                {/* Step number badge */}
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 size-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg shadow-blue-900/50">
                                    {step.number}
                                </div>

                                {/* Icon */}
                                <div className="text-5xl mb-6 mt-4 text-center group-hover:scale-110 transition-transform">
                                    {step.icon}
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-white mb-3 text-center group-hover:text-blue-400 transition-colors">
                                    {step.title}
                                </h3>
                                <p className="text-slate-400 text-center leading-relaxed text-sm">
                                    {step.description}
                                </p>

                                {/* Check icon */}
                                <div className="mt-6 flex justify-center">
                                    <CheckCircle2 className="size-6 text-blue-500" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Bottom CTA */}
                <motion.div 
                    className="mt-16 text-center"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                >
                    <p className="text-slate-400 mb-6">
                        Ready to get started? Join thousands of happy users today.
                    </p>
                    <button className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-lg font-semibold transition-all shadow-lg shadow-blue-900/30">
                        Start your free trial
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
