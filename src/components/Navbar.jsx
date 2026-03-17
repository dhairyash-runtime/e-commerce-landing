import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [visible, setVisible] = useState(true);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScrollEvent = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 10) {
                setVisible(true);
            } else if (currentScrollY > lastScrollY.current) {
                setVisible(false);
            } else {
                setVisible(true);
            }

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScrollEvent, { passive: true });
        return () => window.removeEventListener('scroll', handleScrollEvent);
    }, []);

    const handleNavScroll = (e, id) => {
        if (window.location.pathname === '/' || window.location.pathname === '') {
            e.preventDefault();
            const el = document.getElementById(id);
            if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 70;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        }
        setIsOpen(false);
    };

    const handleHomeScroll = (e) => {
        if (window.location.pathname === '/' || window.location.pathname === '') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        setIsOpen(false);
    };

    const linkStyles = "hover:text-[#DEDB00] transition-colors cursor-pointer";
    const activeLinkStyles = "text-[#218CA1] w-12 item-center border-b-2 border-[#218CA1] pb-1 cursor-pointer";

    return (
        <div
            className={`w-full font-['Poppins'] bg-white sticky top-0 z-50 shadow-none border-none transition-transform duration-500 ease-in-out ${visible ? 'translate-y-0' : '-translate-y-full'
                }`}
        >
            <nav className="flex items-center justify-between px-6 mx-auto max-w-7xl">
                <div className="flex items-center">
                    <Link href="/" onClick={handleHomeScroll}>
                        <div className="relative cursor-pointer py-2">
                            <img
                                src="/runtime-solutions-logo.png"
                                alt="Runtime Solutions Logo"
                                className="h-10 md:h-14 w-auto object-contain"
                            />
                        </div>
                    </Link>
                </div>

                <div className="hidden md:flex items-center space-x-12 text-[#4C4C4C] text-[15px] font-medium">
                    <a href="/#" onClick={handleHomeScroll} className={activeLinkStyles}>
                        Home
                    </a>
                    <a href="/#features" onClick={(e) => handleNavScroll(e, 'features')} className={linkStyles}>
                        Features
                    </a>
                    <a href="/#benefits" onClick={(e) => handleNavScroll(e, 'benefits')} className={linkStyles}>
                        Benefits
                    </a>
                    <a href="/#collaborations" onClick={(e) => handleNavScroll(e, 'collaborations')} className={linkStyles}>
                        Collaborations
                    </a>
                    <a href="/#blogs" onClick={(e) => handleNavScroll(e, 'blogs')} className={linkStyles}>
                        Blog
                    </a>
                </div>

                <div className="hidden md:block md:-mr-4">
                    <button
                        className="text-[12px] px-3 py-2 rounded-full font-medium transition-colors shadow-md cursor-pointer bg-[#218CA1] hover:bg-[#DEDB00] text-white hover:text-black"
                    >
                        <a
                            href="https://www.runtime-solutions.com/contact/"
                        >
                            Build Your Platform
                        </a>
                    </button>
                </div>

                <div className="md:hidden flex items-center gap-3">
                    <button
                        className="text-[10px] px-3 py-2 rounded-full font-semibold transition-colors cursor-pointer bg-[#218CA1] hover:bg-[#DEDB00] text-white hover:text-black"
                    >
                        <a
                            href="https://www.runtime-solutions.com/contact/"
                        >
                            Build Your Platform
                        </a>
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-[#218CA1] hover:text-[#DEDB00] focus:outline-none p-1"
                    >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            {isOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </nav>

            {isOpen && (
                <div className="md:hidden bg-white w-full h-[calc(100vh-80px)] overflow-y-auto border-t border-gray-200">
                    <div className="flex flex-col px-6 text-gray-800 font-medium text-[15px]">
                        <a href="/#" className="py-4 border-b border-gray-200 hover:text-[#DEDB00] transition-colors" onClick={handleHomeScroll}>
                            Home
                        </a>
                        <a href="/#features" className="py-4 border-b border-gray-200 hover:text-[#DEDB00] transition-colors" onClick={(e) => handleNavScroll(e, 'features')}>
                            Features
                        </a>
                        <a href="/#benefits" className="py-4 border-b border-gray-200 hover:text-[#DEDB00] transition-colors" onClick={(e) => handleNavScroll(e, 'benefits')}>
                            Benefits
                        </a>
                        <a href="/#collaborations" className="py-4 border-b border-gray-200 hover:text-[#DEDB00] transition-colors" onClick={(e) => handleNavScroll(e, 'collaborations')}>
                            Collaborations
                        </a>
                        <a href="/#blogs" className="py-4 border-b border-gray-200 hover:text-[#DEDB00] transition-colors" onClick={(e) => handleNavScroll(e, 'blogs')}>
                            Blog
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;
