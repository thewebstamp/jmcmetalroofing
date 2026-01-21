'use client';

import { motion } from 'framer-motion';
import { Quote, Star, Phone, ClipboardCheck, Wrench, CheckCircle, ArrowRight, Shield } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
    {
        id: 1,
        name: 'Michael Rodriguez',
        rating: 5,
        content: 'JMC installed a standing seam metal roof on our Phoenix home last summer. The difference in our cooling costs is incredible - down 35%! Professional, timely, and exceptional craftsmanship.',
        project: 'Residential Metal Roof',
        date: '2024',
        image: '/images/client-1.jpg',
        color: 'from-blue-700 to-blue-800'
    },
    {
        id: 2,
        name: 'Sarah Chen',
        rating: 5,
        content: 'Our warehouse needed a durable roof that could handle Arizona monsoons. JMC installed a commercial metal roof that not only looks professional but has withstood multiple storms without a single leak.',
        project: 'Commercial Roofing',
        date: '2023',
        image: '/images/client-2.jpg',
        color: 'from-blue-800 to-blue-900'
    },
    {
        id: 3,
        name: 'Robert & Maria Johnson',
        rating: 5,
        content: 'After a hailstorm damaged our roof, JMC completed repairs in 2 days. Their team was professional, cleaned up perfectly, and the repair is seamless. They saved us from major water damage!',
        project: 'Storm Damage Repair',
        date: '2024',
        image: '/images/client-3.jpg',
        color: 'from-blue-600 to-blue-700'
    }
];

const processSteps = [
    {
        step: 1,
        title: 'Free Roof Assessment',
        description: 'We conduct a thorough inspection of your current roof, discuss your needs, and provide a detailed estimate.',
        icon: ClipboardCheck,
        duration: '1-2 hours',
        color: 'from-blue-600 to-blue-700'
    },
    {
        step: 2,
        title: 'Material Selection & Planning',
        description: 'Choose from premium metal roofing options, colors, and styles. We handle all permits and scheduling.',
        icon: Shield,
        duration: '3-7 days',
        color: 'from-blue-700 to-blue-800'
    },
    {
        step: 3,
        title: 'Professional Installation',
        description: 'Our certified crew installs your metal roof with precision, using proper techniques for Arizona weather.',
        icon: Wrench,
        duration: '1-3 days',
        color: 'from-blue-800 to-blue-900'
    },
    {
        step: 4,
        title: 'Final Inspection & Warranty',
        description: 'We conduct quality checks, clean the site, and provide manufacturer warranties for lasting protection.',
        icon: CheckCircle,
        duration: '1 day',
        color: 'from-blue-900 to-blue-950'
    }
];

