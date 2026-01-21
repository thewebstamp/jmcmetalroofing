'use client';

import { motion } from 'framer-motion';
import { Award, Shield, Clock, Trophy, CheckCircle, Zap, ThermometerSun, Droplets, Users, BadgeCheck } from 'lucide-react';
import { useState } from 'react';

const whyChooseUs = [
    {
        id: 1,
        title: 'Metal Roofing Specialists',
        description: 'Focused exclusively on metal roofing installation, repair, and supply with expert knowledge of all systems.',
        icon: Trophy,
        stats: 'Experts',
        color: 'from-blue-700 to-blue-800',
        delay: 0.1
    },
    {
        id: 2,
        title: 'Licensed & Insured Protection',
        description: 'Fully licensed roofing contractor with comprehensive insurance for complete project protection and peace of mind.',
        icon: Shield,
        stats: '100% Insured',
        color: 'from-amber-600 to-amber-700',
        delay: 0.2
    },
    {
        id: 3,
        title: 'Phoenix Climate Experts',
        description: 'Deep understanding of Arizona\'s extreme weather and how to install metal roofs that withstand heat, monsoons, and UV exposure.',
        icon: ThermometerSun,
        stats: 'Local Knowledge',
        color: 'from-blue-600 to-blue-700',
        delay: 0.3
    },
    {
        id: 4,
        title: 'Energy-Efficient Solutions',
        description: 'Metal roofs reflect solar heat, reducing cooling costs by up to 40% in Phoenix\'s hot climate.',
        icon: Zap,
        stats: 'Energy Savings',
        color: 'from-amber-500 to-amber-600',
        delay: 0.4
    },
    {
        id: 5,
        title: 'Timely Project Completion',
        description: 'Efficient installation processes with minimal disruption. Most residential roofs completed in 1-3 days.',
        icon: Clock,
        stats: 'Fast Installation',
        color: 'from-blue-800 to-blue-900',
        delay: 0.5
    },
    {
        id: 6,
        title: '50+ Year Durability',
        description: 'Metal roofs last 2-3 times longer than traditional roofing with warranties that outlast asphalt shingles.',
        icon: Award,
        stats: 'Long-Lasting',
        color: 'from-amber-700 to-amber-800',
        delay: 0.6
    }
];

