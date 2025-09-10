import React, { useState, useRef, useEffect } from 'react';
import { useTranslations, Language } from './LanguageContext';

interface FlagProps {
    size?: number;
}

const UsaFlag: React.FC<FlagProps> = ({ size = 32 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" width={size} height={size}>
        <defs>
            <clipPath id="circle-clip-us"><circle cx="15" cy="15" r="15" /></clipPath>
        </defs>
        <g clipPath="url(#circle-clip-us)">
            <svg viewBox="0 0 7410 3900" preserveAspectRatio="xMidYMid slice" width="30" height="30">
                <path fill="#b22234" d="M0 0h7410v3900H0z"/>
                <path d="M0 450h7410M0 1350h7410M0 2250h7410M0 3150h7410" stroke="#fff" strokeWidth="300"/>
                <path fill="#3c3b6e" d="M0 0h2964v2100H0z"/>
                <g fill="#fff">{[...Array(50)].map((_, i) => <g key={i} transform={`translate(${247+494*(i%10)}, ${210+420*Math.floor(i/10)}) scale(1.6)`}><g id={`t${i}`}><path d="M0-120l28 80h-90z" transform="rotate(18)"/><path d="M0-120l28 80h-90z" transform="rotate(54)"/></g><use href={`#t${i}`} transform="rotate(72)"/><use href={`#t${i}`} transform="rotate(144)"/><use href={`#t${i}`} transform="rotate(216)"/><use href={`#t${i}`} transform="rotate(288)"/></g>)}</g>
            </svg>
        </g>
    </svg>
);

const SpainFlag: React.FC<FlagProps> = ({ size = 32 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" width={size} height={size}>
        <defs><clipPath id="circle-clip-es"><circle cx="15" cy="15" r="15" /></clipPath></defs>
        <g clipPath="url(#circle-clip-es)">
            <rect width="30" height="30" fill="#c60b1e"/>
            <rect width="30" height="15" y="7.5" fill="#ffc400"/>
        </g>
    </svg>
);

const FranceFlag: React.FC<FlagProps> = ({ size = 32 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" width={size} height={size}>
        <defs><clipPath id="circle-clip-fr"><circle cx="15" cy="15" r="15" /></clipPath></defs>
        <g clipPath="url(#circle-clip-fr)">
            <rect width="10" height="30" fill="#002395"/>
            <rect width="10" height="30" x="10" fill="#fff"/>
            <rect width="10" height="30" x="20" fill="#ed2939"/>
        </g>
    </svg>
);

const GermanyFlag: React.FC<FlagProps> = ({ size = 32 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" width={size} height={size}>
        <defs><clipPath id="circle-clip-de"><circle cx="15" cy="15" r="15" /></clipPath></defs>
        <g clipPath="url(#circle-clip-de)">
            <rect width="30" height="10" fill="#000"/>
            <rect width="30" height="10" y="10" fill="#dd0000"/>
            <rect width="30" height="10" y="20" fill="#ffce00"/>
        </g>
    </svg>
);


const LanguageSelector: React.FC = () => {
    const { language, setLanguage } = useTranslations();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const languages: { lang: Language; Flag: React.FC<FlagProps>; name: string }[] = [
        { lang: 'en', Flag: UsaFlag, name: 'English' },
        { lang: 'es', Flag: SpainFlag, name: 'Spanish' },
        { lang: 'fr', Flag: FranceFlag, name: 'French' },
        { lang: 'de', Flag: GermanyFlag, name: 'German' },
    ];

    const CurrentFlag = languages.find(l => l.lang === language)?.Flag || UsaFlag;

    const handleLanguageSelect = (lang: Language) => {
        setLanguage(lang);
        setIsOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="absolute top-4 right-4 z-50" ref={dropdownRef}>
            {/* Desktop View */}
            <div className="hidden md:flex items-center gap-3">
                {languages.map(({ lang, Flag, name }) => (
                    <button
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${language === lang ? 'ring-2 ring-brand-light-green ring-offset-2 ring-offset-brand-yellow scale-110' : 'opacity-70 hover:opacity-100'}`}
                        aria-label={`Set language to ${name}`}
                    >
                        <Flag />
                    </button>
                ))}
            </div>

            {/* Mobile View */}
            <div className="md:hidden relative">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-7 h-7 rounded-full flex items-center justify-center ring-2 ring-brand-light-green ring-offset-2 ring-offset-brand-yellow overflow-hidden"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                >
                    <CurrentFlag size={28} />
                </button>
                {isOpen && (
                    <div className="absolute right-0 mt-2 w-auto bg-brand-white rounded-lg shadow-xl p-2 flex flex-col gap-1 animate-pop-in">
                        {languages.map(({ lang, Flag, name }) => (
                            <button
                                key={lang}
                                onClick={() => handleLanguageSelect(lang)}
                                className={`flex items-center gap-3 p-2 rounded-md text-left w-full transition-colors duration-200 ${language === lang ? 'bg-brand-orange/20' : 'hover:bg-black/10'}`}
                            >
                                <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0">
                                    <Flag size={28} />
                                </div>
                                <span className="text-brand-dark-green font-medium whitespace-nowrap">{name}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LanguageSelector;