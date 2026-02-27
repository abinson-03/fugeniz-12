"use client";

import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaArrowRight } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="relative w-full bg-black text-white overflow-hidden">
            {/* Large Background Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                <h2 className="font-cinzel font-bold text-6xl md:text-8xl lg:text-[12rem] tracking-widest text-red-600 whitespace-nowrap drop-shadow-[0_0_15px_rgba(255,0,0,0.5)]">
                    FUGENIZ 12th
                </h2>
            </div>

            {/* Main Footer Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
                {/* College and Community Sections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* SNGCE Section */}
                    <div className="flex flex-col items-center md:items-start">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-10 md:h-12 rounded-lg overflow-hidden flex items-center justify-center shadow-[0_0_10px_rgba(220,38,38,0.5)] hover:scale-105 transition-transform duration-300">
                                <img src="/home/sngce-logo.jpg" alt="SNGCE Logo" className="h-full w-auto object-cover" onError={(e) => { e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/en/thumb/5/52/SNGCE_logo.png/220px-SNGCE_logo.png' }} />
                            </div>
                        </div>
                        <p className="text-red-500 font-sans text-sm md:text-base tracking-wide mb-3">
                            Sree Narayana Gurukulam College of Engineering
                        </p>
                        <Link href="/" className="flex items-center gap-2 text-white/70 hover:text-red-500 transition-colors duration-300 group">
                            <span className="font-mono text-xs tracking-wider uppercase">Explore Campus</span>
                            <FaArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    {/* IEEE CIS Section */}
                    <div className="flex flex-col items-center md:items-start">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-red-900 to-black rounded border border-red-500/50 flex flex-col items-center justify-center shadow-[0_0_10px_rgba(220,38,38,0.5)]">
                                <span className="font-sans font-black text-white text-[8px] leading-none mb-0.5 mt-0.5">IEEE</span>
                                <span className="font-sans font-bold text-red-500 text-[10px] leading-none">CIS</span>
                            </div>
                            <h3 className="font-sans font-bold text-lg md:text-xl tracking-wider text-white">
                                IEEE CIS
                            </h3>
                        </div>
                        <p className="text-red-500 font-sans text-sm md:text-base tracking-wide mb-3">
                            Computational Intelligence Society
                        </p>
                        <Link href="/" className="flex items-center gap-2 text-white/70 hover:text-red-500 transition-colors duration-300 group">
                            <span className="font-mono text-xs tracking-wider uppercase">Discover Events</span>
                            <FaArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Social & Banner Row */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
                    {/* Social Section (Left Side) */}
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <h4 className="font-cinzel text-sm tracking-wider text-gray-400 uppercase">
                            Social
                        </h4>
                        <Link
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-red-500 transition-colors duration-300"
                        >
                            <FaInstagram size={24} />
                        </Link>
                    </div>

                    {/* College Right Side */}
                    <div className="flex flex-col items-center md:items-end">
                        <div className="text-red-600 font-creepster text-3xl tracking-widest drop-shadow-[0_0_5px_rgba(220,38,38,0.5)]">
                            FUGENIZ 12th
                        </div>
                    </div>
                </div>

                {/* Main Contacts */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 border-t border-red-900/30 pt-10 mt-6">
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <h4 className="font-cinzel text-red-500 tracking-widest text-lg font-bold hover:text-red-400 transition-colors">Riyan</h4>
                        <p className="font-sans text-[10px] md:text-xs text-red-400/80 uppercase tracking-[0.2em] mb-2 font-semibold">IEEE CIS SECRETARY</p>
                        <a href="tel:9496161498" className="font-mono text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-600 shadow-[0_0_5px_rgba(220,38,38,1)] animate-pulse" />
                            9496161498
                        </a>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <h4 className="font-cinzel text-red-500 tracking-widest text-lg font-bold hover:text-red-400 transition-colors">Abinson</h4>
                        <p className="font-sans text-[10px] md:text-xs text-red-400/80 uppercase tracking-[0.2em] mb-2 font-semibold">IEEE CIS CHAIR</p>
                        <a href="tel:9019263539" className="font-mono text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-600 shadow-[0_0_5px_rgba(220,38,38,1)] animate-pulse" />
                            9019263539
                        </a>
                    </div>
                    <div className="flex flex-col items-center md:items-end text-center md:text-right">
                        <h4 className="font-cinzel text-red-500 tracking-widest text-lg font-bold hover:text-red-400 transition-colors">Krishnaindu K.S</h4>
                        <p className="font-sans text-[10px] md:text-xs text-red-400/80 uppercase tracking-[0.2em] mb-2 font-semibold">CHAPTER ADVISOR</p>
                        <a href="tel:8848835478" className="font-mono text-gray-300 hover:text-white transition-colors flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-600 shadow-[0_0_5px_rgba(220,38,38,1)] animate-pulse" />
                            8848835478
                        </a>
                    </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-red-900/40 mb-4"></div>

                {/* Copyright */}
                <div className="text-center">
                    <p className="font-mono text-xs text-red-500/50">
                        © 2026 Fugeniz 12th. All rights reserved. Built with curiosity in the Upside Down.
                    </p>
                </div>
            </div>
        </footer>
    );
}
