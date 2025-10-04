import { Link, NavLink } from "react-router-dom"
import { useEffect, useState } from "react"
import ThemeToggle from "./ThemeToggle"
import logoImg from "../../assets/logos/image.png"

export default function Navbar() {
    const [openLoans, setOpenLoans] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [hoveredItem, setHoveredItem] = useState(null)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [mobileOpen])

    const loanItems = [
        { to: "/loans/home", label: "Home Loan", gradient: "from-blue-500 to-cyan-500" },
        { to: "/loans/mortgage", label: "Mortgage Loan", gradient: "from-purple-500 to-pink-500" },
        { to: "/loans/shop", label: "Shop Loan",  gradient: "from-orange-500 to-red-500" },
        { to: "/loans/car", label: "Car Loan", gradient: "from-green-500 to-emerald-500" },
        { to: "/loans/business", label: "Unsecured Business Loan", gradient: "from-indigo-500 to-blue-500" },
        { to: "/loans/overdraft-cash-credit", label: "Overdraft & Cash Credit", gradient: "from-pink-500 to-rose-500" },
        { to: "/loans/personal", label: "Personal Loan", gradient: "from-teal-500 to-cyan-500" },
        { to: "/loans/machinery", label: "Machinery Loan",  gradient: "from-yellow-500 to-orange-500" },
        { to: "/loans/balance-transfer-topup", label: "Balance Transfer + Top-up", gradient: "from-violet-500 to-purple-500" },
        { to: "/loans/project-finance", label: "Project Finance",  gradient: "from-emerald-500 to-green-500" }
    ]

    return (
        <header className="sticky top-0 z-50">
            <style>{`
                @keyframes shimmer {
                    0% { background-position: -200% center; }
                    100% { background-position: 200% center; }
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-8px) rotate(2deg); }
                }

                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-15px) scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes pulse-glow {
                    0%, 100% { 
                        opacity: 1;
                        filter: brightness(1);
                    }
                    50% { 
                        opacity: 0.85;
                        filter: brightness(1.1);
                    }
                }

                @keyframes gradient-shift {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }

                .nav-shimmer {
                    background: linear-gradient(
                        90deg,
                        transparent,
                        rgba(255, 255, 255, 0.15),
                        transparent
                    );
                    background-size: 200% 100%;
                    animation: shimmer 2.5s infinite;
                }

                .float-animation {
                    animation: float 4s ease-in-out infinite;
                    filter: drop-shadow(0 0 20px rgba(var(--primary-rgb), 0.3));
                }

                .slide-down-animated {
                    animation: slideDown 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ;
                }

                .fade-in {
                    animation: fadeIn 0.3s ease-out;
                }

                .nav-link-premium {
                    position: relative;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    padding: 0.5rem 0;
                }

                .nav-link-premium::before {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 3px;
                    background: linear-gradient(90deg, var(--primary), var(--accent), var(--primary));
                    background-size: 200% 100%;
                    transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    border-radius: 3px;
                    animation: gradient-shift 3s ease infinite;
                }

                .nav-link-premium:hover {
                    transform: translateY(-2px);
                    color: var(--text);
                }

                .nav-link-premium:hover::before {
                    width: 100%;
                }

                .nav-link-premium-active {
                    color: var(--text);
                    font-weight: 600;
                }

                .nav-link-premium-active::before {
                    width: 100%;
                }

                /* Glass Effects - Light & Dark Mode Optimized */
                .glass-enhanced {
                    background: rgba(255, 255, 255, 0.08);
                    backdrop-filter: blur(24px) saturate(200%);
                    border: 1px solid rgba(255, 255, 255, 0.15);
                    box-shadow: 
                        0 8px 32px rgba(0, 0, 0, 0.12),
                        inset 0 1px 0 rgba(255, 255, 255, 0.15),
                        0 0 0 1px rgba(0, 0, 0, 0.05);
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }

                @media (prefers-color-scheme: light) {
                    .glass-enhanced {
                        background: rgba(255, 255, 255, 0.7);
                        border: 1px solid rgba(0, 0, 0, 0.08);
                        box-shadow: 
                            0 8px 32px rgba(0, 0, 0, 0.08),
                            inset 0 1px 0 rgba(255, 255, 255, 0.8),
                            0 0 0 1px rgba(0, 0, 0, 0.03);
                    }
                }

                .glass-enhanced-scrolled {
                    background: rgba(255, 255, 255, 0.12);
                    box-shadow: 
                        0 12px 48px rgba(0, 0, 0, 0.18),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2),
                        0 0 0 1px rgba(0, 0, 0, 0.08);
                }

                @media (prefers-color-scheme: light) {
                    .glass-enhanced-scrolled {
                        background: rgba(255, 255, 255, 0.85);
                        box-shadow: 
                            0 12px 48px rgba(0, 0, 0, 0.12),
                            inset 0 1px 0 rgba(255, 255, 255, 0.9),
                            0 0 0 1px rgba(0, 0, 0, 0.05);
                    }
                }

                /* Dropdown Card Styling */
                .dropdown-card {
                    background: rgba(255, 255, 255, 0.06);
                    backdrop-filter: blur(24px) saturate(200%);
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    box-shadow: 
                        0 20px 60px rgba(0, 0, 0, 0.3),
                        inset 0 1px 0 rgba(255, 255, 255, 0.1);
                }

                @media (prefers-color-scheme: light) {
                    .dropdown-card {
                        background: rgba(255, 255, 255, 0.95);
                        border: 1px solid rgba(0, 0, 0, 0.1);
                        box-shadow: 
                            0 20px 60px rgba(0, 0, 0, 0.15),
                            inset 0 1px 0 rgba(255, 255, 255, 1);
                    }
                }

                /* Dropdown Items - Dark Mode */
                .dropdown-item {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                    overflow: hidden;
                    border-radius: 12px;
                    background: transparent;
                }

                .dropdown-item::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
                    opacity: 0;
                    transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .dropdown-item::after {
                    content: '';
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 0;
                    height: 70%;
                    background: linear-gradient(90deg, var(--primary), transparent);
                    opacity: 0.5;
                    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    border-radius: 0 8px 8px 0;
                }

                .dropdown-item:hover {
                    transform: translateX(8px) scale(1.02);
                    color: var(--text);
                }

                .dropdown-item:hover::before {
                    opacity: 1;
                }

                .dropdown-item:hover::after {
                    width: 4px;
                }

                /* Light Mode Dropdown Items */
                @media (prefers-color-scheme: light) {
                    .dropdown-item::before {
                        background: linear-gradient(135deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.02));
                    }

                    .dropdown-item:hover {
                        background: rgba(0, 0, 0, 0.03);
                        color: var(--text);
                    }
                }

                /* Hover state for dark mode - darker background */
                @media (prefers-color-scheme: dark) {
                    .dropdown-item:hover {
                        background: rgba(0, 0, 0, 0.3);
                    }
                }

                .dropdown-item-icon {
                    font-size: 1.5rem;
                    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
                    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
                }

                .dropdown-item:hover .dropdown-item-icon {
                    transform: scale(1.2) rotate(5deg);
                }

                /* Button Glow Effects */
                .btn-glow {
                    position: relative;
                    overflow: hidden;
                    box-shadow: 
                        0 4px 20px rgba(var(--primary-rgb), 0.4),
                        0 0 0 1px rgba(255, 255, 255, 0.1) inset;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    background: linear-gradient(135deg, var(--primary), var(--accent));
                    background-size: 200% 200%;
                    animation: gradient-shift 4s ease infinite;
                }

                .btn-glow::before {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 0;
                    height: 0;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.3);
                    transform: translate(-50%, -50%);
                    transition: width 0.6s, height 0.6s;
                }

                .btn-glow:hover::before {
                    width: 400px;
                    height: 400px;
                }

                .btn-glow:hover {
                    transform: translateY(-3px) scale(1.05);
                    box-shadow: 
                        0 8px 30px rgba(var(--primary-rgb), 0.6),
                        0 0 0 1px rgba(255, 255, 255, 0.2) inset;
                }

                .btn-glow:active {
                    transform: translateY(-1px) scale(1.02);
                }

                /* Menu Icon Animation */
                .menu-icon-line {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                /* Logo Effects */
                .logo-pulse {
                    animation: pulse-glow 3s ease-in-out infinite;
                    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
                }

                .logo-pulse:hover {
                    transform: scale(1) rotate(-0deg);
                }

                /* Mobile Menu Enhancements */
                .mobile-menu-button {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .mobile-menu-button:hover {
                    transform: scale(1.1);
                    background: rgba(255, 255, 255, 0.1);
                }

                @media (prefers-color-scheme: light) {
                    .mobile-menu-button:hover {
                        background: rgba(0, 0, 0, 0.05);
                    }
                }

                /* Staggered Animation for Dropdown Items */
                .dropdown-item:nth-child(1) { animation-delay: 0.05s; }
                .dropdown-item:nth-child(2) { animation-delay: 0.08s; }
                .dropdown-item:nth-child(3) { animation-delay: 0.11s; }
                .dropdown-item:nth-child(4) { animation-delay: 0.14s; }
                .dropdown-item:nth-child(5) { animation-delay: 0.17s; }
                .dropdown-item:nth-child(6) { animation-delay: 0.20s; }
                .dropdown-item:nth-child(7) { animation-delay: 0.23s; }
                .dropdown-item:nth-child(8) { animation-delay: 0.26s; }
                .dropdown-item:nth-child(9) { animation-delay: 0.29s; }
                .dropdown-item:nth-child(10) { animation-delay: 0.32s; }

                @media (prefers-reduced-motion: reduce) {
                    *, *::before, *::after {
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        transition-duration: 0.01ms !important;
                    }
                }
            `}</style>

            <div className={`glass-enhanced ${scrolled ? 'glass-enhanced-scrolled' : ''} container-px mx-auto mt-4 mb-4 rounded-2xl transition-all duration-300`}>
                <div className="flex items-center justify-between py-3">
                    <Link to="/" className="flex items-center gap-2 ">
                        <img src={logoImg} alt="Fund Spinner" className="h-13 w-auto logo-pulse" />
                    </Link>

                    <nav className="hidden md:flex items-center gap-8 text-[var(--muted)]">
                        <NavLink 
                            to="/" 
                            className={({ isActive }) => `nav-link nav-link-premium ${isActive ? 'nav-link-premium-active' : ''}`}
                        >
                            Home
                        </NavLink>
                        <NavLink 
                            to="/mutual-funds" 
                            className={({ isActive }) => `nav-link nav-link-premium ${isActive ? 'nav-link-premium-active' : ''}`}
                        >
                            Mutual Funds
                        </NavLink>
                        <NavLink 
                            to="/life-insurance" 
                            className={({ isActive }) => `nav-link nav-link-premium ${isActive ? 'nav-link-premium-active' : ''}`}
                        >
                            Insurance
                        </NavLink>

                        <div 
                            className="relative" 
                            onMouseEnter={() => setOpenLoans(true)} 
                            onMouseLeave={() => setTimeout(() => setOpenLoans(false), 250)}
                        >
                            <button className="hover:text-[var(--text)] nav-link nav-link-premium flex items-center gap-1">
                                Loans
                                <svg 
                                    className={`w-4 h-4 transition-transform duration-300 ${openLoans ? 'rotate-180' : ''}`} 
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {openLoans && (
                                <div className="absolute left-0 mt-3 w-[360px] bg-white rounded-2xl dropdown-card p-4 grid grid-cols-1 gap-2 slide-down-animated">
                                    {loanItems.map((item, idx) => (
                                        <Link 
                                            key={idx}
                                            to={item.to} 
                                            className="dropdown-item px-4 py-3 flex items-center gap-4 relative z-10"
                                            onMouseEnter={() => setHoveredItem(idx)}
                                            onMouseLeave={() => setHoveredItem(null)}
                                        >
                                            <span className="dropdown-item-icon">{item.icon}</span>
                                            <span className="text-sm font-medium relative z-10">{item.label}</span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <NavLink 
                            to="/income-tax-advisory" 
                            className={({ isActive }) => `nav-link nav-link-premium ${isActive ? 'nav-link-premium-active' : ''}`}
                        >
                            Advisory
                        </NavLink>
                        <NavLink 
                            to="/about" 
                            className={({ isActive }) => `nav-link nav-link-premium ${isActive ? 'nav-link-premium-active' : ''}`}
                        >
                            About
                        </NavLink>
                        <NavLink 
                            to="/contact" 
                            className={({ isActive }) => `nav-link nav-link-premium ${isActive ? 'nav-link-premium-active' : ''}`}
                        >
                            Contact
                        </NavLink>
                    </nav>

                    <div className="md:hidden">
                        <button 
                            aria-label="Open Menu" 
                            aria-expanded={mobileOpen} 
                            onClick={() => setMobileOpen(v => !v)} 
                            className="glass-enhanced rounded-xl p-2.5 mobile-menu-button"
                        >
                            {mobileOpen ? (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line className="menu-icon-line" x1="18" y1="6" x2="6" y2="18"></line>
                                    <line className="menu-icon-line" x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            ) : (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line className="menu-icon-line" x1="3" y1="12" x2="21" y2="12"></line>
                                    <line className="menu-icon-line" x1="3" y1="6" x2="21" y2="6"></line>
                                    <line className="menu-icon-line" x1="3" y1="18" x2="21" y2="18"></line>
                                </svg>
                            )}
                        </button>
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <ThemeToggle />
                        <Link to="/loans/home" className="btn-primary shine btn-glow relative z-10">
                            Apply for Loan
                        </Link>
                    </div>
                </div>

                {mobileOpen && (
                    <div className="md:hidden slide-down-animated p-4 border-t border-white/10">
                        <div className="grid gap-2">
                            <NavLink 
                                onClick={() => setMobileOpen(false)} 
                                to="/" 
                                className={({ isActive }) => `nav-link px-4 py-2.5 rounded-xl transition-all ${isActive ? 'nav-link-active text-[var(--text)] glass-enhanced' : 'hover:glass-enhanced'}`}
                            >
                                Home
                            </NavLink>
                            <NavLink 
                                onClick={() => setMobileOpen(false)} 
                                to="/mutual-funds" 
                                className={({ isActive }) => `nav-link px-4 py-2.5 rounded-xl transition-all ${isActive ? 'nav-link-active text-[var(--text)] glass-enhanced' : 'hover:glass-enhanced'}`}
                            >
                                Mutual Funds
                            </NavLink>
                            <NavLink 
                                onClick={() => setMobileOpen(false)} 
                                to="/life-insurance" 
                                className={({ isActive }) => `nav-link px-4 py-2.5 rounded-xl transition-all ${isActive ? 'nav-link-active text-[var(--text)] glass-enhanced' : 'hover:glass-enhanced'}`}
                            >
                                Insurance
                            </NavLink>
                            <details className="glass-enhanced rounded-xl p-3">
                                <summary className="cursor-pointer font-semibold text-[var(--text)] px-2 py-1">Loans</summary>
                                <div className="mt-3 grid gap-1.5">
                                    {loanItems.map((item, idx) => (
                                        <Link 
                                            key={idx}
                                            onClick={() => setMobileOpen(false)} 
                                            to={item.to} 
                                            className="dropdown-item px-4 py-2.5 flex items-center gap-3"
                                        >
                                            <span className="dropdown-item-icon text-xl">{item.icon}</span>
                                            <span className="text-sm font-medium">{item.label}</span>
                                        </Link>
                                    ))}
                                </div>
                            </details>
                            <NavLink 
                                onClick={() => setMobileOpen(false)} 
                                to="/income-tax-advisory" 
                                className={({ isActive }) => `nav-link px-4 py-2.5 rounded-xl transition-all ${isActive ? 'nav-link-active text-[var(--text)] glass-enhanced' : 'hover:glass-enhanced'}`}
                            >
                                Advisory
                            </NavLink>
                            <NavLink 
                                onClick={() => setMobileOpen(false)} 
                                to="/about" 
                                className={({ isActive }) => `nav-link px-4 py-2.5 rounded-xl transition-all ${isActive ? 'nav-link-active text-[var(--text)] glass-enhanced' : 'hover:glass-enhanced'}`}
                            >
                                About
                            </NavLink>
                            <NavLink 
                                onClick={() => setMobileOpen(false)} 
                                to="/contact" 
                                className={({ isActive }) => `nav-link px-4 py-2.5 rounded-xl transition-all ${isActive ? 'nav-link-active text-[var(--text)] glass-enhanced' : 'hover:glass-enhanced'}`}
                            >
                                Contact
                            </NavLink>
                            <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/10">
                                <ThemeToggle />
                                <Link 
                                    onClick={() => setMobileOpen(false)} 
                                    to="/loans/home" 
                                    className="btn-primary shine btn-glow flex-1 text-center"
                                >
                                    Apply for Loan
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}