import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface DropdownProps {
  title: string;
  items: string[];
  pathPrefix: string;
}

const ChevronDownIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-1 transition-transform ${className}`} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const Dropdown: React.FC<DropdownProps> = ({ title, items, pathPrefix }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Split items into columns for better layout in wide dropdowns
  const columns = items.reduce<string[][]>((acc, item, index) => {
    const colIndex = Math.floor(index / 10);
    if (!acc[colIndex]) {
      acc[colIndex] = [];
    }
    acc[colIndex].push(item);
    return acc;
  }, []);

  return (
    <div className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button className="px-4 py-2 text-gray-300 hover:text-cyan-400 transition-colors flex items-center">
        {title}
        <ChevronDownIcon className={isOpen ? 'rotate-180' : ''}/>
      </button>
      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 w-max max-w-4xl bg-[#1e293b] rounded-md shadow-lg p-4 border border-slate-700">
            <div className={`grid ${columns.length > 2 ? `grid-cols-3` : (columns.length > 1 ? 'grid-cols-2' : 'grid-cols-1')} gap-x-8 gap-y-2`}>
                {columns.map((column, colIndex) => (
                    <div key={colIndex} className="flex flex-col">
                        {column.map((item) => (
                          <Link
                            key={item}
                            to={`${pathPrefix}/${encodeURIComponent(item.toLowerCase().replace(' ', '-'))}`}
                            className="text-gray-300 hover:text-cyan-400 px-3 py-1 rounded transition-colors whitespace-nowrap"
                            onClick={() => setIsOpen(false)}
                          >
                            {item}
                          </Link>
                        ))}
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;