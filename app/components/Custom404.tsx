/* eslint-disable react-hooks/purity */
'use client';

import { motion } from 'framer-motion';
import { Home, ArrowRight, Shield, HardHat, Building2, Truck } from 'lucide-react';
import Link from 'next/link';

export default function Custom404() {
    return (
        <section className="relative overflow-hidden bg-linear-to-br from-blue-950 via-gray-900 to-gray-950 min-h-screen flex items-center justify-center py-20">
            {/* Background Elements - Matching JMC Metal Roofing Theme */}
            <div className="absolute inset-0">
                {/* Deep gradient overlay with gold accent */}
                <div className="absolute inset-0 bg-linear-to-tr from-blue-900/30 via-transparent to-amber-700/10" />

                {/* Abstract geometric shapes - Blue & Gold */}
                <div
                    className="absolute -top-20 -right-20 w-64 h-64 md:-top-32 md:-right-32 md:w-96 md:h-96 rounded-full bg-linear-to-bl from-amber-600/10 to-blue-800/20"
                    style={{ borderRadius: '60% 40% 70% 30% / 40% 60% 30% 70%' }}
                />

                <div
                    className="absolute -bottom-20 -left-20 w-64 h-64 md:-bottom-32 md:-left-32 md:w-96 md:h-96 rounded-full bg-linear-to-tr from-blue-800/15 to-amber-600/10"
                    style={{ borderRadius: '40% 60% 30% 70% / 60% 40% 70% 30%' }}
                />

                {/* Floating particles - Gold accents */}
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-amber-400/40 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0.1, 0.3, 0.1],
                        }}
                        transition={{
                            duration: 4 + Math.random() * 3,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            {/* Subtle grid overlay */}
            <div className="absolute inset-0 opacity-[0.05]">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_98%,#D4AF37_100%)] bg-size-[70px_70px]" />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_98%,#1e40af_100%)] bg-size-[70px_70px]" />
            </div>

            <div className="relative z-10 w-full px-4 sm:px-6 md:px-8 py-8 md:py-12">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center">
                        {/* Company Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="mb-10"
                        >
                            <div className="inline-flex items-center gap-3 px-5 py-3 bg-linear-to-r from-blue-800/40 to-amber-800/30 backdrop-blur-sm rounded-full border border-amber-600/30 mb-6">
                                <div className="w-2.5 h-2.5 rounded-full bg-linear-to-r from-amber-400 to-amber-300 animate-pulse" />
                                <span className="text-sm font-bold text-amber-200 font-body tracking-wide">
                                    JMC METAL ROOFING LLC
                                </span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-body text-white mb-6">
                                <span>Page </span>
                                <span className="text-amber-400"> Not Built </span>
                                <span> Yet</span>
                            </h1>

                            <p className="text-xl md:text-2xl lg:text-[26px] font-body font-light text-gray-200 leading-relaxed max-w-3xl mx-auto">
                                We can proceed to developing the rest of the pages if you have interest in keeping this website
                            </p>
                        </motion.div>

                        {/* Services Icons Animation */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex justify-center gap-6 md:gap-8 mb-12"
                        >
                            {[
                                { Icon: Shield },
                                { Icon: HardHat },
                                { Icon: Truck },
                                { Icon: Building2 }
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    animate={{
                                        rotate: [0, 5, 0, -5, 0],
                                        y: [0, -8, 0],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        delay: index * 0.2,
                                    }}
                                    className="flex flex-col items-center"
                                >
                                    <div className="p-4 rounded-xl bg-linear-to-br from-blue-800/40 to-amber-900/30 border border-amber-600/20 mb-2">
                                        <item.Icon className="w-7 h-7 md:w-9 md:h-9 text-amber-300" />
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
                        >
                            <Link
                                href="/"
                                className="group px-8 py-4 md:px-10 md:py-5 bg-linear-to-r from-blue-600 via-blue-500 to-blue-600 text-white font-bold rounded-lg md:rounded-xl hover:from-blue-500 hover:via-blue-400 hover:to-blue-500 hover:shadow-2xl hover:shadow-amber-500/40 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 md:gap-4"
                            >
                                <Home className="w-6 h-6" />
                                <span className="text-lg md:text-xl font-body tracking-wide">RETURN TO HOMEPAGE</span>
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                            </Link>
                        </motion.div>

                        {/* Contact Information */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 1.2 }}
                            className="mt-12 text-center"
                        >
                            {/* Animated dots */}
                            <div className="flex items-center justify-center gap-2 mt-8">
                                <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                                <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" style={{ animationDelay: '0.2s' }} />
                                <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Bottom Gradient - Blue to Transparent */}
            <div className="absolute bottom-0 left-0 w-full h-40 bg-linear-to-t from-blue-950 via-blue-950/50 to-transparent" />

            {/* Gold accent at bottom */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-1 bg-linear-to-r from-transparent via-amber-500 to-transparent opacity-30" />
        </section>
    );
}