export default function WhyChooseUs() {
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);

    return (
        <section className="relative overflow-hidden py-20 lg:py-28">
            {/* Section Background Image - NOT fixed */}
            <div className="absolute inset-0 z-0">
                {/* Background Image */}
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'url(/images/backg.jpeg)',
                        backgroundSize: 'auto',
                        backgroundRepeat: 'repeat',
                        backgroundPosition: 'center',
                    }}
                />

                {/* Dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-linear-to-b from-gray-900/90 via-gray-900/85 to-gray-900/90" />

                {/* Additional gradient accents */}
                <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-b from-blue-900/50 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-blue-900/50 to-transparent" />
            </div>

            {/* Subtle geometric patterns over the image */}
            <div className="absolute inset-0 z-0 overflow-hidden opacity-10">
                <div className="absolute -top-20 -right-20 w-64 h-64 md:w-96 md:h-96 rounded-full bg-linear-to-bl from-blue-700/20 via-transparent to-transparent blur-3xl" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 md:w-96 md:h-96 rounded-full bg-linear-to-tr from-amber-600/20 via-transparent to-transparent blur-3xl" />
            </div>

            {/* Content Container */}
            <div className="relative z-10">
                <div className="section-padding">
                    <div className="container-custom">
                        {/* Section Header */}
                        <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700/20 backdrop-blur-sm rounded-full mb-3 border border-blue-600/30"
                            >
                                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                                <span className="text-sm font-semibold text-blue-200">Why &nbsp;Choose &nbsp;JMC</span>
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-3xl sm:text-4xl lg:text-5xl font-bold font-body text-white mb-5"
                            >
                                The <span className="text-blue-400">JMC Metal Roofing</span> Advantage
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-xl md:text-2xl lg:text-[26px] font-body font-light text-gray-200"
                            >
                                Experience superior metal roofing solutions built for Arizona&apos;s climate with unmatched durability and energy efficiency
                            </motion.p>
                        </div>

                        {/* Why Choose Us Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-10">
                            {whyChooseUs.map((item) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: item.delay }}
                                    onMouseEnter={() => setHoveredCard(item.id)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                    className="group relative"
                                >
                                    {/* Main Card with Glass Morphism */}
                                    <div className="relative h-full bg-gray-900/40 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/10 hover:border-blue-500/50 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10">
                                        {/* Animated Background Gradient */}
                                        <div className={`absolute inset-0 bg-linear-to-br ${item.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

                                        {/* Content */}
                                        <div className="relative p-6 lg:p-8">
                                            {/* Icon Container */}
                                            <div className="mb-5 lg:mb-6">
                                                <div className="relative">
                                                    <div className={`absolute inset-0 bg-linear-to-br ${item.color} opacity-30 blur-xl rounded-full`} />
                                                    <div className={`relative w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-linear-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                                                        <item.icon className="w-7 h-7 lg:w-8 lg:h-8 text-white" />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Stats Badge */}
                                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm mb-4">
                                                <span className="text-sm font-semibold text-amber-300">{item.stats}</span>
                                            </div>

                                            {/* Title & Description */}
                                            <h3 className="text-xl lg:text-2xl font-bold font-body text-white mb-3 group-hover:text-blue-300 transition-colors duration-300">
                                                {item.title}
                                            </h3>
                                            <p className="text-gray-200 text-lg font-body font-light lg:text-[21px] leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>

                                        {/* Bottom Border Effect */}
                                        <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                    </div>

                                    {/* Glow Effect */}
                                    <div className={`absolute -inset-1 bg-linear-to-br ${item.color} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500 -z-10`} />
                                </motion.div>
                            ))}
                        </div>

                        {/* Additional Benefits */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12 lg:mb-16">
                            {[
                                {
                                    icon: Droplets,
                                    title: 'Water & Fire Resistant',
                                    description: 'Metal roofs won\'t absorb water and are Class A fire-rated for maximum protection'
                                },
                                {
                                    icon: BadgeCheck,
                                    title: 'Manufacturer Certified',
                                    description: 'Certified installer for leading metal roofing brands with extended warranty options'
                                },
                                {
                                    icon: Users,
                                    title: 'Personalized Service',
                                    description: 'Direct communication with owners and dedicated project managers for each job'
                                },
                                {
                                    icon: CheckCircle,
                                    title: 'Free Estimates & Consultations',
                                    description: 'Comprehensive assessments with transparent pricing and no hidden fees'
                                }
                            ].map((benefit, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.1 * index }}
                                    className="flex items-start gap-4 p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all duration-300"
                                >
                                    <div className="p-3 rounded-xl bg-linear-to-br from-blue-800/50 to-blue-900/50">
                                        <benefit.icon className="w-6 h-6 text-blue-300" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-white mb-2 font-body">{benefit.title}</h4>
                                        <p className="text-gray-200 text-lg md:text-[19px] lg:text-[21px] font-body font-light">{benefit.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Bottom CTA Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            {/* Glass Background */}
                            <div className="relative bg-gray-900/50 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                                <div className="p-8 lg:p-12 text-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ type: "spring", damping: 20, stiffness: 200 }}
                                        className="inline-flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-linear-to-br from-blue-700 to-blue-800 mb-6 lg:mb-8 shadow-lg"
                                    >
                                        <Award className="w-8 h-8 lg:w-10 lg:h-10 text-white" />
                                    </motion.div>

                                    <h3 className="text-2xl lg:text-3xl font-bold font-body text-white mb-4">
                                        Ready to Experience the JMC Metal Roofing Advantage?
                                    </h3>
                                    <p className="text-gray-200 text-xl lg:text-2xl font-light max-w-2xl mx-auto mb-8 lg:mb-10 font-body">
                                        Join Phoenix homeowners and businesses who trust JMC for durable, energy-efficient metal roofing solutions.
                                    </p>

                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <motion.a
                                            href="/contact"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-blue-700 to-blue-800 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-600/30 transition-all duration-300 group/btn shadow-lg"
                                        >
                                            <span className="text-lg lg:text-xl">Get Free Quote</span>
                                            <div className="relative">
                                                <div className="absolute -inset-2 bg-blue-400/20 rounded-full opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                                                <svg className="w-5 h-5 transform group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                </svg>
                                            </div>
                                        </motion.a>

                                        <motion.a
                                            href="tel:602-815-2681"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:border-amber-500/50 hover:bg-white/15 hover:shadow-lg transition-all duration-300 group/phone"
                                        >
                                            <div className="relative">
                                                <div className="absolute -inset-2 bg-amber-500/10 rounded-full opacity-0 group-hover/phone:opacity-100 transition-opacity duration-300" />
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                </svg>
                                            </div>
                                            <span className="text-lg lg:text-xl">Call Now: (602) 815-2681</span>
                                        </motion.a>
                                    </div>

                                    <p className="text-gray-300 text-sm lg:text-base mt-8 font-body">
                                        No obligation • Free on-site assessment • Licensed & Insured • Serving Phoenix Metro
                                    </p>
                                </div>

                                {/* Decorative Elements */}
                                <div className="absolute top-6 right-6 w-4 h-4 rounded-full bg-blue-500/30 animate-pulse" />
                                <div className="absolute bottom-6 left-6 w-6 h-6 border border-amber-500/30 rounded-lg rotate-45" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}