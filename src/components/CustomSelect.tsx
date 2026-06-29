import React, { useState, useRef, useEffect } from 'react';
import { ChevronsUpDown, Search, Check } from 'lucide-react';

interface CustomSelectProps {
  id: string;
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  id,
  label,
  options,
  value,
  onChange,
  placeholder = 'Select an option...',
  required = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [openUpward, setOpenUpward] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Determine opening direction and handle scrolling on open
  useEffect(() => {
    if (isOpen) {
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        
        // If space below is less than 280px and we have more space above, open upwards
        if (spaceBelow < 280 && spaceAbove > spaceBelow) {
          setOpenUpward(true);
        } else {
          setOpenUpward(false);
        }
      }
      
      if (containerRef.current) {
        containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      
      if (searchInputRef.current) {
        searchInputRef.current.focus();
      }
    }
  }, [isOpen]);

  const filteredOptions = options.filter(option =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="w-full" ref={containerRef}>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-700 mb-2 flex justify-between uppercase tracking-wide">
        <span>{label}</span>
      </label>

      <div className="relative">
        <button
          ref={buttonRef}
          type="button"
          id={id}
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full bg-white border ${
            isOpen ? 'border-slate-400 ring-1 ring-slate-400/20' : 'border-slate-200'
          } rounded-lg py-3 pl-4 pr-10 text-left cursor-pointer focus:outline-none transition-all duration-200 text-slate-800 text-sm flex items-center justify-between`}
        >
          <span className={`block truncate ${!value ? 'text-slate-400' : 'text-slate-800 font-medium'}`}>
            {value || placeholder}
          </span>
          <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <ChevronsUpDown className="h-4 w-4 text-slate-400" />
          </span>
        </button>

        {isOpen && (
          <div className={`absolute z-50 w-full bg-white rounded-lg shadow-lg border border-slate-200/80 overflow-hidden flex flex-col max-h-[300px] ${
            openUpward ? 'bottom-full mb-1.5' : 'mt-1.5'
          }`}>
            {/* Search filter for large lists */}
            {options.length > 6 && (
              <div className="p-2 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50">
                <Search className="h-3.5 w-3.5 text-slate-400 shrink-0 ml-1.5" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Type to filter..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-transparent text-slate-700 text-sm outline-none border-none py-1 focus:ring-0 placeholder:text-slate-400"
                />
              </div>
            )}

            {/* Scrollable list options */}
            <div className="overflow-y-auto max-h-[220px] custom-scrollbar divide-y divide-slate-50">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option) => {
                  const isSelected = option === value;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleSelect(option)}
                      className={`w-full text-left px-3.5 py-2.5 text-sm transition-all duration-150 flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-slate-50 text-slate-900 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="truncate pr-4">{option}</span>
                      {isSelected && <Check className="h-4 w-4 text-slate-900 shrink-0" />}
                    </button>
                  );
                })
              ) : (
                <div className="px-4 py-3 text-sm text-slate-400 text-center">
                  No matching options found
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
