'use client';
import React, { useRef, useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

/* ─────────────────────────────────────────────
   SVG ILLUSTRATIONS
───────────────────────────────────────────── */

/** Card 1 – Single Vendor E-Commerce */
const IllustrationStorefront = () => (
    <svg viewBox="0 0 520 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Browser Window */}
        <rect x="100" y="40" width="320" height="180" rx="10" fill="#1e293b" />
        <rect x="100" y="40" width="320" height="24" fill="#0f172a" rx="10" clipPath="inset(0 0 160 0)" />
        <circle cx="116" cy="52" r="4" fill="#ef4444" />
        <circle cx="128" cy="52" r="4" fill="#f59e0b" />
        <circle cx="140" cy="52" r="4" fill="#22c55e" />
        
        {/* Store Header */}
        <rect x="120" y="74" width="280" height="40" rx="6" fill="#3949AB" opacity="0.8" />
        <rect x="130" y="86" width="60" height="16" rx="4" fill="white" opacity="0.9" />
        
        {/* Cart Icon */}
        <g>
            <path d="M370 86 L376 96 L386 96 M376 96 L380 102 L368 102 Z" stroke="white" strokeWidth="2" fill="none" />
            <circle cx="372" cy="106" r="2" fill="white" />
            <circle cx="378" cy="106" r="2" fill="white" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 2,0; 0,0" dur="2s" repeatCount="indefinite" />
        </g>

        {/* Product Grid */}
        <g>
            <rect x="120" y="124" width="85" height="70" rx="6" fill="#218CA1" opacity="0.4" />
            <rect x="128" y="132" width="69" height="40" rx="4" fill="#218CA1" opacity="0.8" />
            <rect x="128" y="178" width="40" height="6" rx="3" fill="white" opacity="0.6" />
        </g>

        <g>
            <rect x="215" y="124" width="85" height="70" rx="6" fill="#f59e0b" opacity="0.4" />
            <rect x="223" y="132" width="69" height="40" rx="4" fill="#f59e0b" opacity="0.8" />
            <rect x="223" y="178" width="40" height="6" rx="3" fill="white" opacity="0.6" />
        </g>

        <g>
            <rect x="310" y="124" width="85" height="70" rx="6" fill="#10b981" opacity="0.4" />
            <rect x="318" y="132" width="69" height="40" rx="4" fill="#10b981" opacity="0.8" />
            <rect x="318" y="178" width="40" height="6" rx="3" fill="white" opacity="0.6" />
        </g>

        {/* Delivery Box / Package floating */}
        <g>
            <rect x="40" y="160" width="50" height="50" rx="6" fill="#DEDB00" opacity="0.9" transform="rotate(-10 40 160)" />
            <path d="M40 160 L90 151" stroke="#bca800" strokeWidth="4" fill="none" transform="rotate(-10 40 160)" />
            <path d="M65 160 L65 210" stroke="#bca800" strokeWidth="4" fill="none" transform="rotate(-10 40 160)" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-15; 0,0" dur="4s" repeatCount="indefinite" />
        </g>
        
        {/* Floating Credit Card */}
        <g>
            <rect x="430" y="90" width="60" height="38" rx="6" fill="#7c3aed" opacity="0.9" transform="rotate(15 430 90)" />
            <rect x="430" y="98" width="60" height="8" fill="#4c1d95" opacity="0.5" transform="rotate(15 430 90)" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,10; 0,0" dur="3.5s" repeatCount="indefinite" />
        </g>
    </svg>
);

/** Card 2 – Multi Vendor Marketplace */
const IllustrationMarketplace = () => (
    <svg viewBox="0 0 480 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Center platform */}
        <ellipse cx="240" cy="180" rx="120" ry="30" fill="#218CA1" opacity="0.2" />
        <ellipse cx="240" cy="175" rx="100" ry="25" fill="#3949AB" opacity="0.4" />
        
        {/* Main Hub Store */}
        <g>
            <rect x="190" y="90" width="100" height="90" rx="8" fill="#1e293b" />
            <path d="M185 90 L295 90 L285 60 L195 60 Z" fill="#218CA1" opacity="0.9" />
            <rect x="210" y="120" width="60" height="60" rx="4" fill="#0f172a" />
            <rect x="220" y="130" width="40" height="50" fill="#38bdf8" opacity="0.2" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-5; 0,0" dur="4s" repeatCount="indefinite" />
        </g>

        {/* Vendor 1 (Left) */}
        <g>
            <rect x="80" y="120" width="70" height="60" rx="6" fill="#f59e0b" opacity="0.8" />
            <path d="M75 120 L155 120 L145 100 L85 100 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
            <rect x="95" y="140" width="40" height="40" rx="2" fill="#fff" opacity="0.3" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-8; 0,0" dur="3s" repeatCount="indefinite" />
        </g>

        {/* Vendor 2 (Right) */}
        <g>
            <rect x="330" y="100" width="80" height="70" rx="6" fill="#10b981" opacity="0.8" />
            <path d="M325 100 L415 100 L405 75 L335 75 Z" fill="#34d399" stroke="#10b981" strokeWidth="2" />
            <rect x="350" y="125" width="40" height="45" rx="2" fill="#fff" opacity="0.3" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-6; 0,0" dur="3.5s" repeatCount="indefinite" />
        </g>

        {/* Connection networks */}
        <path d="M150 160 Q170 170 190 160" stroke="#218CA1" strokeWidth="3" strokeDasharray="6 4" fill="none">
            <animate attributeName="stroke-dashoffset" from="10" to="0" dur="1s" repeatCount="indefinite" />
        </path>
        <path d="M330 150 Q310 160 290 150" stroke="#218CA1" strokeWidth="3" strokeDasharray="6 4" fill="none">
            <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
        </path>
        
        {/* Floating coins or packages */}
        <g>
            <circle cx="160" cy="130" r="6" fill="#DEDB00" opacity="0.9" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-15; 0,0" dur="2.5s" repeatCount="indefinite" />
        </g>
        <g>
            <circle cx="175" cy="115" r="4" fill="#DEDB00" opacity="0.7" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-20; 0,0" dur="3.2s" repeatCount="indefinite" />
        </g>
        <g>
            <circle cx="310" cy="130" r="5" fill="#DEDB00" opacity="0.9" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-10; 0,0" dur="2.8s" repeatCount="indefinite" />
        </g>
    </svg>
);

/** Card 3 – Deployment Options */
const IllustrationDeployment = () => (
    <svg viewBox="0 0 140 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Cloud background */}
        <g>
            <path d="M45 50 Q45 35 60 30 Q70 10 90 20 Q110 20 105 45 Q125 50 115 65 L40 65 Q25 60 45 50 Z" fill="#218CA1" opacity="0.2" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-5; 0,0" dur="4s" repeatCount="indefinite" />
        </g>
        
        {/* Servers */}
        <g>
            <rect x="30" y="60" width="80" height="20" rx="4" fill="#1e293b" />
            <rect x="30" y="85" width="80" height="20" rx="4" fill="#1e293b" />
            <rect x="30" y="110" width="80" height="20" rx="4" fill="#1e293b" />
            
            <circle cx="45" cy="70" r="3" fill="#10b981">
                <animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite" />
            </circle>
            <circle cx="45" cy="95" r="3" fill="#10b981">
                <animate attributeName="opacity" values="1;0.2;1" dur="1s" begin="0.3s" repeatCount="indefinite" />
            </circle>
            <circle cx="45" cy="120" r="3" fill="#10b981">
                <animate attributeName="opacity" values="1;0.2;1" dur="1s" begin="0.6s" repeatCount="indefinite" />
            </circle>

            <rect x="60" y="68" width="40" height="4" rx="2" fill="#334155" />
            <rect x="60" y="93" width="30" height="4" rx="2" fill="#334155" />
            <rect x="60" y="118" width="45" height="4" rx="2" fill="#334155" />
            
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-3; 0,0" dur="3s" repeatCount="indefinite" />
        </g>

        {/* Upload Arrow */}
        <g>
            <path d="M70 45 L70 20 M60 30 L70 20 L80 30" stroke="#3949AB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-8; 0,0" dur="2s" repeatCount="indefinite" />
        </g>
    </svg>
);

/** Card 4 – Coupons & Promotions */
const IllustrationCoupons = () => (
    <svg viewBox="0 0 130 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <g>
            {/* Main Tag */}
            <path d="M25 65 L75 15 L115 15 L115 55 L65 105 Z" fill="#f59e0b" opacity="0.9" />
            <path d="M20 70 L70 20 L110 20 L110 60 L60 110 Z" fill="#DEDB00" opacity="0.4" />
            {/* Tag Hole */}
            <circle cx="100" cy="30" r="5" fill="#fff" />
            {/* Dotted Cut Line */}
            <line x1="40" y1="50" x2="90" y2="100" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" />
            {/* Percentage Sign */}
            <circle cx="65" cy="50" r="4" fill="#fff" />
            <circle cx="85" cy="70" r="4" fill="#fff" />
            <line x1="60" y1="75" x2="90" y2="45" stroke="#fff" strokeWidth="3" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-6; 0,0" dur="3.5s" repeatCount="indefinite" />
        </g>

        {/* Sparkles */}
        <g>
            <path d="M20 20 L25 10 L30 20 L40 25 L30 30 L25 40 L20 30 L10 25 Z" fill="#218CA1" opacity="0.8" />
            <animateTransform attributeName="transform" type="scale" values="1;1.2;1" dur="2s" origin="25 25" repeatCount="indefinite" />
        </g>
        <g>
            <path d="M100 80 L102 75 L104 80 L109 82 L104 84 L102 89 L100 84 L95 82 Z" fill="#3949AB" opacity="0.8" />
            <animateTransform attributeName="transform" type="scale" values="1;0.8;1" dur="1.5s" origin="102 82" repeatCount="indefinite" />
        </g>
    </svg>
);

/** Card 5 – White-Label Ready */
const IllustrationWhiteLabel = () => (
    <svg viewBox="0 0 130 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Store UI */}
        <g>
            <rect x="20" y="30" width="90" height="70" rx="6" fill="#1e293b" />
            <rect x="20" y="30" width="90" height="15" rx="6" fill="#0f172a" />
            <circle cx="30" cy="37" r="2.5" fill="#ef4444" />
            <circle cx="38" cy="37" r="2.5" fill="#f59e0b" />
            <circle cx="46" cy="37" r="2.5" fill="#22c55e" />
            {/* Brand placeholder / custom logo */}
            <rect x="40" y="55" width="50" height="15" rx="4" fill="#3949AB" opacity="0.4" />
            <rect x="40" y="78" width="20" height="8" rx="2" fill="#218CA1" opacity="0.6" />
            <rect x="70" y="78" width="20" height="8" rx="2" fill="#218CA1" opacity="0.6" />
            <animateTransform attributeName="transform" type="translate" values="0,0; 0,-4; 0,0" dur="4s" repeatCount="indefinite" />
        </g>
        
        {/* Paint brush / Wand */}
        <g>
            <path d="M105 45 L95 55 L100 65 L115 60 Z" fill="#DEDB00" opacity="0.9" />
            <path d="M100 65 L85 80 L90 85 L105 70" fill="#218CA1" opacity="0.8" />
            <animateTransform attributeName="transform" type="rotate" values="0 100 65; -10 100 65; 0 100 65" dur="2s" repeatCount="indefinite" />
        </g>
        
        {/* Sparkles / Magic dust */}
        <g>
            <circle cx="110" cy="35" r="3" fill="#3949AB" />
            <circle cx="90" cy="40" r="2" fill="#3949AB" />
            <circle cx="115" cy="75" r="2.5" fill="#3949AB" />
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
        </g>
    </svg>
);

const StripedBg = () => {
    // Base solid background with 24 stripes using a linear-gradient overlay
    const total = 24;
    return (
        <div
            className="absolute inset-0 z-0 flex flex-row"
            aria-hidden="true"
            style={{ backgroundColor: '#BAB70B' }}
        >
            {Array.from({ length: total }).map((_, i) => (
                <div
                    key={i}
                    style={{
                        flex: '1 0 0px',
                        backgroundImage: 'linear-gradient(270deg, rgba(242, 240, 238, 0.2) 0%, rgba(242, 240, 238, 0) 100%)',
                    }}
                />
            ))}
            {/* White gradient fade at the very bottom */}
            <div
                className="absolute inset-x-0 bottom-0 pointer-events-none"
                style={{
                    height: '200px',
                    background: 'linear-gradient(to top, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 100%)',
                }}
            />
        </div>
    );
};

/* ─────────────────────────────────────────────
   CARD DATA
───────────────────────────────────────────── */
const LARGE_CARDS = [
    {
        id: 'single-vendor',
        title: 'Single Vendor E-Commerce',
        description:
            'A complete online store solution for brands selling directly to customers — with product management, secure payments, order tracking, and coupon systems.',
        Illustration: IllustrationStorefront,
    },
    {
        id: 'multi-vendor',
        title: 'Multi Vendor Marketplace',
        description:
            'Build a scalable marketplace allowing multiple vendors to sell under one platform — with vendor onboarding, KYC, product approval, and commission management.',
        Illustration: IllustrationMarketplace,
    },
];

const SMALL_CARDS = [
    {
        id: 'deployment',
        title: 'Deployment Options',
        description:
            'Cloud hosting, payment gateway integration, and ONDC compliance support — deploy your marketplace with enterprise-grade infrastructure.',
        Illustration: IllustrationDeployment,
    },
    {
        id: 'coupons',
        title: 'Coupons & Promotions',
        description:
            'Built-in coupon system with flexible discount rules, promotional campaigns, and automated offer management to drive sales and retention.',
        Illustration: IllustrationCoupons,
    },
    {
        id: 'whitelabel',
        title: 'White-Label Ready',
        description:
            'Launch your own branded marketplace with fully customizable storefronts, admin dashboards, and vendor portals — no code changes needed.',
        Illustration: IllustrationWhiteLabel,
    },
];

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
const Benefits = () => {
    const cardRefs = useRef([]);

    /* Staggered slide-up reveal on scroll */
    useEffect(() => {
        const els = cardRefs.current.filter(Boolean);
        if (!els.length) return;

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const idx = els.indexOf(entry.target);
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, idx * 110);
                    io.unobserve(entry.target);
                });
            },
            { threshold: 0.1 }
        );

        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    const cardBase = {
        opacity: 0,
        transform: 'translateY(36px)',
        transition: 'opacity 0.6s cubic-bezier(0.22,1,0.36,1), transform 0.6s cubic-bezier(0.22,1,0.36,1)',
    };

    return (
        <section className="relative w-full overflow-hidden font-['Poppins']" id="benefits">
            {/* ── striped background ── */}
            <StripedBg />

            {/* ── content ── */}
            <div className="relative z-10 flex flex-col items-center px-4 md:px-10 lg:px-16 pt-14 md:pt-24 pb-0">

                {/* ── "Benefit" pill ── */}
                <div className="mb-7 md:mb-10">
                    <span
                        className="inline-block bg-white text-[#218CA1] text-[13px] md:text-[14px] font-semibold
                       rounded-full px-[22px] py-[6px] tracking-wide"
                    >
                        Benefit
                    </span>
                </div>

                {/* ── heading ── */}
                <h2
                    className="text-center font-bold text-white leading-[1.25] tracking-tight
                     text-[34px] sm:text-[40px] md:text-[46px]
                     max-w-[320px] sm:max-w-[560px] md:max-w-[760px]"
                >
                    Accelerate Growth with<br className="hidden md:block" /> Enterprise Grade E-Commerce
                </h2>

                {/* ── subtitle ── */}
                <p
                    className="text-center text-white mt-4 md:mt-6
                     text-[15px] md:text-[17px] leading-[1.65] font-light
                     max-w-[300px] sm:max-w-[480px] md:max-w-[620px]"
                >
                    A powerful platform with scalable architecture for single vendor stores,
                    multi vendor marketplaces, and ONDC-ready commerce.
                </p>

                {/* ── card grid ── */}
                <div className="w-full max-w-[1140px] mt-12 md:mt-20">

                    {/* top row – 2 large cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7 mb-5 md:mb-7">
                        {LARGE_CARDS.map(({ id, title, description, Illustration, lottieUrl }, i) => (
                            <div
                                key={id}
                                ref={(el) => (cardRefs.current[i] = el)}
                                style={cardBase}
                                className="bg-white rounded-[24px] md:rounded-[32px] flex flex-col overflow-hidden
                           shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
                            >
                                {/* text block */}
                                <div className="p-8 md:p-10 pb-4 md:pb-6">
                                    <h3 className="font-semibold text-[#1a1a1a] text-[19px] md:text-[24px] leading-snug mb-3">
                                        {title}
                                    </h3>
                                    <p className="text-[#555] text-[13.5px] md:text-[15px] leading-[1.7] max-w-[420px]">
                                        {description}
                                    </p>
                                </div>
                                {/* illustration block */}
                                <div className="flex-1 flex items-end justify-center px-4 md:px-8 pb-0" style={{ minHeight: 240 }}>
                                    {lottieUrl ? (
                                        <div className="w-full" style={{ height: 240 }}>
                                            <DotLottieReact
                                                src={lottieUrl}
                                                loop
                                                autoplay
                                                style={{ width: '100%', height: '100%' }}
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-full" style={{ height: 240 }}>
                                            <Illustration />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* bottom row – 3 small cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7 pb-16 md:pb-32">
                        {SMALL_CARDS.map(({ id, title, description, Illustration }, i) => (
                            <div
                                key={id}
                                ref={(el) => (cardRefs.current[i + LARGE_CARDS.length] = el)}
                                style={cardBase}
                                className="bg-white rounded-[24px] md:rounded-[32px] flex flex-col overflow-hidden
                           shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
                            >
                                {/* illustration */}
                                <div className="flex items-center justify-center pt-8 md:pt-12 px-4" style={{ minHeight: 160 }}>
                                    <div style={{ width: 140, height: 140 }}>
                                        <Illustration />
                                    </div>
                                </div>
                                {/* text block */}
                                <div className="flex-1 p-6 md:p-8 pt-4 md:pt-6">
                                    <h3 className="font-bold text-[#1a1a1a] text-[18px] md:text-[22px] leading-snug mb-3">
                                        {title}
                                    </h3>
                                    <p className="text-[#555] text-[14px] md:text-[15px] leading-[1.65]">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Benefits;
