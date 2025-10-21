import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import Dropdown from './Dropdown';

const SearchIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
);

const MenuIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
    </svg>
);

const XIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const ChevronDownIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-1 transition-transform ${className}`} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


const MobileAccordion: React.FC<{title: string, items: string[], pathPrefix: string, closeMenu: () => void}> = ({ title, items, pathPrefix, closeMenu }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-slate-700">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center py-3 px-4 text-left text-gray-300 hover:bg-slate-700">
                <span>{title}</span>
                <ChevronDownIcon className={isOpen ? 'rotate-180' : ''}/>
            </button>
            {isOpen && (
                <div className="pl-6 pb-2 bg-slate-800/50">
                    {items.map(item => (
                        <Link
                            key={item}
                            to={`${pathPrefix}/${encodeURIComponent(item.toLowerCase())}`}
                            className="block py-2 text-gray-400 hover:text-cyan-400"
                            onClick={closeMenu}
                        >
                            {item}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

const Header: React.FC = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <header className="bg-[#1e293b]/80 backdrop-blur-sm sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="text-2xl font-bold text-cyan-400 tracking-wider">RTALLY</Link>
                    
                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-2">
                        <Link to="/" className="px-4 py-2 text-gray-300 hover:text-cyan-400 transition-colors">Home</Link>
                        <Dropdown title="Types" items={NAV_LINKS.Types.items} pathPrefix={NAV_LINKS.Types.path} />
                        <Dropdown title="Languages" items={NAV_LINKS.Languages.items} pathPrefix={NAV_LINKS.Languages.path} />
                        <Dropdown title="Categories" items={NAV_LINKS.Categories.items} pathPrefix={NAV_LINKS.Categories.path} />
                        <Dropdown title="Genres" items={NAV_LINKS.Genres.items} pathPrefix={NAV_LINKS.Genres.path} />
                    </nav>

                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search"
                                className="bg-[#0f172a] text-white rounded-full py-2 pl-4 pr-10 w-40 md:w-64 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-cyan-400">
                                <SearchIcon />
                            </button>
                        </div>

                         {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-300 hover:text-cyan-400">
                                {isMobileMenuOpen ? <XIcon /> : <MenuIcon />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

             {/* Mobile Menu Panel */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-16 left-0 w-full bg-[#1e293b] shadow-lg flex flex-col h-[calc(100vh-4rem)] overflow-y-auto">
                    <Link to="/" className="py-3 px-4 border-b border-slate-700 text-gray-300 hover:bg-slate-700" onClick={closeMobileMenu}>Home</Link>
                    <MobileAccordion title="Types" items={NAV_LINKS.Types.items} pathPrefix={NAV_LINKS.Types.path} closeMenu={closeMobileMenu}/>
                    <MobileAccordion title="Languages" items={NAV_LINKS.Languages.items} pathPrefix={NAV_LINKS.Languages.path} closeMenu={closeMobileMenu}/>
                    <MobileAccordion title="Categories" items={NAV_LINKS.Categories.items} pathPrefix={NAV_LINKS.Categories.path} closeMenu={closeMobileMenu}/>
                    <MobileAccordion title="Genres" items={NAV_LINKS.Genres.items} pathPrefix={NAV_LINKS.Genres.path} closeMenu={closeMobileMenu}/>
                </div>
            )}
        </header>
    );
};

export default Header;