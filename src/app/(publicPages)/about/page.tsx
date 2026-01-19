'use client'
import { motion } from "motion/react";
import { Twitter, Linkedin, Globe } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
    const teamMembers = [
        {
            name: "Olivia Hester",
            role: "Founder & CEO",
            description: "Former co-founder of Opendoor. Early staff at Spotify and Clearbit.",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
            socials: { twitter: "#", linkedin: "#", website: "#" }
        },
        {
            name: "Rich Wilson",
            role: "Engineering Manager",
            description: "Lead engineering teams at Figma, Pitch, and Protocol Labs.",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
            socials: { twitter: "#", linkedin: "#", website: "#" }
        },
        {
            name: "Annie Stanley",
            role: "Product Manager",
            description: "Former PM for Linear, Lambda School. Keen surfer.",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
            socials: { twitter: "#", linkedin: "#", website: "#" }
        },
        {
            name: "Johnny Bell",
            role: "Frontend Developer",
            description: "Former frontend dev for Linear, Coinbase, and Postscript.",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
            socials: { twitter: "#", linkedin: "#", website: "#" }
        },
        {
            name: "Mia Ward",
            role: "Backend Developer",
            description: "Lead backend dev at Clearbit. Former Clearbit and Loom.",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
            socials: { twitter: "#", linkedin: "#", website: "#" }
        },
        {
            name: "Archie Young",
            role: "Product Designer",
            description: "Founding design team at Figma. Former Pleo, Stripe, and Tile.",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
            socials: { twitter: "#", linkedin: "#", website: "#" }
        },
    ];

    const reviews = [
        {
            quote: "We've been using this product to kick start every new project and can't imagine working without it.",
            author: "Sienna Hewitt",
            role: "Project Manager",
            company: "Warpspeed",
            companyLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
            avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
            verified: true
        },
        {
            quote: "This product has become an essential part of our design process. It speeds up our workflow and ensures every project starts with a solid foundation.",
            author: "Caitlyn King",
            role: "COO",
            company: "OdeoLabs",
            companyLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
            verified: true
        },
        {
            quote: "Every project starts with this tool, and it's made a huge difference in our output. It's a game-changer for our design team.",
            author: "Oily Schroeder",
            role: "Designer",
            company: "Nietzsche",
            companyLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
            avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
            verified: true
        },
        {
            quote: "Using this product has streamlined our entire design process. It's an invaluable part of our studio!",
            author: "Riley O'Moore",
            role: "Design Engineer",
            company: "QuartzAI",
            companyLogo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
            avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
            verified: true
        },
    ];

    return (
        <div className="min-h-screen pt-32 pb-20 px-4 md:px-16 lg:px-24 xl:px-32">
            {/* Team Section */}
            <motion.div 
                className="mb-32"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                <div className="text-center mb-16">
                    <motion.h2 
                        className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                    >
                        Meet our team
                    </motion.h2>
                    <motion.p 
                        className="text-slate-400 text-lg max-w-3xl mx-auto mb-8"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        Our philosophy is simple—hire a team of diverse, passionate people and foster a culture that empowers you to do your best work.
                    </motion.p>
                    <motion.div 
                        className="flex justify-center gap-4"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                    >
                        <button className="px-6 py-2.5 border border-slate-700 hover:border-pink-600 text-slate-300 hover:text-white rounded-lg font-medium transition-colors">
                            Read our principles
                        </button>
                        <button className="px-6 py-2.5 bg-pink-600 hover:bg-pink-700 text-white rounded-lg font-medium transition-colors">
                            We're hiring
                        </button>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={member.name}
                            className="group relative bg-slate-950/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-pink-600/50 transition-all"
                            initial={{ y: 80, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 + index * 0.1, type: "spring", stiffness: 280, damping: 70 }}
                        >
                            <div className="aspect-4/3 relative overflow-hidden">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>
                                
                                {/* Member info overlay */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                                    <p className="text-pink-400 text-sm font-medium mb-2">{member.role}</p>
                                    <p className="text-slate-300 text-sm mb-4">{member.description}</p>
                                    
                                    {/* Social links */}
                                    <div className="flex gap-3">
                                        <a href={member.socials.twitter} className="size-8 flex items-center justify-center bg-white/10 hover:bg-pink-600 rounded-lg backdrop-blur-sm transition-colors">
                                            <Twitter className="size-4" />
                                        </a>
                                        <a href={member.socials.linkedin} className="size-8 flex items-center justify-center bg-white/10 hover:bg-pink-600 rounded-lg backdrop-blur-sm transition-colors">
                                            <Linkedin className="size-4" />
                                        </a>
                                        <a href={member.socials.website} className="size-8 flex items-center justify-center bg-white/10 hover:bg-pink-600 rounded-lg backdrop-blur-sm transition-colors">
                                            <Globe className="size-4" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Reviews Section */}
            <motion.div
                initial={{ y: 80, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 280, damping: 70 }}
            >
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        Our reviews
                    </h2>
                    <p className="text-slate-400 text-lg">
                        Hear first-hand from our incredible community of customers.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            className="bg-slate-950/50 border border-slate-800 rounded-2xl p-8 hover:border-pink-600/50 transition-colors"
                            initial={{ y: 60, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, type: "spring", stiffness: 280, damping: 70 }}
                        >
                            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                                "{review.quote}"
                            </p>
                            
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="relative size-12 rounded-full overflow-hidden">
                                        <Image
                                            src={review.avatar}
                                            alt={review.author}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-semibold text-white">{review.author}</p>
                                            {review.verified && (
                                                <svg className="size-4 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                                                </svg>
                                            )}
                                        </div>
                                        <p className="text-sm text-slate-400">{review.role}, {review.company}</p>
                                    </div>
                                </div>
                                
                                <div className="relative size-10 rounded-lg overflow-hidden bg-slate-800">
                                    <Image
                                        src={review.companyLogo}
                                        alt={review.company}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
