'use client'
import { motion } from "motion/react";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function FAQPage() {
    const faqs = [
        {
            question: "Is there a free trial available?",
            answer: "Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible."
        },
        {
            question: "Can I change my plan later?",
            answer: "Of course! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle, and we'll prorate any differences."
        },
        {
            question: "What is your cancellation policy?",
            answer: "You can cancel your subscription at any time from your account settings. If you cancel, you'll have access until the end of your billing period. No questions asked, no hidden fees."
        },
        {
            question: "Can other info be added to an invoice?",
            answer: "Yes, you can add additional information to your invoices such as company name, VAT number, billing address, and purchase order numbers from your account settings."
        },
        {
            question: "How does billing work?",
            answer: "We bill you at the beginning of each billing cycle. You'll receive an invoice via email. All major credit cards and payment methods are accepted, and your billing is secure and PCI-compliant."
        },
        {
            question: "How do I change my account email?",
            answer: "You can change your account email in your account settings under 'Profile'. We'll send a verification email to your new address to confirm the change before it takes effect."
        },
        {
            question: "What payment methods do you accept?",
            answer: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and for enterprise plans, we also offer wire transfers and custom invoicing."
        },
        {
            question: "Do you offer discounts for non-profits or educational institutions?",
            answer: "Yes! We offer special pricing for non-profit organizations and educational institutions. Please contact our sales team to learn more about our discount programs."
        },
        {
            question: "Is my data secure?",
            answer: "Absolutely. We use enterprise-grade encryption, regular security audits, and comply with GDPR, SOC 2, and other industry standards. Your data is stored in secure, redundant data centers."
        },
        {
            question: "Can I export my data?",
            answer: "Yes, you can export all your data at any time in common formats like CSV, JSON, or PDF. We believe your data belongs to you, and we make it easy to take it with you."
        },
        {
            question: "What kind of support do you offer?",
            answer: "We offer 24/7 email support for all plans. Business and Enterprise plans also include priority chat support, phone support, and a dedicated account manager."
        },
        {
            question: "Do you have an API?",
            answer: "Yes! We have a comprehensive RESTful API with detailed documentation. All plans include API access, with higher rate limits for Business and Enterprise tiers."
        },
    ];

    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <div className="min-h-screen pt-32 pb-20 px-4 md:px-16 lg:px-24 xl:px-32">
            {/* Header */}
            <motion.div 
                className="text-center mb-16 max-w-3xl mx-auto"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                <motion.h1 
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                >
                    Frequently asked questions
                </motion.h1>
                <motion.p 
                    className="text-slate-400 text-lg"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    Everything you need to know about the product and billing.
                </motion.p>
            </motion.div>

            {/* FAQ Accordion */}
            <div className="max-w-3xl mx-auto mb-20">
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/30 backdrop-blur-sm hover:border-pink-600/50 transition-colors"
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 + index * 0.05, duration: 0.4 }}
                        >
                            <button
                                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-900/30 transition-colors group"
                            >
                                <span className="font-medium text-white pr-4 group-hover:text-pink-400 transition-colors">
                                    {faq.question}
                                </span>
                                <div className={`size-6 rounded-full border border-slate-600 flex items-center justify-center shrink-0 transition-all group-hover:border-pink-600 ${
                                    openFaq === index ? 'bg-pink-600 border-pink-600' : ''
                                }`}>
                                    <ChevronDown className={`size-4 text-slate-400 transition-transform ${
                                        openFaq === index ? 'rotate-180 text-white' : ''
                                    }`} />
                                </div>
                            </button>
                            <div className={`overflow-hidden transition-all duration-300 ${
                                openFaq === index ? 'max-h-96' : 'max-h-0'
                            }`}>
                                <div className="px-6 pb-5 text-slate-400 leading-relaxed border-t border-slate-800/50 pt-4">
                                    {faq.answer}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Contact section */}
            <motion.div 
                className="max-w-2xl mx-auto text-center bg-slate-950/50 border border-slate-800 rounded-2xl p-10"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
            >
                <div className="flex justify-center mb-6 -space-x-2">
                    <div className="size-14 rounded-full bg-linear-to-br from-pink-400 to-pink-600 border-2 border-slate-950 flex items-center justify-center">
                        <svg className="size-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                    <div className="size-14 rounded-full bg-linear-to-br from-purple-400 to-purple-600 border-2 border-slate-950 flex items-center justify-center">
                        <svg className="size-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                    <div className="size-14 rounded-full bg-linear-to-br from-blue-400 to-blue-600 border-2 border-slate-950 flex items-center justify-center">
                        <svg className="size-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Still have questions?</h3>
                <p className="text-slate-400 mb-8 text-lg">
                    Can't find the answer you're looking for? Please chat to our friendly team.
                </p>
                <Link 
                    href="/" 
                    className="inline-block px-8 py-3.5 bg-pink-600 hover:bg-pink-700 active:scale-95 text-white rounded-lg font-semibold transition-all shadow-lg shadow-pink-900/30"
                >
                    Get in touch
                </Link>
            </motion.div>
        </div>
    );
}
