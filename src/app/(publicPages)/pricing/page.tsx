'use client'
import { motion } from "motion/react";
import { Check, Minus } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function PricingPage() {
    const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');

    const pricingPlans = [
        {
            name: "Basic plan",
            badge: "Popular",
            monthlyPrice: 10,
            annualPrice: 8,
            description: "Our most popular plan",
            features: [
                { text: "Access to basic features", included: true, isHeader: false },
                { text: "Basic reporting and analytics", included: true, isHeader: false },
                { text: "Up to 10 individual users", included: true, isHeader: false },
                { text: "20 GB individual data", included: true, isHeader: false },
                { text: "Basic chat and email support", included: true, isHeader: false },
                { text: "Advanced custom fields", included: false, isHeader: false },
                { text: "Unlimited individual users", included: false, isHeader: false },
            ]
        },
        {
            name: "Business plan",
            badge: null,
            monthlyPrice: 20,
            annualPrice: 16,
            description: "Growing teams up to 20 users.",
            features: [
                { text: "Everything in Basic plus...", included: true, isHeader: true },
                { text: "200+ integrations", included: true, isHeader: false },
                { text: "Advanced reporting and analytics", included: true, isHeader: false },
                { text: "Up to 20 individual users", included: true, isHeader: false },
                { text: "40 GB individual data", included: true, isHeader: false },
                { text: "Priority chat and email support", included: true, isHeader: false },
                { text: "Advanced custom fields", included: false, isHeader: false },
            ]
        },
        {
            name: "Enterprise plan",
            badge: null,
            monthlyPrice: 40,
            annualPrice: 32,
            description: "Advanced features + unlimited users.",
            features: [
                { text: "Everything in Business plus...", included: true, isHeader: true },
                { text: "Advanced custom fields", included: true, isHeader: false },
                { text: "Audit log and data history", included: true, isHeader: false },
                { text: "Unlimited individual users", included: true, isHeader: false },
                { text: "Unlimited individual data", included: true, isHeader: false },
                { text: "Personalized + priority service", included: true, isHeader: false },
            ]
        },
    ];

    const faqs = [
        {
            question: "Is there a free trial available?",
            answer: "Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible."
        },
        {
            question: "Can I change my plan later?",
            answer: "Of course! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
        },
        {
            question: "What is your cancellation policy?",
            answer: "You can cancel your subscription at any time. If you cancel, you'll have access until the end of your billing period. No questions asked, no fees."
        },
        {
            question: "Can other info be added to an invoice?",
            answer: "Yes, you can add additional information to your invoices such as company name, VAT number, and billing address from your account settings."
        },
        {
            question: "How does billing work?",
            answer: "We bill you at the beginning of each billing cycle. You'll receive an invoice via email. All major credit cards and payment methods are accepted."
        },
        {
            question: "How do I change my account email?",
            answer: "You can change your account email in your account settings. We'll send a verification email to your new address to confirm the change."
        },
    ];

    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <div className="min-h-screen pt-32 pb-20 px-4 md:px-16 lg:px-24 xl:px-32">
            {/* Header */}
            <motion.div 
                className="text-center mb-16"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                <motion.p 
                    className="text-blue-500 font-semibold mb-3"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                >
                    Pricing
                </motion.p>
                <motion.h1 
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    Simple, transparent pricing
                </motion.h1>
                <motion.p 
                    className="text-slate-400 text-lg max-w-2xl mx-auto"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                >
                    We believe our product should be accessible to all companies, no matter the size.
                </motion.p>
            </motion.div>

            {/* Billing toggle */}
            <motion.div 
                className="flex justify-center mb-16"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
            >
                <div className="inline-flex bg-slate-900/50 border border-slate-800 rounded-lg p-1">
                    <button
                        onClick={() => setBillingPeriod('monthly')}
                        className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                            billingPeriod === 'monthly'
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-400 hover:text-white'
                        }`}
                    >
                        Monthly billing
                    </button>
                    <button
                        onClick={() => setBillingPeriod('annual')}
                        className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                            billingPeriod === 'annual'
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-400 hover:text-white'
                        }`}
                    >
                        Annual billing
                    </button>
                </div>
            </motion.div>

            {/* Pricing cards */}
            <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto mb-32">
                {pricingPlans.map((plan, index) => (
                    <motion.div
                        key={plan.name}
                        className={`relative bg-slate-950/50 border ${
                            plan.badge ? 'border-blue-600' : 'border-slate-800'
                        } rounded-2xl p-8 hover:border-blue-600/50 transition-colors`}
                        initial={{ y: 80, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1, type: "spring", stiffness: 280, damping: 70 }}
                    >
                        {plan.badge && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                <span className="px-4 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                                    {plan.badge}
                                </span>
                            </div>
                        )}

                        <div className="mb-6">
                            <h3 className="text-blue-500 font-semibold text-lg mb-4">{plan.name}</h3>
                            <div className="flex items-baseline gap-1 mb-2">
                                <span className="text-5xl font-bold text-white">
                                    ${billingPeriod === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                                </span>
                                <span className="text-slate-400">per month</span>
                            </div>
                            <p className="text-slate-400 text-sm">{plan.description}</p>
                        </div>

                        <div className="space-y-3 mb-8">
                            <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors">
                                Get started
                            </button>
                            <button className="w-full py-3 border border-slate-700 hover:border-blue-600 text-slate-300 hover:text-white rounded-lg font-semibold transition-colors">
                                Chat to sales
                            </button>
                        </div>

                        <div className="border-t border-slate-800 pt-6">
                            <p className="text-xs font-semibold text-slate-400 mb-4 uppercase tracking-wider">Features</p>
                            <ul className="space-y-3">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        {feature.isHeader ? (
                                            <span className="text-sm text-slate-300 font-medium">{feature.text}</span>
                                        ) : (
                                            <>
                                                {feature.included ? (
                                                    <Check className="size-5 text-blue-500 shrink-0 mt-0.5" />
                                                ) : (
                                                    <Minus className="size-5 text-slate-600 shrink-0 mt-0.5" />
                                                )}
                                                <span className={`text-sm ${feature.included ? 'text-slate-300' : 'text-slate-500'}`}>
                                                    {feature.text}
                                                </span>
                                            </>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* FAQ Section */}
            <motion.div 
                className="max-w-3xl mx-auto"
                initial={{ y: 80, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 280, damping: 70 }}
            >
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Frequently asked questions
                    </h2>
                    <p className="text-slate-400">
                        Everything you need to know about the product and billing.
                    </p>
                </div>

                <div className="space-y-4 mb-16">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/30"
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.4 }}
                        >
                            <button
                                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-900/30 transition-colors"
                            >
                                <span className="font-medium text-white pr-4">{faq.question}</span>
                                <div className={`size-6 rounded-full border border-slate-600 flex items-center justify-center shrink-0 transition-transform ${
                                    openFaq === index ? 'rotate-45' : ''
                                }`}>
                                    <div className="text-slate-400">+</div>
                                </div>
                            </button>
                            <div className={`overflow-hidden transition-all duration-300 ${
                                openFaq === index ? 'max-h-96' : 'max-h-0'
                            }`}>
                                <div className="px-6 pb-5 text-slate-400">
                                    {faq.answer}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Contact section */}
                <motion.div 
                    className="text-center bg-slate-950/50 border border-slate-800 rounded-2xl p-8"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <div className="flex justify-center mb-4 -space-x-2">
                        <div className="size-12 rounded-full bg-linear-to-br from-blue-400 to-blue-600 border-2 border-slate-950"></div>
                        <div className="size-12 rounded-full bg-linear-to-br from-purple-400 to-purple-600 border-2 border-slate-950"></div>
                        <div className="size-12 rounded-full bg-linear-to-br from-blue-400 to-blue-600 border-2 border-slate-950"></div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Still have questions?</h3>
                    <p className="text-slate-400 mb-6">
                        Can't find the answer you're looking for? Please chat to our friendly team.
                    </p>
                    <Link href="/" className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors">
                        Get in touch
                    </Link>
                </motion.div>
            </motion.div>
        </div>
    );
}