export default function TestimonialsProcess() {
    const [activeStep, setActiveStep] = useState<number | null>(null);

    return (
        <section className="relative overflow-hidden bg-linear-to-b from-white to-gray-50 py-20 lg:py-28">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Gradient overlays */}
                <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-b from-blue-50/50 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-blue-50/50 to-transparent" />

                {/* Abstract shapes */}
                <div className="absolute top-1/4 -right-20 w-64 h-64 md:w-96 md:h-96 rounded-full bg-linear-to-bl from-blue-100/70 to-transparent" />
                <div className="absolute bottom-1/4 -left-20 w-64 h-64 md:w-96 md:h-96 rounded-full bg-linear-to-tr from-blue-100/70 to-transparent" />

                {/* Grid pattern */}
                <div className="absolute inset-0 opacity-[0.09]">
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_98%,#1d4ed8_100%)] bg-size-[70px_70px]" />
                    <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_98%,#1d4ed8_100%)] bg-size-[70px_70px]" />
                </div>
            </div>

            <div className="section-padding relative z-10">
                <div className="container-custom">
                    {/* Section Header */}
                    <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-3 border border-blue-100"
                        >
                            <div className="w-2 h-2 rounded-full bg-blue-700 animate-pulse" />
                            <span className="text-sm font-semibold text-blue-700">Customer &nbsp;Experience</span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold font-body text-gray-900 mb-5"
                        >
                            Trusted by Phoenix Homeowners, <span className="text-blue-700">Streamlined Process</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-xl md:text-2xl lg:text-[26px] font-body text-gray-600"
                        >
                            Hear from satisfied customers and discover our proven 4-step metal roofing process
                        </motion.p>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16 lg:mb-20">
                        {/* Left Column - Testimonials */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="space-y-8"
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="text-2xl lg:text-3xl font-bold font-body text-gray-900">
                                    Client Testimonials
                                </h3>
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 rounded-full">
                                    <Star className="w-4 h-4 text-amber-500 fill-current" />
                                    <span className="text-sm font-semibold text-blue-800">4.9/5 Rating</span>
                                </div>
                            </div>

                            <div className="space-y-6">
                                {testimonials.map((testimonial) => (
                                    <motion.div
                                        key={testimonial.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5 }}
                                        whileHover={{ y: -5 }}
                                        className="group relative"
                                    >
                                        {/* Blue Background Card */}
                                        <div className={`bg-linear-to-br ${testimonial.color} rounded-2xl p-6 lg:p-8 shadow-lg border border-blue-600/20 hover:shadow-xl hover:border-blue-500/40 transition-all duration-300`}>
                                            {/* Quote Icon */}
                                            <div className="absolute top-6 right-6 opacity-20">
                                                <Quote className="w-12 h-12 text-white" />
                                            </div>

                                            {/* Content */}
                                            <div className="relative">
                                                {/* Rating */}
                                                <div className="flex items-center gap-1 mb-4">
                                                    {[...Array(testimonial.rating)].map((_, i) => (
                                                        <Star key={i} className="w-5 h-5 text-amber-300 fill-current" />
                                                    ))}
                                                </div>

                                                {/* Testimonial Text */}
                                                <blockquote className="text-[19px] lg:text-[21.5px] text-blue-50 font-body font-light italic mb-6 leading-relaxed">
                                                    &quot;{testimonial.content}&quot;
                                                </blockquote>

                                                {/* Client Info */}
                                                <div className="flex items-center gap-4 pt-6 border-t border-blue-400/30">
                                                    <div className="flex items-center gap-4">
                                                        <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-white ring-offset-2 ring-offset-blue-600">
                                                            <div className="absolute inset-0 bg-linear-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold">
                                                                {testimonial.name.charAt(0)}
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <div className="font-semibold text-white">{testimonial.name}</div>
                                                            <div className="flex items-center gap-2 mt-1">
                                                                <span className="px-2 py-1 bg-white/20 text-white font-body text-xs lg:text-sm font-medium rounded-full backdrop-blur-sm">
                                                                    {testimonial.project}
                                                                </span>
                                                                <span className="text-blue-200 text-xs">• {testimonial.date}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Decorative Corner */}
                                        <div className={`absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-amber-300 rounded-tl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                                        <div className={`absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-amber-300 rounded-br-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right Column - Process */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="space-y-8"
                        >
                            <div>
                                <h3 className="text-2xl lg:text-3xl font-bold font-body text-blue-700 mb-2">
                                    Our 4-Step Metal Roofing Process
                                </h3>
                                <p className="text-gray-600 text-lg font-body">
                                    From assessment to installation, we ensure a smooth and efficient experience
                                </p>
                            </div>

                            {/* Process Timeline */}
                            <div className="relative">
                                {/* Modern Vertical Line with Gradient */}
                                <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 lg:left-1/2 lg:transform lg:-translate-x-1/2">
                                    {/* Gradient line with shadow */}
                                    <div className="absolute inset-0 bg-linear-to-b from-blue-600 via-blue-700 to-blue-900 shadow-lg shadow-blue-600/20" />

                                    {/* Pulsing animation effect */}
                                    <motion.div
                                        className="absolute inset-0 bg-linear-to-b from-transparent via-white/20 to-transparent"
                                        animate={{
                                            y: [0, "100%", 0],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: "linear"
                                        }}
                                    />
                                </div>

                                {/* Process Steps with Enhanced Design */}
                                <div className="space-y-10 md:space-y-12">
                                    {processSteps.map((step, index) => (
                                        <motion.div
                                            key={step.step}
                                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.6, delay: index * 0.1 }}
                                            onMouseEnter={() => setActiveStep(step.step)}
                                            onMouseLeave={() => setActiveStep(null)}
                                            className="group relative flex items-start lg:items-center"
                                        >
                                            {/* Step Number & Icon - Enhanced Container */}
                                            <div className="relative z-10 shrink-0 w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12">
                                                {/* Animated Background Gradient */}
                                                <div className={`absolute inset-0 rounded-2xl md:rounded-3xl bg-linear-to-br ${step.color} transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-xl shadow-blue-600/20 ${activeStep === step.step ? 'scale-110 rotate-3' : ''}`} />

                                                {/* Inner Glow Effect */}
                                                <div className={`absolute -inset-1 rounded-2xl md:rounded-3xl bg-linear-to-br ${step.color} opacity-0 group-hover:opacity-30 blur-md transition-all duration-500 ${activeStep === step.step ? 'opacity-30' : ''}`} />

                                                {/* Main Icon Container */}
                                                <div className="relative w-full h-full rounded-2xl md:rounded-3xl border-4 border-white bg-white p-3 md:p-4 flex items-center justify-center shadow-lg">
                                                    <step.icon className="w-5 h-5 md:w-6 md:h-6 text-blue-700" />
                                                </div>

                                                {/* Step Number Badge - Enhanced */}
                                                <div className="absolute -top-2 -right-2 w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-linear-to-br from-blue-700 to-blue-800 text-white flex items-center justify-center font-bold text-sm md:text-base lg:text-lg shadow-lg border-2 border-white animate-pulse group-hover:animate-none">
                                                    {step.step}
                                                </div>

                                                {/* Connection Dot on Timeline */}
                                                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-3 h-3 rounded-full bg-blue-700 shadow-lg shadow-blue-600/30 hidden lg:block" />
                                            </div>

                                            {/* Content - Enhanced Card */}
                                            <div className="flex-1 ml-6 md:ml-8 lg:ml-10">
                                                <div className="bg-linear-to-br from-white to-gray-50 rounded-xl md:rounded-2xl p-5 md:p-7 border border-gray-200 shadow-lg hover:shadow-2xl hover:border-blue-400 transition-all duration-500 group-hover:-translate-y-1 relative overflow-hidden">

                                                    {/* Accent Border */}
                                                    <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-linear-to-b ${step.color} rounded-r-full`} />

                                                    {/* Content Wrapper */}
                                                    <div className="ml-4">
                                                        {/* Header with Duration */}
                                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2 md:mb-3">
                                                            <h4 className="text-xl md:text-2xl lg:text-3xl font-bold font-body text-gray-900 group-hover:text-blue-800 transition-colors duration-300">
                                                                {step.title}
                                                            </h4>
                                                            <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-800 font-semibold rounded-full text-sm md:text-base border border-blue-200">
                                                                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse group-hover:animate-none" />
                                                                {step.duration}
                                                            </span>
                                                        </div>

                                                        {/* Description - Enhanced Typography */}
                                                        <p className="text-black font-body text-[19px] md:text-xl font-light lg:text-[22px] leading-relaxed mb-2 px-1">
                                                            {step.description}
                                                        </p>

                                                        {/* Enhanced Progress Indicator */}
                                                        <div className="mt-3 md:mt-4 pt-5 md:pt-6 border-t border-gray-100">
                                                            {/* Progress Bar Container */}
                                                            <div className="h-1.5 md:h-2 bg-gray-200 rounded-full overflow-hidden">
                                                                {/* Animated Progress Fill */}
                                                                <motion.div
                                                                    initial={{ width: 0 }}
                                                                    whileInView={{ width: `${step.step * 25}%` }}
                                                                    viewport={{ once: true }}
                                                                    transition={{ duration: 1.5, delay: index * 0.2, ease: "easeOut" }}
                                                                    className={`h-full rounded-full bg-linear-to-r ${step.color} shadow-inner shadow-white/50 relative overflow-hidden`}
                                                                >
                                                                    {/* Shimmer Effect */}
                                                                    <motion.div
                                                                        className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent"
                                                                        animate={{
                                                                            x: ["0%", "100%"],
                                                                        }}
                                                                        transition={{
                                                                            duration: 2,
                                                                            repeat: Infinity,
                                                                            ease: "linear",
                                                                            delay: index * 0.1
                                                                        }}
                                                                    />
                                                                </motion.div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Hover Effects */}
                                                    <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                    <div className="absolute bottom-4 left-4 w-3 h-3 border border-blue-500/30 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Timeline Completion Indicator */}
                                <div className="relative mt-12 md:mt-16">
                                    <div className="absolute left-6 md:left-8 top-1/2 -translate-y-1/2 w-0.5 h-8 bg-linear-to-b from-blue-900 to-blue-950 lg:left-1/2 lg:transform lg:-translate-x-1/2" />
                                    <div className="flex items-center justify-center gap-4 ml-16 md:ml-24 lg:ml-0 lg:justify-center">
                                        <div className="w-4 h-4 rounded-full bg-green-500 shadow-lg shadow-green-500/30 animate-pulse" />
                                        <span className="text-gray-700 font-semibold text-lg md:text-xl">Process Complete</span>
                                        <CheckCircle className="w-6 h-6 text-green-600" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Bottom CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-12 lg:mb-16 bg-linear-to-r from-blue-900 via-blue-800 to-blue-900 rounded-2xl lg:rounded-3xl p-8 lg:p-12 border border-blue-700/30 shadow-xl"
                    >
                        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                            <div>
                                <h3 className="text-2xl lg:text-3xl font-bold font-body text-white mb-4">
                                    Ready to Install Your Metal Roof?
                                </h3>
                                <p className="text-blue-100 text-lg lg:text-2xl font-body font-light">
                                    Get a free, no-obligation quote for your metal roofing project in Phoenix
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <motion.a
                                    href="/contact"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-blue-700 to-blue-800 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-600/30 hover:scale-[1.02] transition-all duration-300 group/btn flex-1 shadow-lg"
                                >
                                    <span className="text-lg lg:text-xl">Get Free Quote</span>
                                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                                </motion.a>

                                <motion.a
                                    href="tel:602-815-2681"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:border-amber-500 hover:bg-white/15 hover:shadow-lg transition-all duration-300 group/phone flex-1"
                                >
                                    <Phone className="w-5 h-5" />
                                    <span className="text-lg lg:text-xl">Call (602) 815-2681</span>
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Top Gradient Fade */}
            <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-b from-white to-transparent" />

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-white to-transparent" />
        </section>
    );
}