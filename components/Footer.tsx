
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-[#1e293b] mt-16 py-8 relative">
            <div className="container mx-auto px-4 text-center text-gray-400">
                <h2 className="text-3xl font-bold text-cyan-400 mb-4">RTALLY</h2>
                <p>Copyright © {new Date().getFullYear()} RTALLY. All Rights Reserved.</p>
                <p className="mt-2 max-w-2xl mx-auto text-sm">
                    Disclaimer: This site does not store any files on its server. All contents are provided by non-affiliated third parties.
                </p>
                <div className="mt-4 flex justify-center space-x-4">
                    <Link to="#" className="hover:text-cyan-400">Contact Us</Link>
                    <Link to="#" className="hover:text-cyan-400">DMCA</Link>
                    <Link to="#" className="hover:text-cyan-400">Privacy Policy</Link>
                </div>
            </div>
            <button
                onClick={scrollToTop}
                className="absolute bottom-6 right-6 bg-cyan-500 hover:bg-cyan-600 text-white rounded-full p-3 shadow-lg transition-transform hover:scale-110"
                aria-label="Scroll to top"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
            </button>
        </footer>
    );
};

export default Footer;
