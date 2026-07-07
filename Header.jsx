import { useState } from 'react';

const NAV_LINKS = ['Home', 'Gallery', 'Tutorials', 'About', 'Contact'];

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            {/* Desktop icon rail (hamburger + socials) */}
            <div className="icon-rail">
                <button
                    className="rail-menu-btn"
                    aria-label="Open menu"
                    onClick={() => setIsMenuOpen(true)}
                >
                    <span></span><span></span><span></span>
                </button>
                <div className="rail-socials">
                    <a href="#" aria-label="Twitter">Tw</a>
                    <a href="#" aria-label="LinkedIn">In</a>
                    <a href="#" aria-label="Facebook">Fb</a>
                </div>
            </div>

            {/* Mobile hamburger trigger */}
            <button
                className="hamburger-mobile"
                aria-label="Open menu"
                onClick={() => setIsMenuOpen(true)}
            >
                <span></span><span></span><span></span>
            </button>

            {/* Mobile nav drawer */}
            <div className={`mobile-drawer ${isMenuOpen ? 'open' : ''}`}>
                <button
                    className="drawer-close"
                    aria-label="Close menu"
                    onClick={() => setIsMenuOpen(false)}
                >
                    ✕
                </button>
                <nav className="mobile-nav">
                    {NAV_LINKS.map((link) => (
                        <a key={link} href="#" className={link === 'Home' ? 'active' : ''}>
                            {link}
                        </a>
                    ))}
                </nav>
            </div>

            {isMenuOpen && (
                <div
                    className="drawer-overlay"
                    onClick={() => setIsMenuOpen(false)}
                />
            )}

            <header className="topbar">
                <div className="logo">Art<span className="logo-accent">oo</span>.</div>
                <nav className="main-nav">
                    {NAV_LINKS.map((link) => (
                        <a key={link} href="#" className={link === 'Home' ? 'active' : ''}>
                            {link}
                        </a>
                    ))}
                </nav>
                <div className="topbar-actions">
                    <button className="search-btn" aria-label="Search">🔍</button>
                    <a href="#" className="cta-btn">Start work</a>
                </div>
            </header>
        </>
    );
}
